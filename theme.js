// Light / dark. Runs in <head> so the page never flashes the wrong theme. Dark is the default; the choice is remembered.
(() => {
  const root = document.documentElement, get = () => root.dataset.theme === 'light' ? 'light' : 'dark';
  let saved = new URLSearchParams(location.search).get('theme');
  try{ saved = saved || localStorage.getItem('theme'); }catch{}
  const paint = () => {
    const light = get() === 'light';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', light ? '#f7f4ee' : '#0f0d0b');
    const b = document.getElementById('theme');
    if(b){ b.setAttribute('aria-pressed', light); b.setAttribute('aria-label', root.lang === 'ar' ? (light ? 'الوضع الغامق' : 'الوضع الفاتح') : (light ? 'Switch to dark mode' : 'Switch to light mode')); }
  };
  const set = t => { root.dataset.theme = t; paint(); };
  set(saved === 'light' ? 'light' : 'dark');
  addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('theme'); if(!b) return;
    paint();
    new MutationObserver(paint).observe(root, {attributes:true, attributeFilter:['lang']});
    let busy = false;
    b.addEventListener('click', () => {
      if(busy) return;
      const next = get() === 'light' ? 'dark' : 'light';
      try{ localStorage.setItem('theme', next); }catch{}
      if(!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return set(next);
      // the new theme opens as a circle from the button
      const r = b.getBoundingClientRect(), x = r.left + r.width/2, y = r.top + r.height/2;
      const R = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
      busy = true; root.classList.add('theming');
      const vt = document.startViewTransition(() => set(next));
      vt.ready.then(() => root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`]},
        {duration:620, easing:'cubic-bezier(.6,0,.2,1)', pseudoElement:'::view-transition-new(root)'})).catch(() => {});
      vt.finished.catch(() => {}).finally(() => { busy = false; root.classList.remove('theming'); });
    });
  });
})();
