// Slide menu (inlined by build.js): button bottom left or M. Parts, live previews, search, arrows + Enter.
// Uses all, n, show() and unzoom() from the deck script; NAV.parts comes from deck.json.
(() => {
const COLORS = ['#3B5BFD', '#0E9384', '#E8662A', '#7A4DDB'];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

const style = el('style');
style.textContent = `
#nav-btn{position:fixed;left:14px;bottom:12px;z-index:90;display:flex;align-items:center;gap:8px;padding:9px 16px 9px 13px;border:1px solid #D5DBF0;border-radius:999px;background:#fff;color:#14203F;font:600 14px Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(20,32,63,.16);opacity:.55;transition:opacity .2s,transform .2s}
#nav-btn:hover{opacity:1;transform:translateY(-2px)}
#nav-btn i{width:14px;height:10px;border-top:2px solid;border-bottom:2px solid;position:relative}
#nav-btn i::after{content:"";position:absolute;left:0;right:0;top:2px;border-top:2px solid}
#nav{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;background:rgba(246,247,252,.97);backdrop-filter:blur(8px);font-family:Inter,Arial,sans-serif;color:#14203F;animation:navIn .18s ease}
#nav[hidden]{display:none}
@keyframes navIn{from{opacity:0;transform:scale(1.02)}}
#nav header{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:18px 32px 14px;background:#fff;border-bottom:1px solid #E2E6F5}
#nav input{width:300px;padding:10px 16px;border:2px solid #D5DBF0;border-radius:999px;font:15px Inter,Arial,sans-serif;color:#14203F;outline:none}
#nav input:focus{border-color:#3B5BFD}
#nav .nv-chip{padding:8px 14px;border:2px solid var(--c);border-radius:999px;background:#fff;color:var(--c);font:700 13px Inter,Arial,sans-serif;cursor:pointer}
#nav .nv-chip:hover,#nav .nv-chip.nv-on{background:var(--c);color:#fff}
#nav .nv-keys{margin-left:auto;font-size:13px;color:#6B7394}
#nav .nv-list{flex:1;overflow:auto;padding:4px 32px 40px;scroll-behavior:smooth}
#nav h3{margin:22px 0 12px;font:700 20px 'Space Grotesk',Arial,sans-serif;color:var(--c)}
#nav h3 span{font:600 13px Inter,Arial,sans-serif;color:#6B7394;margin-left:10px}
#nav .nv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
#nav .nv-card{position:relative;display:flex;flex-direction:column;padding:0;border:3px solid transparent;border-radius:14px;background:#fff;text-align:left;cursor:pointer;overflow:hidden;box-shadow:0 3px 12px rgba(20,32,63,.10);transition:transform .15s,box-shadow .15s;color:inherit;font-family:inherit}
#nav .nv-card:hover{transform:translateY(-4px);box-shadow:0 10px 26px rgba(20,32,63,.18)}
#nav .nv-card.nv-sel{border-color:var(--c);box-shadow:0 10px 26px rgba(20,32,63,.22)}
#nav .nv-thumb{display:block;position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#F8F8FB;pointer-events:none;border-bottom:1px solid #E8EAF4}
#nav .nv-thumb>section{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;transform-origin:0 0;transform:scale(var(--k,.13))}
#nav .nv-thumb *{animation:none!important;transition:none!important}
#nav .nv-thumb .term .ln,#nav .nv-thumb .sim .in,#nav .nv-thumb .app-sim .ans,#nav .nv-thumb .app-sim .src,#nav .nv-thumb .frames .fr:first-child{opacity:1!important;transform:none!important}
#nav .nv-thumb .nav-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#EEF1FB;color:#3B5BFD;font-size:120px}
#nav .nv-cap2{display:flex;gap:10px;padding:10px 12px}
#nav .nv-num{flex:none;align-self:flex-start;min-width:30px;padding:3px 0;border-radius:8px;background:var(--c);color:#fff;font-size:13px;font-weight:700;text-align:center}
#nav .nv-t{display:block;font-size:14px;font-weight:700;line-height:1.3}
#nav .nv-e{display:block;margin-top:3px;font-size:12px;color:#6B7394}
#nav .nv-here{position:absolute;right:8px;top:8px;padding:3px 10px;border-radius:999px;background:var(--c);color:#fff;font-size:12px;font-weight:700}
#nav .nv-none{margin:40px 0;color:#6B7394}`;
document.head.append(style);

const btn = el('button'); btn.id = 'nav-btn'; btn.title = 'All slides (M)'; btn.append(el('i'), 'Slides');
const nav = el('div'); nav.id = 'nav'; nav.hidden = true;
const head = el('header'), search = el('input'), list = el('div', 'nv-list');
search.placeholder = 'Search title, topic or number…';
head.append(search);
const cards = [], groups = [];
NAV.parts.forEach((part, p) => {
  const end = p + 1 < NAV.parts.length ? NAV.parts[p + 1].start : all.length;
  const color = COLORS[p % COLORS.length];
  const group = el('div'), h = el('h3', null, part.name), grid = el('div', 'nv-grid'), chip = el('button', 'nv-chip', part.name);
  group.style.setProperty('--c', color); chip.style.setProperty('--c', color);
  h.append(el('span', null, (end - part.start) + ' slides'));
  chip.onclick = () => { search.value = ''; filter(); list.scrollTo({ top: group.offsetTop - list.offsetTop }); select(cards.findIndex(c => c.i === part.start), false); search.focus(); };
  for (let i = part.start; i < end; i++) {
    const s = all[i], h12 = s.querySelector('h1,h2'), eyebrow = s.querySelector('.eyebrow');
    const title = h12 ? h12.textContent.trim() : s.id, topic = eyebrow ? eyebrow.textContent.trim() : '';
    const card = el('button', 'nv-card'), thumb = el('span', 'nv-thumb'), cap = el('span', 'nv-cap2'), text = el('span');
    text.append(el('span', 'nv-t', title), el('span', 'nv-e', topic));
    cap.append(el('span', 'nv-num', i + 1), text);
    card.append(thumb, cap);
    card.onclick = () => go(i);
    grid.append(card);
    cards.push({ card, thumb, i, group, chip, key: (title + ' ' + topic).toLowerCase() });
  }
  head.append(chip); group.append(h, grid); list.append(group); groups.push({ group, chip });
});
head.append(el('span', 'nv-keys', '← ↑ → ↓ choose · Enter open · Esc close'));
const none = el('p', 'nv-none', 'No slide matches.'); none.hidden = true; list.append(none);
nav.append(head, list);
document.body.append(btn, nav);

// previews are copied from the real slides only when they scroll into view
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target);
  const copy = all[cards.find(c => c.thumb === e.target).i].cloneNode(true);
  copy.removeAttribute('id'); copy.classList.remove('on');
  copy.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
  copy.querySelectorAll('aside,canvas.mask,.marks,.zhint,.nv-ctl').forEach(x => x.remove());
  copy.querySelectorAll('video').forEach(v => v.replaceWith(el('div', 'nav-play', '▶')));
  e.target.append(copy);
}), { root: list, rootMargin: '300px' });

let sel = 0;
const shown = () => cards.filter(c => !c.card.hidden);
function size() { const c = shown()[0]; if (c) list.style.setProperty('--k', c.thumb.clientWidth / 1920); }
function select(k, scroll = true) {
  if (cards[sel]) cards[sel].card.classList.remove('nv-sel');
  sel = k;
  if (!cards[sel]) return;
  cards[sel].card.classList.add('nv-sel');
  groups.forEach(g => g.chip.classList.toggle('nv-on', g.group === cards[sel].group));
  if (scroll) cards[sel].card.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
function filter() {
  const q = search.value.trim().toLowerCase(), isNum = /^\d+$/.test(q);
  cards.forEach(c => c.card.hidden = !!q && !(isNum ? String(c.i + 1).startsWith(q) : c.key.includes(q)));
  groups.forEach(g => g.group.hidden = !cards.some(c => c.group === g.group && !c.card.hidden));
  none.hidden = shown().length > 0;
  size();
}
// up/down: nearest card in the next row, also across parts
function vertical(dir) {
  const from = cards[sel].card.getBoundingClientRect();
  let best = -1, score = Infinity;
  cards.forEach((c, k) => {
    if (c.card.hidden) return;
    const r = c.card.getBoundingClientRect(), dy = (r.top - from.top) * dir;
    if (dy < from.height / 2) return;
    const s = dy * 10 + Math.abs(r.left - from.left);
    if (s < score) { score = s; best = k; }
  });
  if (best >= 0) select(best);
}
function step(dir) { const v = shown(), at = v.indexOf(cards[sel]); const next = v[at + dir]; if (next) select(cards.indexOf(next)); }
function open() {
  unzoom();
  nav.hidden = false; search.value = ''; filter();
  cards.forEach(c => { const h = c.card.querySelector('.nv-here'); if (h) h.remove(); });
  const cur = cards.findIndex(c => c.i === n);
  cards[cur].card.append(el('span', 'nv-here', 'You are here'));
  select(cur, false);
  cards[cur].card.scrollIntoView({ block: 'center', behavior: 'instant' });
  cards.forEach(c => { if (!c.thumb.firstChild) seen.observe(c.thumb); });
  search.focus();
}
function close() { nav.hidden = true; document.activeElement.blur(); }
function go(i) { close(); show(i); }

search.addEventListener('input', () => { filter(); const v = shown(); if (v.length) select(cards.indexOf(v.find(c => c.i === n) || v[0])); });
btn.addEventListener('click', e => { e.stopPropagation(); open(); });
nav.addEventListener('click', e => e.stopPropagation());
// capture phase, so the deck's own keys stay quiet while the menu is open
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (nav.hidden) {
    if ((e.key === 'm' || e.key === 'M') && !/^(TEXTAREA|INPUT)$/.test(e.target.tagName)) { e.preventDefault(); e.stopImmediatePropagation(); open(); }
    return;
  }
  e.stopImmediatePropagation();
  const k = e.key;
  if (k === 'Escape') close();
  else if (k === 'Enter') { const c = cards[sel]; if (c && !c.card.hidden) go(c.i); }
  else if (k === 'ArrowRight') step(1);
  else if (k === 'ArrowLeft') step(-1);
  else if (k === 'ArrowDown') vertical(1);
  else if (k === 'ArrowUp') vertical(-1);
  else { search.focus(); return; }
  e.preventDefault();
}, true);
addEventListener('resize', () => { if (!nav.hidden) size(); });
addEventListener('hashchange', () => { if (!nav.hidden) close(); });
})();

// Back / forward buttons around the Slides button, and a control bar on every clip (hover): pause, jump to any second.
// Keys on a clip slide: P pause, J / L back / forward 5 seconds.
(() => {
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const style = el('style');
style.textContent = `
#nav-btn{left:60px}
.nv-arrow{position:fixed;bottom:12px;z-index:90;width:38px;height:36px;border:1px solid #D5DBF0;border-radius:999px;background:#fff;color:#14203F;font:700 20px/1 Arial,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(20,32,63,.16);opacity:.55;transition:opacity .2s,transform .2s}
.nv-arrow:hover{opacity:1;transform:translateY(-2px)}
.nv-ctl{white-space:normal;line-height:1;position:absolute;left:12px;right:12px;bottom:12px;z-index:5;display:flex;align-items:center;gap:14px;padding:8px 18px 8px 8px;border-radius:999px;background:rgba(255,255,255,.96);border:2px solid #D5DBF0;box-shadow:0 8px 24px rgba(20,32,63,.2);opacity:0;transition:opacity .2s;cursor:default}
.nv-host{position:relative}
.nv-host:hover .nv-ctl,.bigclip:hover .nv-ctl,.nv-ctl.nv-flash{opacity:1}
.bigclip:hover .cap,.nv-ctl.nv-flash~.cap{opacity:0}
.bigclip.zoomed .zhint{bottom:84px}
body:has(.bigclip.zoomed) :is(#nav-btn,.nv-arrow,#help){display:none}
.nv-ctl button{flex:none;width:46px;height:46px;border:0;border-radius:50%;background:#3B5BFD;color:#fff;font:700 18px Arial,sans-serif;cursor:pointer}
.nv-ctl input{flex:1;height:10px;accent-color:#3B5BFD;cursor:pointer}
.nv-ctl span{flex:none;min-width:130px;text-align:right;font:700 20px 'JetBrains Mono',monospace;color:#14203F}`;
document.head.append(style);

const arrow = (label, title, left, d) => { const b = el('button', 'nv-arrow', label); b.title = title; b.style.left = left; b.onclick = e => { e.stopPropagation(); b.blur(); show(n + d); }; document.body.append(b); };
arrow('‹', 'Previous slide', '14px', -1);
arrow('›', 'Next slide', '165px', 1);

const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const clips = new Map();
document.querySelectorAll('#stage .bigclip video').forEach(v => {
  const load = v.getAttribute('onloadedmetadata') || '', loop = v.getAttribute('ontimeupdate') || '';
  const start = +(load.match(/currentTime=([\d.]+)/) || [0, 0])[1];
  const skip = loop.match(/currentTime>([\d.]+)&&this\.currentTime<([\d.]+)/); // a wait that the loop jumps over
  const end = +(loop.match(/currentTime>([\d.]+)\|\|/) || [0, 0])[1];
  const parts = () => { const e = end || v.duration || start; return skip ? [[start, +skip[1]], [+skip[2], e]] : [[start, e]]; };
  const length = () => parts().reduce((a, [x, y]) => a + y - x, 0);
  const toClip = t => parts().reduce((a, [x, y]) => a + Math.max(0, Math.min(y, t) - x), 0);
  const toVideo = t => { for (const [x, y] of parts()) { if (t < y - x) return x + t; t -= y - x; } return parts().at(-1)[1]; };

  const bar = el('div', 'nv-ctl'), btn = el('button'), range = el('input'), time = el('span');
  range.type = 'range'; range.min = 0; range.step = 0.1; range.value = 0;
  bar.append(btn, range, time); v.parentElement.prepend(bar);
  let dragging = false, timer = 0;
  const paint = () => {
    const len = length(), at = Math.min(len, toClip(v.currentTime));
    range.max = len; if (!dragging) range.value = at;
    time.textContent = clock(at) + ' / ' + clock(len);
    btn.textContent = v.paused ? '▶' : '❚❚';
  };
  const seek = t => { v.currentTime = toVideo(Math.max(0, Math.min(length() - 0.3, t))); paint(); };
  const toggle = () => v.paused ? v.play() : v.pause();
  const flash = () => { bar.classList.add('nv-flash'); clearTimeout(timer); timer = setTimeout(() => bar.classList.remove('nv-flash'), 2000); };
  ['timeupdate', 'play', 'pause', 'seeked', 'durationchange', 'loadedmetadata'].forEach(n => v.addEventListener(n, paint));
  range.addEventListener('input', () => { dragging = true; seek(+range.value); });
  range.addEventListener('change', () => { dragging = false; range.blur(); });
  btn.onclick = () => { toggle(); btn.blur(); };
  // clicks on the bar must not zoom the clip or move the deck
  ['click', 'mousedown'].forEach(n => bar.addEventListener(n, e => e.stopPropagation()));
  paint();
  clips.set(v.closest('section'), { toggle, flash, jump: d => seek(toClip(v.currentTime) + d), zoomed: () => !!v.closest('.zoomed') });
});

document.querySelectorAll('#stage .term, #stage .sim, #stage .planpic, #stage .anim').forEach(host => {
  const section = host.closest('section');
  if (clips.has(section)) return;
  const bar = el('div', 'nv-ctl'), btn = el('button'), range = el('input'), time = el('span');
  range.type = 'range'; range.min = 0; range.step = 0.1; range.value = 0;
  bar.append(btn, range, time); host.classList.add('nv-host'); host.prepend(bar);
  const anims = () => host.getAnimations({ subtree: true }).filter(a => !bar.contains(a.effect.target) && isFinite(a.effect.getComputedTiming().endTime));
  const end = a => a.effect.getComputedTiming().endTime;
  const length = () => Math.max(0, ...anims().map(end)) / 1000;
  const at = () => Math.max(0, ...anims().map(a => a.currentTime || 0)) / 1000;
  const playing = () => anims().some(a => a.playState === 'running');
  let dragging = false, timer = 0;
  const paint = () => {
    const len = length(), now = Math.min(len, at());
    bar.style.display = len > 2 ? '' : 'none'; range.max = len; if (!dragging) range.value = now;
    time.textContent = clock(now) + ' / ' + clock(len);
    btn.textContent = playing() ? '❚❚' : '▶';
  };
  const set = (t, play) => { anims().forEach(a => { a.pause(); a.currentTime = Math.min(t * 1000, end(a)); if (play && t * 1000 < end(a)) a.play(); }); paint(); };
  const toggle = () => playing() ? set(at(), false) : set(at() >= length() - 0.05 ? 0 : at(), true);
  const flash = () => { bar.classList.add('nv-flash'); clearTimeout(timer); timer = setTimeout(() => bar.classList.remove('nv-flash'), 2000); };
  range.addEventListener('input', () => { dragging = true; set(+range.value, false); });
  range.addEventListener('change', () => { dragging = false; range.blur(); });
  btn.onclick = () => { toggle(); btn.blur(); };
  ['click', 'mousedown'].forEach(n => bar.addEventListener(n, e => e.stopPropagation()));
  setInterval(() => { if (all[n] === section) paint(); }, 100);
  clips.set(section, { toggle, flash, jump: d => set(Math.max(0, Math.min(length(), at() + d)), playing()), zoomed: () => false });
});

addEventListener('keydown', e => {
  const c = clips.get(all[n]), k = e.key.toLowerCase();
  if (!c || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|INPUT)$/.test(e.target.tagName) && e.target.type !== 'range') return;
  if (k === 'j') c.jump(-5); else if (k === 'l') c.jump(5);
  else if (k === 'p' && !c.zoomed()) c.toggle(); else return; // zoomed: the deck handles P
  c.flash(); e.preventDefault();
});
})();
