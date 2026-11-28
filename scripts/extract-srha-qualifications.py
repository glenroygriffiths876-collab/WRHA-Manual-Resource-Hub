#!/usr/bin/env python3
"""Extract all role qualifications from the 34-page official regional office PDF.
The document is used only as internal evidence; never link it in the WRHA interface.
"""
import json,re,sys,pathlib,urllib.request
import pdfplumber
SOURCE='https://www.srha.gov.jm/pdf/HR/Positions-Qualifications.pdf'
raw=pathlib.Path('srha-verified-positions.js').read_text()
items=json.loads(raw.split('const items=',1)[1].split('];',1)[0]+']')
def norm(s): return re.sub(r'[^a-z0-9]+','',str(s or '').lower())
def clean(s): return re.sub(r'\s+',' ',str(s or '').replace('\u2022','; ').replace('\uf0a7','; ')).strip(' ;')
pdf=pathlib.Path('/tmp/wrha-srha-qualification-source.pdf')
if not pdf.exists():
 req=urllib.request.Request(SOURCE,headers={'User-Agent':'Mozilla/5.0 WRHA-Resource-Hub-Archive'})
 with urllib.request.urlopen(req,timeout=45) as response: pdf.write_bytes(response.read())
out={};review=[];rows=[]
with pdfplumber.open(pdf) as doc:
 if len(doc.pages)!=34: raise RuntimeError(f'Expected 34 pages; found {len(doc.pages)}')
 for page_num,page in enumerate(doc.pages,1):
  for table in page.extract_tables(table_settings={'vertical_strategy':'lines','horizontal_strategy':'lines'}):
   for row in table:
    if len(row)<3: continue
    title,grade,qual=[clean(x) for x in row[:3]]
    if not (title or grade or qual):continue
    rows.append((page_num,title,grade,qual))
# Titles and grades in source PDF have unique pairs; avoid accidental cross-row assignments.
for item in items:
 key=norm(item['title']);grade=norm(item['classification'])
 matches=[(pg,q) for pg,t,g,q in rows if norm(t)==key and norm(g)==grade and q]
 if len(matches)==1: out[key+'|'+grade]={'qualifications':matches[0][1],'page':matches[0][0]}
 elif len(matches)>1: out[key+'|'+grade]={'qualifications':' '.join(q for _,q in matches),'page':matches[0][0]}
 else:review.append({'title':item['title'],'grade':item['classification'],'sourcePage':item['sourcePage']})
pathlib.Path('audits').mkdir(exist_ok=True)
pathlib.Path('audits/srha-qualification-extraction.json').write_text(json.dumps({'source':SOURCE,'pages':34,'expectedRoles':len(items),'extracted':len(out),'review':review},indent=2)+'\n')
# The browser receives only qualification text, not SRHA source links or the PDF.
js='/* Extracted position qualifications; source retained in internal audit only. */\n(function(){\n const D=window.WRHA_DATA;if(!D?.roleGroups)return;\n const rows='+json.dumps(out,ensure_ascii=False)+';\n const key=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"");\n for(const r of D.roleGroups.flatMap(g=>g.roles)){const match=rows[key(r.title)+"|"+key(r.classification)];if(match?.qualifications)r.verifiedQualifications=match.qualifications;}\n})();\n'
pathlib.Path('srha-role-qualifications.js').write_text(js)
print('Full PDF role extraction:',len(out),'/',len(items),'review:',len(review))
if len(out)<len(items): print('Unmatched titles require manual review:',json.dumps(review[:15]))
