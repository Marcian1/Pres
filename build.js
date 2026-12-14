// Builds a self-contained HTML deck. Run: node build.js [deckFolder] [outFile] (default: deck presentation.html)
const fs = require('fs'), path = require('path');
const proj = path.join(__dirname, process.argv[2] || 'deck', 'project');
const deck = JSON.parse(fs.readFileSync(path.join(proj, 'deck.json'), 'utf8'));
const images = {
  'a1a1': 'maia-summary.jpg', 'a2a2': 'maia-stale-list.jpg',
  '5b7e7245ad12f9b901112560cead64f2': 'flowscope-executions', 'e05b2843d3a63bb92caaa2db7c4139ea': 'flowscope-detail',
  'dee3b14ae4069ed4b2955ed7b045f9f4': 'resourcemonitor-dashboard', '974e1735e5e7a5e310f3ace94e0c4d86': 'logfiles-logs',
  '34b525bbfc7659f5f62629da503b9809': 'darwin-console', '833ee8e1b930c14f55ee5bc5a5e03f89': 'darwin-console-response',
  '9f9e1c8c3f1bbb908f155ec7a701700e': 'darwin-mock-dashboard', '32fb26dc15c7d1739e86454a57a9f669': 'ceba-ask-card',
  '2cc76f547cf6f069217e172784a95352': 'bedrock-connections-crop', '50fa33e28fe856053ad6cd8551a56222': 'bedrock-calllog-crop',
  '239e63656f3a0c23342e73917e44300a': 'mockup-darwin-console', 'aaf0c5476757daafffb297141f061902': 'mockup-darwin-workspace',
  'c201': 'dcc-1-card', 'c202': 'dcc-2-preview', 'c203': 'dcc-3-progress', 'c204': 'dcc-4-done', 'c205': 'dcc-5-mock', 'c206': 'dcc-perm-pick', 'c207': 'dcc-perm-rights', 'c208': 'dcc-perm-done',
  'd101': 'tickets-1-ask', 'f101': 'rep-agenda', 'f102': 'rep-bughunt', 'f103': 'rep-ui', 'f104': 'rep-ui-shot', 'e101': 'rm-idcard', 'e102': 'fs-idcard', 'd201': 'aws-how-ask', 'd202': 'aws-how-sources', 'd203': 'aws-how-answer', 'd102': 'tickets-2-answer', 'd103': 'tickets-3-sources',
  'c301': 'concord-1-ask', 'c302': 'concord-2-work', 'c303': 'concord-3-done', 'c304': 'concord-4-pages',
  'b104': 'rm-a', 'b105': 'rm-b', 'b106': 'rm-c', 'b101': 'logfiles-dayfiles', 'b102': 'resourcemonitor-memory', 'b103': 'resourcemonitor-threads', 'a301': 'mock-tree', 'a302': 'mock-log', 'a303': 'mock-fail', 'a304': 'mock-lat', 'a305': 'mock-detail', 'a306': 'mock-failbtn', 'a307': 'mock-over'
};
const icons = {
  Chat: '<path d="M4 5h16v11H9l-5 4z"/>', CheckCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  Code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>', EyeSlash: '<path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6zM4 4l16 16"/>',
  FlowArrow: '<circle cx="5" cy="6" r="2"/><path d="M7 6h5v12h8M17 15l3 3-3 3"/>',
  Lightbulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z"/>',
  Lightning: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  Link: '<path d="M10 14l4-4M9 7l2-2a4 4 0 0 1 6 6l-2 2M15 17l-2 2a4 4 0 0 1-6-6l2-2"/>',
  Lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  PaperPlane: '<path d="M3 11l18-8-7 18-3-7zM11 14l10-11"/>', Search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  Tool: '<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9M14 6a4 4 0 0 1 4-2l-2 3 2 2 3-2"/>',
  Users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 14a6 6 0 0 1 3 6"/>',
  Warning: '<path d="M12 4l9 16H3zM12 10v4M12 17v.5"/>',
  Terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  Server: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
  Book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
  Pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
  Stopwatch: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
  FileText: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
  Shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  Plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  Sparkle: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  Map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  Database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  Cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z"/>',
  Laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  Window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6 6.5h.01M8.5 6.5h.01"/>'
};
const reports = {}; // full reports, stored once, opened by report.js
const slides = deck.order.map((id, i) => {
  let h = fs.readFileSync(path.join(proj, 'slides', id + '.html'), 'utf8');
  h = h.replace(/\/_blob\/([0-9a-f]+)/g, (m, k) => {
    if (!images[k]) throw new Error('unknown image ' + k + ' in ' + id);
    const file = images[k].includes('.') ? images[k] : images[k] + '.png';
    return `data:image/${file.endsWith('.jpg') ? 'jpeg' : 'png'};base64,` + fs.readFileSync(path.join(__dirname, 'shots/out', file)).toString('base64');
  });
  h = h.replace(/\/_report\/([\w-]+)/g, (m, k) => { reports[k] = reports[k] || 'data:text/html;base64,' + fs.readFileSync(path.join(__dirname, 'shots/reports', k + '.html')).toString('base64'); return k; });
  h = h.replace(/\/_clip\/([\w-]+)/g, (m, k) => 'data:video/webm;base64,' + fs.readFileSync(path.join(__dirname, 'shots/out', k + '.webm')).toString('base64'));
  h = h.replace(/<x-icon name="(\w+)"([^>]*)>\s*<\/x-icon>/g, (m, n, rest) => {
    if (!icons[n]) throw new Error('unknown icon ' + n);
    return `<x-icon${rest}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg></x-icon>`;
  });
  // href="#@slide-id" becomes a jump link to that slide's number
  h = h.replace(/href="#@([\w-]+)"/g, (m, t) => {
    const k = deck.order.indexOf(t);
    if (k < 0) throw new Error('unknown slide link ' + t + ' in ' + id);
    return `href="#${k + 1}"`;
  });
  return h.replace('<p class="pg"></p>', `<p>${i + 1}</p>`);
});
const fonts = Object.values(deck.faces).map(f => `<link rel="stylesheet" href="${f.href}">`).join('');
fs.writeFileSync(path.join(__dirname, process.argv[3] || 'presentation.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${deck.title}</title>${fonts}
<style>
${fs.readFileSync(path.join(proj, 'deck.css'), 'utf8')}
html,body{margin:0;height:100%;overflow:hidden;background:#000}
#stage{position:absolute;left:50%;top:50%;width:1920px;height:1080px}
#stage>section{position:absolute;inset:0;overflow:hidden}
#stage>section:not(.on){display:none!important}
aside{display:none}
x-icon{display:inline-block;width:32px;height:32px;flex:none}x-icon svg{width:100%;height:100%;display:block}
x-connector{display:block;height:0;border-top:3px solid;position:relative}
x-connector::after{content:"";position:absolute;right:0;top:-9px;border:solid;border-width:3px 3px 0 0;width:9px;height:9px;transform:rotate(45deg)}
#help{position:fixed;right:12px;bottom:8px;font:14px Arial;color:#888;transition:opacity 1s}
</style></head><body>
<div id="stage">
${slides.join('\n')}
</div>
<div id="help">\u2190 \u2192 move \u00b7 F full screen \u00b7 N speaker notes \u00b7 M all slides \u00b7 P pause clip \u00b7 J/L 5 s \u00b7 number + Enter jumps</div>
<script>
const all=[...document.querySelectorAll('#stage>section')];let n=0,typed='',notes=null;
function fit(){document.getElementById('stage').style.transform='translate(-50%,-50%) scale('+Math.min(innerWidth/1920,innerHeight/1080)+')'}
// clips with class zoom: click fills the slide; then wheel zooms, drag moves, Shift+drag highlights
let Z=null;
function unzoom(){if(!Z)return;cancelAnimationFrame(Z.raf);const z=Z.el;z.classList.remove('zoomed');z.style.transform='';Z.video.style.transform='';z.querySelectorAll('.mask').forEach(m=>m.style.transform='');Z.video.play&&Z.video.play();Z.marks.remove();Z.hint.remove();Z=null}
function zoom(el){const s=el.closest('section').getBoundingClientRect(),r=el.getBoundingClientRect(),k=s.width/1920,video=el.querySelector('video,img');
el.classList.add('zoomed');el.style.transform='translate('+(s.left+s.width/2-r.left-r.width/2)/k+'px,'+(s.top+s.height/2-r.top-r.height/2)/k+'px) scale('+Math.min(s.width/r.width,s.height/r.height)+')';
const marks=document.createElement('div');marks.className='marks';const hint=document.createElement('div');hint.className='zhint';hint.textContent='Wheel: zoom · Drag: move · Shift+drag: highlight '+(video.play?' · P: pause':'')+' · X: clear · Click: back';el.append(marks,hint);
Z={el,video,marks,hint,s:1,x:0,y:0,t:{s:1,x:0,y:0},raf:0,last:0,drag:null,moved:false,layers:[video,...el.querySelectorAll('.mask')]};
Z.layers.forEach(m=>m.style.transformOrigin=(-m.offsetLeft)+'px '+(-m.offsetTop)+'px');place()}
function clamp(v){const m=Z.el.clientWidth,h=Z.el.clientHeight;v.x=Math.min(0,Math.max(m*(1-v.s),v.x));v.y=Math.min(0,Math.max(h*(1-v.s),v.y))}
function place(){const t='translate3d('+Z.x+'px,'+Z.y+'px,0) scale('+Z.s+')';for(const m of Z.layers)m.style.transform=t;Z.marks.style.transform=t}
function glide(now){if(!Z)return;const k=1-Math.exp(-Math.min(64,now-Z.last)/70),t=Z.t;Z.last=now;Z.s+=(t.s-Z.s)*k;Z.x+=(t.x-Z.x)*k;Z.y+=(t.y-Z.y)*k;
const done=Math.abs(t.s-Z.s)<.002&&Math.abs(t.x-Z.x)<.3&&Math.abs(t.y-Z.y)<.3;if(done){Z.s=t.s;Z.x=t.x;Z.y=t.y}place();Z.raf=done?0:requestAnimationFrame(glide)}
function move(){clamp(Z.t);if(!Z.raf){Z.last=performance.now();Z.raf=requestAnimationFrame(glide)}}
function hold(){cancelAnimationFrame(Z.raf);Z.raf=0;Z.t={s:Z.s,x:Z.x,y:Z.y}}
function local(e){const r=Z.el.getBoundingClientRect(),k=Z.el.offsetWidth/r.width;return{x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k}}
addEventListener('wheel',e=>{if(!Z)return;e.preventDefault();const p=local(e),t=Z.t,d=Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?33:1))),s=Math.max(1,Math.min(5,t.s*Math.exp(-d*.0022)));
t.x=p.x-(p.x-t.x)*s/t.s;t.y=p.y-(p.y-t.y)*s/t.s;t.s=s;move()},{passive:false});
addEventListener('mousedown',e=>{if(!Z||e.button!==0)return;e.preventDefault();hold();const p=local(e);Z.moved=false;Z.drag={p,x:Z.x,y:Z.y,box:null};
if(e.shiftKey){const b=document.createElement('i');Z.marks.append(b);Z.drag.box=b}});
addEventListener('mousemove',e=>{if(!Z||!Z.drag)return;const p=local(e),d=Z.drag,dx=p.x-d.p.x,dy=p.y-d.p.y;if(Math.abs(dx)+Math.abs(dy)>5)Z.moved=true;
if(d.box){const a={x:(d.p.x-Z.x)/Z.s,y:(d.p.y-Z.y)/Z.s},c={x:(p.x-Z.x)/Z.s,y:(p.y-Z.y)/Z.s};Object.assign(d.box.style,{left:Math.min(a.x,c.x)+'px',top:Math.min(a.y,c.y)+'px',width:Math.abs(c.x-a.x)+'px',height:Math.abs(c.y-a.y)+'px'})}
else if(Z.moved){Z.x=d.x+dx;Z.y=d.y+dy;clamp(Z);Z.t={s:Z.s,x:Z.x,y:Z.y};place()}});
addEventListener('mouseup',()=>{if(Z)Z.drag=null});
// solid patch over a logo in a recording, coloured from a video pixel next to it
(function paintMasks(){document.querySelectorAll('section.on canvas.mask').forEach(c=>{const v=c.parentElement.querySelector('video');if(v.readyState>1)c.getContext('2d').drawImage(v,70,60,1,1,0,0,1,1)});requestAnimationFrame(paintMasks)})();
function zoomClick(e){if(Z){if(Z.moved||e.shiftKey){Z.moved=false}else if(Z.t.s>1){Z.t={s:1,x:0,y:0};move()}else unzoom();return true}
const el=e.target.closest('.zoom');if(el){zoom(el);return true}return false}
function zoomKey(e){if(!Z)return false;const k=e.key.toLowerCase();if(k==='p'&&Z.video.play){Z.video.paused?Z.video.play():Z.video.pause()}else if(k==='x')Z.marks.textContent='';else if(k==='escape')unzoom();else return false;e.preventDefault();return true}
function show(i){unzoom();n=Math.max(0,Math.min(all.length-1,i));all.forEach((s,k)=>s.classList.toggle('on',k===n));history.replaceState(null,'','#'+(n+1));paint()}
function paint(){if(!notes||notes.closed)return;const d=notes.document,a=all[n].querySelector('aside'),nx=all[n+1]&&all[n+1].querySelector('h1,h2');
d.body.innerHTML='<p style="color:#666">Slide '+(n+1)+' of '+all.length+'</p><p>'+(a?a.innerHTML:'')+'</p><p style="color:#666">Next: '+(nx?nx.textContent:'end')+'</p>'}
addEventListener('keydown',e=>{const k=e.key;if(e.ctrlKey||e.metaKey||e.altKey)return;if(zoomKey(e))return;
if(k>='0'&&k<='9'){typed+=k;return}
if(k==='Enter'&&typed)show(typed-1);
else if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k))show(n+1);
else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k))show(n-1);
else if(k==='Home')show(0);else if(k==='End')show(all.length-1);
else if(k==='f'||k==='F')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
else if(k==='n'||k==='N'){notes=window.open('','notes','width=700,height=500');if(notes){notes.document.title='Speaker notes';notes.document.body.style.font='22px/1.5 Arial';notes.addEventListener('keydown',ev=>dispatchEvent(new KeyboardEvent('keydown',{key:ev.key})));paint()}}
else return;typed='';e.preventDefault()});
addEventListener('click',e=>{if(zoomClick(e))return;e.target.closest('a')||show(n+(e.clientX<innerWidth/4?-1:1))});
addEventListener('resize',fit);addEventListener('hashchange',()=>show((+location.hash.slice(1)||1)-1));
setTimeout(()=>document.getElementById('help').style.opacity=0,6000);
fit();show((+location.hash.slice(1)||1)-1);
</script>
<script>const REPORTS=${JSON.stringify(reports)};</script>
<script>const NAV=${JSON.stringify({ parts: Object.values(deck.sections).map(p => ({ name: p.description, start: deck.order.indexOf(p.start) })).sort((x, y) => x.start - y.start) })};
${fs.readFileSync(path.join(__dirname, 'nav.js'), 'utf8')}
${fs.readFileSync(path.join(__dirname, 'report.js'), 'utf8')}</script></body></html>`);
console.log(process.argv[3] || 'presentation.html', ':', slides.length, 'slides');
