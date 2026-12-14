// Makes a review copy of a built deck with a notes box per slide.
// Run: node review.js [deckFile] [outFile] (default: presentation-simple.html presentation-review.html)
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, process.argv[2] || 'presentation-simple.html');
const out = path.join(__dirname, process.argv[3] || 'presentation-review.html');

// Notes already applied to the deck: the review copy removes them from the browser when it opens.
const appliedFile = path.join(__dirname, 'applied-notes.json');
const applied = fs.existsSync(appliedFile) ? JSON.parse(fs.readFileSync(appliedFile, 'utf8')) : [];

const panel = `
<style>
#rv{position:fixed;top:0;right:0;bottom:0;width:360px;box-sizing:border-box;padding:16px;display:flex;flex-direction:column;gap:10px;background:#fff;color:#14203f;font:15px/1.4 Arial,sans-serif;z-index:10}
#rv h4{margin:0;font-size:17px}
#rv textarea{flex:1;box-sizing:border-box;width:100%;resize:none;padding:10px;border:2px solid #3b5bfd;border-radius:8px;font:15px/1.4 Arial,sans-serif}
#rv button{padding:9px;border:1px solid #3b5bfd;border-radius:8px;background:#fff;color:#3b5bfd;font:bold 14px Arial;cursor:pointer}
#rv button.main{background:#3b5bfd;color:#fff}
#rv #rv-status{margin:0;color:#667;font:13px/1.4 Arial,sans-serif}
#rv-list{max-height:30%;overflow:auto;font-size:13px}
#rv-list div{padding:4px 0;border-top:1px solid #e4e6ee;cursor:pointer}
#help{display:none}
</style>
<div id="rv">
<h4 id="rv-title"></h4>
<textarea id="rv-note" placeholder="What should change on this slide?"></textarea>
<p id="rv-status">Saved in this browser as you type. C: write, Esc: back to slides.</p>
<button class="main" id="rv-copy">Copy all notes</button>
<button id="rv-save">Download notes file</button>
<div id="rv-list"></div>
</div>
<script>
(()=>{
const KEY='deck-review-notes',box=document.getElementById('rv'),note=document.getElementById('rv-note'),status=document.getElementById('rv-status');
let store={};try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
// an applied note is removed only if its text is unchanged; an edited or new note stays
const flat=t=>t.replace(/\\s+/g,' ').trim();let cleared=0;
for(const a of ${JSON.stringify(applied).replace(/</g, '\\u003c')}){if(store[a.id]&&flat(store[a.id])===flat(a.text)){delete store[a.id];cleared++}}
if(cleared){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}status.textContent=cleared+' applied note(s) cleared.'}
const title=s=>{const h=s.querySelector('h2,h1');return h?h.textContent.trim():s.id};
function layout(){const w=innerWidth-360;document.getElementById('stage').style.cssText='left:'+w/2+'px;transform:translate(-50%,-50%) scale('+Math.min(w/1920,innerHeight/1080)+')'}
function list(){const el=document.getElementById('rv-list');el.textContent='';
all.forEach((s,i)=>{if(!store[s.id])return;const d=document.createElement('div');d.textContent=(i+1)+'. '+store[s.id];d.onclick=()=>show(i);el.appendChild(d)});
document.getElementById('rv-copy').textContent='Copy all notes ('+el.children.length+')'}
function load(){document.getElementById('rv-title').textContent='Slide '+(n+1)+': '+title(all[n]);note.value=store[all[n].id]||''}
function text(){const lines=all.map((s,i)=>store[s.id]?'Slide '+(i+1)+' ['+s.id+'] "'+title(s)+'": '+store[s.id]:null).filter(Boolean);
return 'Presentation feedback\\n\\n'+(lines.join('\\n\\n')||'(no notes)')+'\\n'}
note.addEventListener('input',()=>{const v=note.value.trim();if(v)store[all[n].id]=note.value;else delete store[all[n].id];
try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){status.textContent='Cannot save here: download the file before closing.'}list()});
box.addEventListener('click',e=>e.stopPropagation());
box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')document.activeElement.blur();
if(e.ctrlKey&&e.key==='Enter'){e.preventDefault();show(n+1);load()}});
addEventListener('keydown',e=>{if((e.key==='c'||e.key==='C')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();note.focus()}});
document.getElementById('rv-copy').onclick=()=>navigator.clipboard.writeText(text()).then(
()=>status.textContent='Copied. Paste it into the chat.',()=>status.textContent='Copy was blocked: use Download.');
document.getElementById('rv-save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text()],{type:'text/plain'}));a.download='presentation-feedback.txt';box.appendChild(a);a.click();a.remove()};
new MutationObserver(()=>{load()}).observe(all[0].parentNode,{subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',layout);layout();load();list();
})();
</script>
</body></html>`;

const html = fs.readFileSync(src, 'utf8');
const end = html.lastIndexOf('</body></html>');
if (end < 0) throw new Error('no closing body in ' + src);
fs.writeFileSync(out, html.slice(0, end) + panel);
console.log(path.basename(out), 'written');
// presentation.html is the same deck without the notes panel, kept in step with the review page.
if (!process.argv[2]) { fs.copyFileSync(src, path.join(__dirname, 'presentation.html')); console.log('presentation.html written'); }
