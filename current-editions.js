/* Current-edition policy for the public WRHA manual catalogue and Gia.
 * Remove only explicitly superseded/historical publications. Do not remove
 * addenda, amendments or supplements merely because they are older.
 */
(function(){'use strict';
 const D=window.WRHA_DATA;if(!Array.isArray(D?.manuals))return;
 const excluded=new Set(['deep-old-interim-diabetes','deep-old-interim-hypertension','mohw-extended-6']);
 const historical=d=>d.historical===true||d.category==='Historical & Archived Guidance'||excluded.has(d.id)||/historical\s*[—–-]|superseded by|not for current clinical practice|historical draft/i.test([d.title,d.description,d.status].join(' '));
 const removed=D.manuals.filter(historical);
 D.manuals.splice(0,D.manuals.length,...D.manuals.filter(d=>!historical(d)));
 window.WRHA_CURRENT_EDITION_POLICY=Object.freeze({removed:removed.map(d=>({id:d.id,title:d.title})),rule:'Explicitly archived, historical or superseded publications only; supplements retained'});
})();
