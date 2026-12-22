// Real visit counter. One visit = one browser per day (Riyadh time), counted after 3 seconds on the page.
// No cookies and no personal details. Devices that opened /stats/ are not counted.
const TRACK = (() => {
  const API = 'https://abacus.jasoncameron.dev', NS = 'vb835dd6d1add664d';
  const store = { get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };
  const day = (ago = 0) => new Date(Date.now() + 3*36e5 - ago*864e5).toISOString().slice(0,10).replace(/-/g,'');
  const minute = () => Math.floor(Date.now()/6e4);
  // number, 0 if the counter does not exist yet, null if the service could not answer
  async function call(kind, key){
    try{
      const r = await fetch(`${API}/${kind}/${NS}/${key}`, {cache:'no-store', keepalive: kind === 'hit'});
      if(r.status === 404) return 0;
      const v = r.ok ? (await r.json()).value : null;
      return Number.isFinite(v) ? v : null;
    }catch(e){ return null; }
  }
  const get = k => call('get', k), hit = k => call('hit', k);
  const mine = () => store.get('trk-me') === '1';
  const counted = location.hostname === 'taregox.github.io' && !navigator.webdriver && !/bot|crawl|spider|preview|lighthouse/i.test(navigator.userAgent);

  async function visit(){
    if(mine() || store.get('trk-day') === day()) return;
    store.set('trk-day', day());
    await Promise.all([hit('day-'+day()), hit('mon-'+day().slice(0,6)), hit('total')]);
  }
  // each open, visible page says "here" once a minute
  async function beat(){
    const m = minute();
    if(mine() || document.hidden || store.get('trk-min') === String(m)) return;
    store.set('trk-min', String(m)); await hit('on-'+m);
  }
  async function online(){
    const m = minute(), v = await Promise.all([get('on-'+m), get('on-'+(m-1))]);
    return v[0] === null && v[1] === null ? null : Math.max(...v);
  }

  // public line in the hero: true numbers only, and only once they are worth showing
  const MIN = {online:2, month:50, total:100};
  async function badge(el){
    const [on, month, total] = await Promise.all([online(), get('mon-'+day().slice(0,6)), get('total')]);
    const n = x => x.toLocaleString('en-US'), few = x => x%100 >= 3 && x%100 <= 10, parts = [];
    if(on >= MIN.online) parts.push(['live', `${n(on)} people here now`, on === 2 ? 'شخصين هنا الحين' : `${n(on)} ${few(on) ? 'أشخاص' : 'شخص'} هنا الحين`]);
    if(month >= MIN.month) parts.push(['', `${n(month)} visits this month`, `${n(month)} ${few(month) ? 'زيارات' : 'زيارة'} هالشهر`]);
    else if(total >= MIN.total) parts.push(['', `${n(total)} visits so far`, `${n(total)} ${few(total) ? 'زيارات' : 'زيارة'} للحين`]);
    el.innerHTML = parts.map(([c,en,ar]) => `<span class="${c}"><span data-l="en">${en}</span><span data-l="ar">${ar}</span></span>`).join('');
    el.hidden = !parts.length;
  }

  if(counted){
    const el = document.getElementById('seen');
    const tick = async () => { if(document.hidden) return; await beat(); if(el) badge(el); };
    let on = false;
    const start = () => { if(on || document.hidden) return; on = true; setTimeout(() => { visit().then(tick); setInterval(tick, 6e4); }, 3000); };
    start(); document.addEventListener('visibilitychange', start);
  }
  return {get, online, day, store};
})();
