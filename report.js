// Report viewer: an element with data-report opens that report full size over the slide, scrollable.
// Esc or the Close button returns to the slide; keys go to the report while it is open.
(() => {
  let box = null;
  const close = () => { if (box) { box.remove(); box = null; } };
  function open(el) {
    close();
    box = document.createElement('div');
    box.className = 'rv';
    box.innerHTML = '<div class="rv-bar"><b></b><span>Scroll to read · Esc closes</span><button data-a="tab">Open in a new tab ↗</button><button data-a="x" class="rv-x">Close ✕</button></div><iframe title="report"></iframe>';
    if (el.dataset.kind === 'sketch') box.querySelector('.rv-bar span').textContent = 'A working sketch: click around · Esc closes';
    box.querySelector('b').textContent = el.dataset.title || 'Report';
    const f = box.querySelector('iframe');
    const html = new TextDecoder().decode(Uint8Array.from(atob(REPORTS[el.dataset.report].split(',')[1]), c => c.charCodeAt(0)));
    box.html = html;
    f.srcdoc = html;
    document.body.append(box);
    f.addEventListener('load', () => { f.contentWindow.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }); f.contentWindow.focus(); });
  }
  addEventListener('click', e => {
    if (box) {
      const a = e.target.closest('.rv-bar button');
      if (a && a.dataset.a === 'x') close();
      if (a && a.dataset.a === 'tab') window.open(URL.createObjectURL(new Blob([box.html], { type: 'text/html' })), '_blank');
      if (!e.target.closest('.rv')) close();
      e.stopPropagation(); return;
    }
    const el = e.target.closest('#stage section.on [data-report]');
    if (el) { e.stopPropagation(); e.preventDefault(); open(el); }
  }, true);
  addEventListener('keydown', e => {
    if (!box) return;
    if (e.key === 'Escape') close();
    e.stopPropagation();
  }, true);
})();
