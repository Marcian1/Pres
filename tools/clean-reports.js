// Copies the Atlas Light reports into shots/reports, self-contained and without client names or branding.
const {chromium}=require('C:/Users/DELL/Mendix/Atlas_Light/e2e/node_modules/playwright');const fs=require('fs'),path=require('path');
const SRC='C:/Users/DELL/Mendix/Atlas_Light/',OUT='C:/Users/DELL/Mendix/AI-Team-Presentation/shots/reports/';
const reps={agenda:'reports/Agenda_Module_Audit_Report.html',meeting:'reports/Meeting_Module_Audit_Report.html',dossier:'reports/Dossier_Module_Audit_Report.html',masterdata:'reports/Masterdata_Module_Audit_Report.html',bughunt:'BugHunt_Report_2026-11-28.html',uiaudit:'reports/UI_Audit_Report.html'};
const leaveOut=new Set(['login_page.png','ta_email.png','A_ta_saml.png','A_ta_organisation.png','ta_persons.png','ta_person_new.png']);
const clean=s=>s.replace(/European Central Bank/gi,'the client').replace(/Eurosystem/gi,'').replace(/atlas@cloud\.tadnet\.eu/g,'a real test-environment address').replace(/tadnet/gi,'client-net')
 .replace(/titles of Executive Board, GovC, SEC items/g,'titles of board and committee items').replace(/Executive Board/g,'board')
 .replace(/ECB/g,'Client').replace(/\becb/g,'client').replace(/Ecb/g,'Client').replace(/\ban Client/g,'a client');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage();
const boxes={"rw_item_attendee.png":[[472,222,38,20,468,232]],"A_ta_darwin.png":[[16,40,90,66,110,60]]};
async function mask(file){const b64=fs.readFileSync(file).toString("base64");return p.evaluate(async ([b64,bx])=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const W=im.width,px=(a,b)=>x.getImageData(a,b,1,1).data;
 const blueBar=(()=>{const d=px(W/2,15);return d[2]>120&&d[0]<60})();
 if(blueBar){const d=px(112,8);x.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`;for(let y=0;y<130;y++){const m=px(3,y);if(!(m[2]>120&&m[0]<60))break;x.fillRect(0,y,112,1)}}
 else{const x0=Math.round(W*0.37),x1=Math.round(W*0.63);for(let y=0;y<118;y++){const m=px(W/2,y);if(m[0]>245&&m[1]>245&&m[2]>245)break;const d=px(x0-14,y);x.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`;x.fillRect(x0,y,x1-x0,1)}}
 for(const [a,b2,w,h,sx,sy] of bx){const d=px(sx,sy);x.fillStyle=`rgb(${d[0]},${d[1]},${d[2]})`;x.fillRect(a,b2,w,h)}
 return c.toDataURL('image/png')},[b64,boxes[path.basename(file)]||[]])}
const ph='data:image/svg+xml;base64,'+Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="300"><rect width="100%" height="100%" fill="#EEF1F7"/><text x="50%" y="52%" font-family="Arial" font-size="34" fill="#6B7794" text-anchor="middle">Screenshot left out of the presentation copy (shows client names)</text></svg>').toString('base64');
for(const [k,f] of Object.entries(reps)){let h=clean(fs.readFileSync(SRC+f,'utf8'));const dir=path.dirname(SRC+f);const srcs=[...new Set([...h.matchAll(/src="(ui-audit\/[^"]+)"/g)].map(m=>m[1]))];
 for(const s of srcs){const url=leaveOut.has(path.basename(s))?ph:await mask(dir+'/'+s);h=h.split(`src="${s}"`).join(`src="${url}"`)}
 fs.writeFileSync(OUT+k+'.html',h);console.log(k,srcs.length,'images',(h.length/1e6).toFixed(1),'MB',/ecb|central bank|tadnet/i.test(h)?'LEFTOVER':'clean')}
await b.close()})();
