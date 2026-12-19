/* Source-specific SRHA qualifications and duties; loaded before consolidation. */
(function(){
'use strict';
const D=window.WRHA_DATA;
if(!D?.roleGroups)return;
const rows=D.roleGroups.flatMap(g=>g.roles);
const r=rows.find(x=>x.authority==='SRHA'&&x.title==='Dental Assistant'&&x.classification==='HTAC/DA 1');
if(r){
 const append=(old,value)=>[...(Array.isArray(old)?old:old?[old]:[]),value];
 r.documentedResponsibilities=append(r.documentedResponsibilities,'SRHA (St. Elizabeth): Chairside assistance, instrument decontamination, infection-control procedures, dental imaging, patient records, appointments and oral-health education.');
 r.verifiedQualifications=append(r.verifiedQualifications,'SRHA: Dental Assisting certificate from an accredited institution.');
 r.verifiedReportsTo='NERHA: Dental Surgeon; SRHA: Dental Surgeon and Dental Nurses.';
}
const n=rows.find(x=>x.authority==='SRHA'&&x.title==='Dental Nurse 2'&&x.classification==='HTAC/DN 2');
if(n){
 for(const s of n.source||[])if(s.url.includes('Dental%20Nurse%202%20CHD'))s.closingDate='2026-02-18';
}
})();
