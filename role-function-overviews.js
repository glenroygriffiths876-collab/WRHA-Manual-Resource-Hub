/* Role overview enrichment: descriptive scope only, not an approved job description.
   Existing source-documented responsibilities always take precedence. */
(function(){'use strict';
const D=window.WRHA_DATA;if(!D?.roleGroups)return;
const patterns=[
[/contact investigator|disease intervention/i,'Conducts case interviews, partner notification and contact tracing, and supports communicable-disease surveillance and linkage to care.'],
[/epidemiolog|surveillance/i,'Supports the collection, analysis and interpretation of disease surveillance information to guide public health responses.'],
[/hiv|sti|tuberculosis|\btb\b|ncd|non.communicable/i,'Coordinates or supports the named health programme, including implementation, monitoring and collaboration with service-delivery teams.'],
[/public health inspector|environmental health|vector control|sanitation/i,'Supports environmental health protection through inspection, risk assessment, disease prevention and applicable public health controls.'],
[/health promotion|health education|community peer educator|behavio[u]?r change/i,'Supports community education, health promotion and engagement to improve prevention and access to health services.'],
[/nutrition|dietiti/i,'Provides or coordinates nutrition assessment, education and dietary support in the relevant service setting.'],
[/dent|oral health/i,'Provides, coordinates or supports oral healthcare, preventive dental services and related clinical or programme activities.'],
[/nurs|midwi/i,'Provides, coordinates or supervises nursing and patient-care services within the position’s professional scope.'],
[/psychiatr|psycholog|mental health|counsell/i,'Provides or supports mental health assessment, care, counselling, programme coordination or specialist services as appropriate to the professional title.'],
[/patholog|laborator|medical technolog|phlebotom/i,'Supports diagnostic testing, specimen handling, quality assurance and laboratory services according to the position’s scope.'],
[/pharmac|dispens/i,'Supports safe medicine supply, dispensing, pharmaceutical care or pharmacy service management according to the role.'],
[/medical officer|physician|surgeon|consultant|clinician/i,'Provides or oversees clinical assessment, diagnosis, treatment and patient management within the relevant medical specialty.'],
[/physiotherap|occupational therap|rehabilitat|speech therap/i,'Supports assessment, treatment and rehabilitation to improve patients’ function, independence and participation.'],
[/social work|social worker/i,'Assesses social needs, provides psychosocial support and coordinates referrals to appropriate services.'],
[/medical record|health information|data|statistic|information officer/i,'Maintains, processes or analyses health and administrative information to support reporting, service delivery and decision-making.'],
[/ict|information technology|network|software|systems|programmer|computer|technical support/i,'Supports information systems, technology operations, user assistance and the reliability of digital services.'],
[/finance|account|budget|payroll|cashier|revenue/i,'Supports financial recording, payment processing, budgeting, reconciliation or financial controls according to the position.'],
[/procurement|purchas|inventory|stores|warehouse|supply/i,'Supports purchasing, stock control, supply-chain records and availability of goods and services.'],
[/human resource|personnel|training|staff development/i,'Supports workforce administration, recruitment, employee records, learning or staff development.'],
[/legal|paralegal|compliance|audit|risk/i,'Supports compliance, assurance, legal administration or review of organisational controls according to the role.'],
[/public relation|communication|customer service|reception|switchboard/i,'Supports public communication, reception, client enquiries and service coordination.'],
[/secretar|administrat|office manager|clerical|clerk|typist|executive assistant/i,'Provides administrative coordination, correspondence, scheduling, records management and office support.'],
[/driver|transport|fleet|ambulance/i,'Supports safe transportation, vehicle operation or fleet coordination within the assigned service.'],
[/maintenance|electric|plumb|mechanic|engineer|biomedical|refrigerat|facilit|grounds|janitor|cleaner|attendant|porter|security/i,'Supports the safe operation, upkeep, equipment readiness and essential support services of health facilities.'],
[/regional director|technical director|chief executive|director|manager|coordinator|supervisor|chief|head of/i,'Leads, coordinates or supervises the named service or function, including operational planning, team oversight and performance monitoring.']
];
let documented=0,overview=0;
for(const r of D.roleGroups.flatMap(g=>g.roles)){
 if(r.documentedResponsibilities&&String(r.documentedResponsibilities).trim()){r.roleSummary=r.documentedResponsibilities;r.roleSummaryBasis='published-duty';documented++;continue}
 const match=patterns.find(([re])=>re.test(r.title||''));
 r.roleSummary=match?match[1]:('Supports the '+(r.group||'health service').toLowerCase()+' function in the capacity indicated by the position title: '+r.title+'.');
 r.roleSummaryBasis='title-based-general-overview';overview++;
}
D.roleSummaryCoverage={documented,overview,total:documented+overview};
})();
