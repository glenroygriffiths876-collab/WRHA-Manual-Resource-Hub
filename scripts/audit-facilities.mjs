// Facility-directory structural audit. Independent verification remains necessary.
import fs from 'node:fs';
const src=fs.readFileSync('data.js','utf8');
const match=src.match(/"facilities":\s*\[([\s\S]*?)\n  \],\n  "/);
if(!match)throw Error('Cannot locate facilities catalogue');
const facilities=JSON.parse('['+match[1]+']');
const parishes=['Hanover','St. James','Trelawny','Westmoreland','Kingston','St. Andrew','St. Catherine','St. Thomas','Portland','St. Mary','St. Ann','Clarendon','Manchester','St. Elizabeth'];
const issues=[],keys=new Set(),ids=new Set();
for(const f of facilities){
 if(!parishes.includes(f.parish))issues.push({id:f.id,problem:'invalid parish'});
 if(!f.name||!f.source)issues.push({id:f.id,problem:'missing name or source'});
 if(ids.has(f.id))issues.push({id:f.id,problem:'duplicate id'});ids.add(f.id);
 const key=(f.parish+'|'+f.name).toLowerCase().replace(/[^a-z0-9|]/g,'');
 if(keys.has(key))issues.push({id:f.id,problem:'duplicate name within parish'});keys.add(key);
 const slug=f.parish.toLowerCase().replace(/\./g,'').replace(/\s+/g,'-');
 if(f.source.includes('wrha.gov.jm/health-facilities/')&&!f.source.includes('/'+slug+'/'))issues.push({id:f.id,problem:'source parish mismatch'});
}
if(facilities.some(f=>f.parish==='Hanover'&&/baulk/i.test(f.name)))issues.push({problem:'Baulk incorrectly listed in Hanover'});
if(!facilities.some(f=>f.parish==='Westmoreland'&&f.name==='Baulk Health Centre'))issues.push({problem:'Westmoreland Baulk record missing'});
const counts=Object.fromEntries(parishes.map(p=>[p,facilities.filter(f=>f.parish===p).length]));
fs.mkdirSync('audits',{recursive:true});
fs.writeFileSync('audits/facility-directory-audit.json',JSON.stringify({date:'2026-11-28',scope:'Structural validation only; official publication is not proof of current operational status',count:facilities.length,counts,issues,knownCorrection:{facility:'Baulk Health Centre',removedFrom:'Hanover',retainedIn:'Westmoreland',independentSource:'https://nhef.gov.jm/adopt-a-clinic/',conflictingSource:'https://www.wrha.gov.jm/health-facilities/hanover/'}},null,2)+'\n');
console.log('Facilities:',facilities.length,'Parishes:',Object.keys(counts).length,'Structural issues:',issues.length);
if(issues.length)throw Error(JSON.stringify(issues));
