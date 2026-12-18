// ---------- content ----------
const STEPS = [
  [{en:'Find',ar:'الوصول'},{en:'Lead lists, outreach, first call',ar:'قوائم العملاء، التواصل، أول اتصال'}],
  [{en:'Close',ar:'الإغلاق'},{en:'Price, negotiate, sign',ar:'التسعير، التفاوض، العقد'}],
  [{en:'Insight',ar:'الرؤية'},{en:'The cultural truth to build on',ar:'الحقيقة الثقافية اللي نبني عليها'}],
  [{en:'Pitch',ar:'العرض'},{en:'A deck the client says yes to',ar:'عرض يقول له العميل: تم'}],
  [{en:'Board',ar:'البورد'},{en:'Copy, mood board, storyboard',ar:'النص، مود بورد، ستوري بورد'}],
  [{en:'Cast & scout',ar:'الكاستنج والمواقع'},{en:'Talent, locations, permits',ar:'الممثلين، المواقع، التصاريح'}],
  [{en:'Direct',ar:'الإخراج'},{en:'Crew, lighting, blocking, the shoot',ar:'الطاقم، الإضاءة، البلوكنج، التصوير'}],
  [{en:'Deliver',ar:'التسليم'},{en:'Edit, deliver, get paid',ar:'مونتاج، تسليم، تحصيل'}],
];

// ratio: v = vertical 9:16, s = square, l = landscape
const PROJECTS = [
  {
    id:'naeemhills', cover:'naeemhills', client:'Rakza · Ibham',
    tag:{en:'Naeem Hills · Real estate',ar:'نعيم هيلز · عقار'},
    sum:{en:'A vertical walkthrough for Naeem Hills, a four-unit building by Ibham Real Estate Development, marketed by Rakza.',ar:'جولة عمودية في نعيم هيلز، مبنى من أربع وحدات من إبهام للتطوير العقاري، وتسويق ركزة.'},
    idea:{en:'One host walks you from the entrance to your own door in a single journey: the smart lock, the private lift, the parcel box, the finished unit. Buyers feel the building before they ever visit.',ar:'مضيف واحد يمشي معك من المدخل لين باب بيتك في رحلة وحدة: القفل الذكي، المصعد الخاص، صندوق الشحنات، والوحدة جاهزة. المشتري يحس بالمبنى قبل ما يزوره.'},
    role:{en:'Concept, script, direction, shoot.',ar:'الفكرة، النص، الإخراج، التصوير.'},
    films:[['naeemhills','v',{en:'Walkthrough film',ar:'فيلم الجولة'}]],
  },
  {
    id:'mycorner', cover:'furniture-food', client:'MyCorner',
    tag:{en:'Furniture films',ar:'أفلام أثاث'},
    sum:{en:'Handmade tables and kids’ furniture, filmed in real Saudi homes.',ar:'طاولات مصنوعة يدوياً وأثاث أطفال، مصوّرة في بيوت سعودية حقيقية.'},
    idea:{en:'Show each piece in the moment it was made for: gahwa and dates on stone, a family lunch in the garden, a bedtime reading corner.',ar:'نعرض كل قطعة في اللحظة اللي انصنعت لها: قهوة وتمر على الحجر، غداء عائلي في الحديقة، ركن قراءة قبل النوم.'},
    role:{en:'Concept, locations, styling, casting, direction, shoot.',ar:'الفكرة، المواقع، التنسيق، الكاستنج، الإخراج، التصوير.'},
    films:[['furniture-food','l',{en:'Dining table',ar:'طاولة الطعام'}],['furniture-tables','l',{en:'Coffee tables',ar:'طاولات القهوة'}],['furniture-kidbed','l',{en:'Kids’ room',ar:'غرفة الأطفال'}]],
  },
  {
    id:'ballpress', cover:'ballpress-overgrip', client:'Ball Press',
    tag:{en:'Product ad series',ar:'سلسلة إعلانات منتج'},
    sum:{en:'A founder-led ad series for a padel-ball pressuriser.',ar:'سلسلة إعلانات بصوت المؤسس لجهاز يحافظ على كور البادل.'},
    idea:{en:'Two years of playing, the problem, six months of research, the product, ten court contracts. The founder tells it straight to camera, then a kinetic cut sells the product.',ar:'سنتين لعب، المشكلة، ست شهور بحث، المنتج، عشر عقود مع ملاعب. المؤسس يحكيها للكاميرا مباشرة، وبعدها نسخة كاينتك تبيع المنتج.'},
    role:{en:'Concept, script, direction, shoot, on-screen copy.',ar:'الفكرة، النص، الإخراج، التصوير، نصوص الشاشة.'},
    films:[['ballpress-founder','l',{en:'Founder story',ar:'قصة المؤسس'}],['ballpress-kinetic','l',{en:'Kinetic cut',ar:'نسخة كاينتك'}],['ballpress-courts','l',{en:'For court owners',ar:'لأصحاب الملاعب'}],['ballpress-club','l',{en:'At the club',ar:'في النادي'}],['ballpress-overgrip','l',{en:'Overgrip explainer',ar:'شرح الأوفرجريب'}],['ballpress-overgrip-tip','v',{en:'Sweaty hands tip',ar:'نصيحة لليد المتعرقة'}]],
  },
  {
    id:'strike', cover:'strike-2', client:'Strike',
    tag:{en:'Padel brand films',ar:'أفلام براند بادل'},
    sum:{en:'Tactile, close-up padel films: rackets, shoes, the ball, the court.',ar:'أفلام بادل قريبة وملموسة: المضرب، الحذاء، الكورة، الملعب.'},
    idea:{en:'Make the sport feel physical: macro details and low angles instead of wide match coverage.',ar:'نخلي الرياضة تنحس: تفاصيل قريبة وزوايا منخفضة بدل لقطات المباراة الواسعة.'},
    role:{en:'Concept, direction, shoot.',ar:'الفكرة، الإخراج، التصوير.'},
    films:[['strike-2','l',{en:'4:3 film',ar:'فيلم 4:3'}],['strike-1','v',{en:'Vertical film',ar:'فيلم عمودي'}],['strike-3','v',{en:'3:4 reel',ar:'ريل 3:4'}]],
  },
  {
    id:'tnt', cover:'tnt', client:'TNT',
    tag:{en:'Basketball film',ar:'فيلم كرة سلة'},
    sum:{en:'A basketball film that runs from the afternoon court into the night game.',ar:'فيلم كرة سلة يمشي من ملعب العصر لين مباراة الليل.'},
    idea:{en:'Follow the game from day into night, with fast handheld movement and the light changing on court.',ar:'نتابع اللعب من النهار لين الليل، بحركة كاميرا سريعة والإضاءة تتغير على الملعب.'},
    role:{en:'Direction, shoot, edit.',ar:'الإخراج، التصوير، المونتاج.'},
    films:[['tnt','l',{en:'Film',ar:'الفيلم'}]],
  },
];

const BOARDS_8OZ = ['8oz-1','8oz-2','8oz-3','8oz-4','8oz-5','8oz-6'];
const BOARDS_DIRIYAH = ['diriyah-deck-1','diriyah-deck-2','diriyah-deck-3','diriyah-deck-4','diriyah-deck-5','diriyah-deck-6'];

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi = o => `<span data-l="en">${esc(o.en)}</span><span data-l="ar">${esc(o.ar)}</span>`;
const arNum = n => n.toLocaleString('ar-SA');

// ---------- render ----------
// each stage gets a drawn symbol that acts out its meaning
const SYM = [
  // find: a radar sweeps and pings a lead
  `<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="15" class="dim"/><circle cx="32" cy="32" r="6" class="dim"/>
   <g class="sweep"><path d="M32 32 L32 8"/><path d="M32 32 L32 8 A24 24 0 0 1 49 15 Z" class="wedge"/></g>
   <circle cx="45" cy="21" r="2.6" class="ping acc"/><circle cx="45" cy="21" r="2.6" class="ring acc"/>`,
  // close: a contract gets signed
  `<rect x="14" y="7" width="36" height="50" rx="3"/><path d="M21 17h22M21 24h22M21 31h14" class="dim"/>
   <path d="M19 50h26" class="dim"/><path class="sig acc" pathLength="1" d="M19 46c3-9 6-9 6-3s-2 6 1 2 4-9 6-4 1 6 4 2 3-5 5-2 2 3 5 0"/>`,
  // insight: an eye looks around, then blinks
  `<g class="lid"><path d="M5 32Q32 6 59 32Q32 58 5 32Z"/>
   <clipPath id="eyeclip"><path d="M5 32Q32 6 59 32Q32 58 5 32Z"/></clipPath>
   <g clip-path="url(#eyeclip)"><g class="pupil"><circle cx="32" cy="32" r="9"/><circle cx="32" cy="32" r="3.4" class="fill acc"/></g></g></g>
   <path d="M32 10V4M20 13l-3-5M44 13l3-5" class="dim"/>`,
  // pitch: the deck lands, the line rises, coins stack
  `<rect x="5" y="9" width="40" height="28" rx="2"/><path d="M25 37v8M18 49l7-4 7 4" class="dim"/>
   <path class="rise acc" pathLength="1" d="M11 31l8-7 7 4 13-12"/>
   <g class="coin c1"><ellipse cx="53" cy="53" rx="7" ry="2.6"/></g>
   <g class="coin c2"><ellipse cx="53" cy="48" rx="7" ry="2.6"/></g>
   <g class="coin c3"><ellipse cx="53" cy="43" rx="7" ry="2.6" class="acc"/></g>`,
  // board: four frames sketch themselves in
  `<rect x="6" y="10" width="24" height="18" rx="1.5"/><rect x="34" y="10" width="24" height="18" rx="1.5"/>
   <rect x="6" y="36" width="24" height="18" rx="1.5"/><rect x="34" y="36" width="24" height="18" rx="1.5"/>
   <path class="sk s1" pathLength="1" d="M9 25l6-8 4 5 3-3 5 6"/>
   <path class="sk s2" pathLength="1" d="M46 14a4 4 0 1 1 0 .1M42 26v-4q4-4 8 0v4"/>
   <path class="sk s3" pathLength="1" d="M10 48h16M14 48v-6h8v6M18 42v-3"/>
   <path class="sk s4 acc" pathLength="1" d="M38 45h14m-4-4 4 4-4 4"/>`,
  // cast & scout: a route draws across the map, a pin drops
  `<path d="M6 18l15-6 22 6 15-6v36l-15 6-22-6-15 6Z"/><path d="M21 12v36M43 18v36" class="dim"/>
   <path class="route" pathLength="1" d="M11 44q8-2 12-10t16-8"/>
   <g class="pin acc"><path d="M42 31c-5-6-9-9-9-14a9 9 0 0 1 18 0c0 5-4 8-9 14Z"/><circle cx="42" cy="17" r="3"/></g>`,
  // direct: the clapper claps
  `<rect x="9" y="28" width="46" height="26" rx="2"/><path d="M9 36h46" class="dim"/><path d="M16 44h14M16 49h9" class="dim"/>
   <g class="arm"><path d="M9 28V19h46v9Z"/><path d="M17 19l-6 9M27 19l-6 9M37 19l-6 9M47 19l-6 9" class="acc"/></g>`,
  // deliver: it renders, it ships, it's paid
  `<path d="M24 9l16 10-16 10Z"/><rect x="8" y="38" width="48" height="9" rx="4.5"/>
   <rect class="bar fill acc" x="10.5" y="40.5" width="43" height="4" rx="2"/>
   <path class="chk acc" pathLength="1" d="M44 21l5 5 9-10"/>`,
];
// clicking a stage scrolls to where it shows up in the work
const STEP_TO = ['#me','#me','#work','#deck-8oz','#bvs','#bvs-diriyah','#diriyah','#grid'];
$('#steps').innerHTML = STEPS.map(([t,d],i) =>
  `<li class="${i>=2&&i<=6?'core':''}" data-to="${STEP_TO[i]}" tabindex="0" role="link">
    <i><span data-l="en">${i+1}</span><span data-l="ar">${arNum(i+1)}</span></i>
    <svg class="sym sym-${i+1}" viewBox="0 0 64 64" aria-hidden="true">${SYM[i]}</svg>
    <b>${bi(t)}</b><span>${bi(d)}</span></li>`).join('');
{
  const list = $('#steps'), items = [...list.children];
  let at = -1, timer = 0, hold = false, seen = false;
  const play = i => { items.forEach((li,k) => li.classList.toggle('play', k === i)); at = i; };
  const tick = () => { if(!hold && seen) play((at + 1) % items.length); };
  const start = () => { clearInterval(timer); timer = setInterval(tick, 2600); };
  const narrow = matchMedia('(max-width:900px)');
  // wide screens: a playhead walks through the stages; narrow screens: the card in the middle of the screen plays
  new IntersectionObserver(([en]) => {
    seen = en.isIntersecting && !narrow.matches;
    if(seen){ if(at < 0) play(0); start(); } else clearInterval(timer);
  }, {threshold:.35}).observe(list);
  const mid = new IntersectionObserver(ens => {
    if(!narrow.matches || hold) return;
    ens.forEach(en => { if(en.isIntersecting) play(items.indexOf(en.target)); });
  }, {rootMargin:'-42% 0px -42% 0px'});
  items.forEach(li => mid.observe(li));
  items.forEach((li,i) => {
    li.addEventListener('pointerenter', () => { hold = true; if(at !== i){ li.classList.remove('play'); void li.offsetWidth; play(i); } });
    li.addEventListener('pointerleave', () => { hold = false; start(); });
    li.addEventListener('focus', () => { hold = true; play(i); });
    li.addEventListener('blur', () => { hold = false; });
    const go = () => document.querySelector(li.dataset.to)?.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'});
    li.addEventListener('click', go);
    li.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } });
  });
}

$('#grid').innerHTML = PROJECTS.map(p => `
  <button class="card" type="button" data-id="${p.id}">
    <div class="media">
      <img src="media/${p.cover}.jpg" alt="${esc(p.client)}" loading="lazy">
      <video src="media/${p.cover}-loop.mp4" muted loop playsinline preload="none"></video>
      ${p.films.length>1?`<span class="count"><span data-l="en">${p.films.length} films</span><span data-l="ar">${p.films.length===2?'فيلمين':arNum(p.films.length)+' أفلام'}</span></span>`:''}
    </div>
    <div class="meta"><h3>${esc(p.client)}</h3><span class="tag">${bi(p.tag)}</span></div>
    <p>${bi(p.sum)}</p>
  </button>`).join('');


// ---------- modal ----------
const modal = $('#modal'), body = $('#modal-body');
function openProject(id){
  const p = PROJECTS.find(x => x.id === id); if(!p) return;
  modal.classList.remove('photo');
  body.innerHTML = `
    <div class="m-head"><h3>${esc(p.client)}</h3><p>${bi(p.tag)}</p></div>
    <div class="m-films">${p.films.map(([f,r,c]) => `
      <figure class="${r==='v'?'v':''}">
        <video src="media/${f}.mp4" poster="media/${f}.jpg" controls playsinline preload="none"></video>
        <figcaption>${bi(c)}</figcaption>
      </figure>`).join('')}</div>
    <div class="m-text">
      <div><h4>${bi({en:'The work',ar:'الشغل'})}</h4><p>${bi(p.sum)}</p></div>
      <div><h4>${bi({en:'Idea',ar:'الفكرة'})}</h4><p>${bi(p.idea)}</p></div>
      <div><h4>${bi({en:'My role',ar:'دوري'})}</h4><p>${bi(p.role)}</p></div>
    </div>
    ${p.bvs?bvsHTML(p.bvs.intro):''}
    ${p.boards?`<h4 class="sub" style="margin:36px 0 14px">${bi({en:'Storyboard sketches',ar:'رسومات الستوري بورد'})}</h4>
      <div class="boards tall">${p.boards.map(b=>`<button type="button" data-zoom="boards/${b}.jpg"><img src="boards/${b}.jpg" alt="Storyboard sketch" loading="lazy"></button>`).join('')}</div>`:''}`;
  modal.showModal();
  body.scrollTop = 0;
  if(p.bvs) mountBVS(body.querySelector('.bvs'), p.bvs.scenes, p.bvs.dir);
}
function openFilm(f, ratio){
  modal.classList.remove('photo');
  body.innerHTML = `<div class="m-films"><figure class="${ratio==='v'?'v':''}"><video src="media/${esc(f)}.mp4" poster="media/${esc(f)}.jpg" controls autoplay playsinline></video></figure></div>`;
  if(!modal.open) modal.showModal();
}
function openZoom(src){
  modal.classList.remove('photo');
  body.innerHTML = `<div class="zoom"><img src="${esc(src)}" alt="Storyboard page"></div>`;
  if(!modal.open) modal.showModal();
}
document.addEventListener('click', e => {
  const card = e.target.closest('.card'); if(card) return openProject(card.dataset.id);
  const z = e.target.closest('[data-zoom]'); if(z) return openZoom(z.dataset.zoom);
  const fm = e.target.closest('[data-film]'); if(fm) return openFilm(fm.dataset.film, fm.dataset.ratio);
});
$('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if(e.target === modal) modal.close(); });
modal.addEventListener('close', () => { body.querySelectorAll('video').forEach(v => v.pause()); body.innerHTML = ''; });

// ---------- loops play only while on screen ----------
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// hero: loads behind the eye intro, then plays from its very first frame as the intro opens
let heroStarted = false;
function startHero(){
  const v = $('.hero-vid'); if(!v || reduce || heroStarted) return; heroStarted = true;
  try{ v.currentTime = 0; }catch(e){}
  let went = false;
  const go = () => { if(went) return; went = true; v.play().catch(() => {}); };
  if(v.readyState >= 4) go();
  else { v.addEventListener('canplaythrough', go, {once:true}); setTimeout(go, 1200); }
}
const io = new IntersectionObserver(entries => {
  for(const en of entries){
    const v = en.target.tagName === 'VIDEO' ? en.target : en.target.querySelector('video');
    const card = en.target.classList.contains('card') ? en.target : null;
    if(en.isIntersecting && !reduce){
      v.play().then(() => card && card.classList.add('playing')).catch(()=>{});
    } else { v.pause(); }
  }
}, {threshold:.5});
document.querySelectorAll('.card, video.autoloop').forEach(el => io.observe(el));

// ---------- nav + language ----------
const nav = $('.nav');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), {passive:true});
function setLang(l){
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  try{ localStorage.setItem('lang', l); }catch{}
}
let start = new URLSearchParams(location.search).get('lang');
try{ start = start || localStorage.getItem('lang'); }catch{}
setLang(start === 'ar' ? 'ar' : 'en');
$('#lang').addEventListener('click', () => setLang(document.documentElement.lang === 'ar' ? 'en' : 'ar'));

// ---------- clients marquee ----------
{
  // [name, logo file in logos/ (white, traced from the brand's mark) or none]
  const clients = [['8OZ Coffee','8oz'],['Thamania','thamania'],['Diriyah Tea','diriyah'],['Ibham Real Estate','ibham'],['Rakza','rakza'],
                   ['MyCorner','mycorner'],['Ball Press','ballpress'],['TNT'],['Strike','strike']];
  const row = clients.map(([n,l]) => `<span class="cl${l?'':' nologo'}">${l?`<img src="logos/${l}.svg" alt="" class="lg-${l}">`:''}<b>${n}</b></span><i></i>`).join('');
  $('#track').innerHTML = row + row + row + row;
}

// ---------- the eye (Tarig's logo, drawn live so it can look around) ----------
let eyeUid = 0;
function eyeSVG(){
  const id = 'eyeclip' + (++eyeUid);
  return `<svg class="eye" viewBox="0 0 2000 1320" aria-hidden="true" focusable="false">
    <defs><clipPath id="${id}"><path d="${EYE.clip}"/></clipPath></defs>
    <g fill="none" stroke="currentColor" stroke-linecap="round">
      <g clip-path="url(#${id})"><g class="look"><g class="blink">
        <ellipse class="ln" pathLength="1" cx="1145" cy="590" rx="275" ry="262" stroke-width="17"/>
        <g class="pupil"><circle class="ln" pathLength="1" cx="1130" cy="630" r="94" stroke-width="17"/></g>
      </g></g></g>
      <path class="ln" pathLength="1" d="${EYE.brow}" stroke-width="35"/>
      ${EYE.lashes.map((d,i) => `<path class="ln lash" style="--i:${i}" pathLength="1" d="${d}" stroke-width="22"/>`).join('')}
      <path class="ln" pathLength="1" d="${EYE.low}" stroke-width="44"/>
      <path class="ln" pathLength="1" d="${EYE.lid}" stroke-width="60"/>
    </g>
    <g fill="currentColor">${EYE.dots.map(([x,y],i) => `<circle class="dot" style="--i:${i}" cx="${x}" cy="${y}" r="46"/>`).join('')}</g>
  </svg>`;
}
const eyes = [...document.querySelectorAll('[data-eye]')].map(host => {
  host.insertAdjacentHTML('beforeend', eyeSVG());
  const svg = host.querySelector('svg');
  return { host, svg, look: svg.querySelector('.look'), pupil: svg.querySelector('.pupil'),
           x:0, y:0, px:0, py:0, s:1 };
});
function blink(e){
  e.svg.classList.remove('blinking'); void e.svg.getBoundingClientRect();
  e.svg.classList.add('blinking');
}
eyes.forEach(e => e.svg.addEventListener('animationend', ev => { if(ev.animationName === 'blink') e.svg.classList.remove('blinking'); }));
// random blinks, so the logo feels alive
(function schedule(){
  setTimeout(() => { if(!reduce) eyes.forEach(e => { if(e.host.dataset.eye !== 'intro') blink(e); }); schedule(); }, 3500 + Math.random()*4000);
})();
$('.big-eye').addEventListener('click', () => eyes.forEach(blink));

// ---------- pointer tracking ----------
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const mouse = { x: innerWidth/2, y: innerHeight/3, seen:false };
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.seen = true; }, {passive:true});
addEventListener('touchstart', e => { const t=e.touches[0]; mouse.x=t.clientX; mouse.y=t.clientY; mouse.seen=true; }, {passive:true});

// custom cursor
const cursor = $('.cursor'), ring = $('.cur-ring'), dot = $('.cur-dot'), label = $('.cur-label');
const cur = { x: mouse.x, y: mouse.y };
if(fine){
  document.documentElement.classList.add('has-cursor');
  document.addEventListener('pointerover', e => {
    const card = e.target.closest('.card, [data-zoom], [data-still], .feature-film video, .bvs-frame, .dk.front, [data-film], .steps li');
    const link = e.target.closest('a, button, .lang');
    cursor.classList.toggle('on-card', !!card);
    cursor.classList.toggle('on-link', !card && !!link);
    const ar = document.documentElement.lang === 'ar';
    label.textContent = card ? card.matches('.steps li') ? (ar?'شوفها':'See it') : card.matches('.bvs-frame') ? (ar?'حرّك':'Move') : (card.matches('[data-zoom], [data-still], .dk') ? (ar?'كبّر':'View') : (ar?'شاهد':'Watch')) : '';
  });
  document.addEventListener('pointerdown', () => cursor.classList.add('down'));
  document.addEventListener('pointerup', () => cursor.classList.remove('down'));
  document.addEventListener('mouseleave', () => cursor.classList.add('gone'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('gone'));
}

// card tilt
if(fine && !reduce){
  document.querySelectorAll('.card .media').forEach(m => {
    m.addEventListener('pointermove', e => {
      const r = m.getBoundingClientRect();
      const dx = (e.clientX - r.left)/r.width - .5, dy = (e.clientY - r.top)/r.height - .5;
      m.style.transform = `perspective(900px) rotateY(${dx*7}deg) rotateX(${-dy*7}deg)`;
      m.style.setProperty('--gx', `${(dx+.5)*100}%`); m.style.setProperty('--gy', `${(dy+.5)*100}%`);
    });
    m.addEventListener('pointerleave', () => { m.style.transform = ''; });
  });
}

// one animation loop: eyes, cursor, hero parallax
const heroVid = $('.hero-vid'), heroText = $('#heroText');
const lerp = (a,b,t) => a + (b-a)*t;
function frame(){
  for(const e of eyes){
    const r = e.svg.getBoundingClientRect();
    if(r.bottom < 0 || r.top > innerHeight || !r.width) continue;
    // eye centre in screen space (iris centre is at 1145,600 in the 2000x1320 viewBox)
    const cx = r.left + r.width*0.5725, cy = r.top + r.height*0.455;
    const dx = mouse.x - cx, dy = mouse.y - cy, dist = Math.hypot(dx,dy) || 1;
    const reach = Math.min(1, dist / (r.width*1.2 + 120));
    const tx = mouse.seen ? dx/dist*reach : 0, ty = mouse.seen ? dy/dist*reach : 0;
    e.x = lerp(e.x, tx*120, .12); e.y = lerp(e.y, ty*70, .12);
    e.px = lerp(e.px, tx*55, .15); e.py = lerp(e.py, ty*45, .15);
    // pupil dilates when you get close
    const near = Math.max(0, 1 - dist/(r.width*0.8));
    e.s = lerp(e.s, 1 + near*0.45, .1);
    e.look.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)})`);
    e.pupil.setAttribute('transform', `translate(${e.px.toFixed(1)} ${e.py.toFixed(1)}) translate(1130 630) scale(${e.s.toFixed(3)}) translate(-1130 -630)`);
  }
  if(fine){
    cur.x = lerp(cur.x, mouse.x, .2); cur.y = lerp(cur.y, mouse.y, .2);
    dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
    ring.style.transform = `translate(${cur.x}px,${cur.y}px)`;
  }
  if(fine && !reduce && scrollY < innerHeight){
    const nx = mouse.x/innerWidth - .5, ny = mouse.y/innerHeight - .5;
    heroVid.style.transform = `scale(1.08) translate(${(-nx*18).toFixed(1)}px,${(-ny*12).toFixed(1)}px)`;
    heroText.style.transform = `translate(${(nx*10).toFixed(1)}px,${(ny*6).toFixed(1)}px)`;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------- intro: the eye draws itself, then opens onto the site ----------
{
  const intro = $('#intro');
  // plays on every visit, phone or desktop: ~1.8s of the eye, then the site
  if(reduce || !intro){ intro?.remove(); startHero(); }
  else {
    document.documentElement.classList.add('intro-on');
    const done = () => { startHero(); intro.classList.add('out'); document.documentElement.classList.remove('intro-on'); setTimeout(() => intro.remove(), 900); };
    setTimeout(done, 1850);
    intro.addEventListener('click', done);
  }
}

// ---------- stills: a film roll you scroll through ----------
const STILLS = [
  [1200,1800,'Gold','ذهب'],[1800,1233,'The dome','القبة'],[1200,1800,'The break','الضربة الأولى'],
  [1200,1800,'Shades','نظارة'],[1200,1800,'Petals','ورد'],[1800,1200,'Crossing','عبور'],
  [1350,1800,'Bread','خبز'],[1738,1159,'Full moon','بدر'],[1012,1800,'Red','أحمر'],
  [1200,1800,'Mihrab','المحراب'],[1200,1800,'Lights','أضواء'],[1800,1012,'Sunset','غروب'],
  [1200,1800,'Red scarf','الشال الأحمر'],[1440,1800,'Looking up','من تحت'],[1200,1800,'Bouquet','باقة'],
  [1200,1800,'Bride','عروس'],[1800,1200,'Storm','عاصفة'],[1350,1800,'Crosswalk','ممر المشاة'],
  [1800,1200,'Red flower','وردة حمراء'],
];
const pad = n => String(n).padStart(2,'0');
const stillsSec = $('#stills'), roll = $('#roll'), rollTrack = $('#rollTrack');
rollTrack.innerHTML = STILLS.map(([w,h,en,ar],i) => `
  <button class="frame" type="button" data-still="${i}" style="--r:${(w/h).toFixed(3)}">
    <span class="pic"><img src="stills/${pad(i+1)}-s.jpg" alt="${esc(en)}" loading="lazy" width="${w}" height="${h}"></span>
    <span class="fcap"><b>${pad(i+1)}</b></span>
  </button>`).join('');
const frames = [...rollTrack.querySelectorAll('.frame')];
const pinned = () => fine && innerWidth > 900;
function sizeStills(){
  if(pinned()){
    stillsSec.classList.add('pinned');
    const dist = rollTrack.scrollWidth - innerWidth;
    stillsSec.style.height = (dist + innerHeight * 1.15) + 'px';
  } else {
    stillsSec.classList.remove('pinned');
    stillsSec.style.height = ''; rollTrack.style.transform = '';
  }
}
addEventListener('resize', sizeStills);
addEventListener('load', sizeStills);
sizeStills();
let rollIdx = -1;
function updateStills(){
  const r = stillsSec.getBoundingClientRect();
  if(r.bottom < 0 || r.top > innerHeight) return;
  if(pinned()){
    const dist = rollTrack.scrollWidth - innerWidth;
    const p = Math.min(1, Math.max(0, -r.top / (stillsSec.offsetHeight - innerHeight)));
    rollTrack.style.transform = `translate3d(${(-p*dist).toFixed(1)}px,0,0)`;
    $('#rollBar').style.transform = `scaleX(${p.toFixed(3)})`;
  } else {
    const max = roll.scrollWidth - roll.clientWidth;
    $('#rollBar').style.transform = `scaleX(${max>0 ? (Math.abs(roll.scrollLeft)/max).toFixed(3) : 0})`;
  }
  // which frame is in the middle, and a little parallax inside each frame
  let best = 0, bestD = Infinity;
  frames.forEach((f,i) => {
    const fr = f.getBoundingClientRect(), c = fr.left + fr.width/2, d = c - innerWidth/2;
    if(Math.abs(d) < bestD){ bestD = Math.abs(d); best = i; }
    if(!reduce && fr.right > -200 && fr.left < innerWidth + 200)
      f.querySelector('img').style.transform = `scale(1.12) translateX(${(-d/innerWidth*28).toFixed(1)}px)`;
  });
  if(best !== rollIdx){ rollIdx = best; $('#rollCount').textContent = `${pad(best+1)} / ${STILLS.length}`; }
}
(function loop(){ updateStills(); requestAnimationFrame(loop); })();

// lightbox
let stillAt = 0;
function openStill(i){
  stillAt = (i + STILLS.length) % STILLS.length;
  const [w,h,en,ar] = STILLS[stillAt];
  body.innerHTML = `<div class="lb">
    <img src="stills/${pad(stillAt+1)}.jpg" alt="${esc(en)}" width="${w}" height="${h}">
    <div class="lb-bar">
      <button type="button" class="lb-prev" aria-label="Previous">←</button>
      <span><b>${pad(stillAt+1)}</b></span>
      <button type="button" class="lb-next" aria-label="Next">→</button>
    </div></div>`;
  modal.classList.add('photo');
  if(!modal.open) modal.showModal();
}
document.addEventListener('click', e => {
  const f = e.target.closest('[data-still]'); if(f) return openStill(+f.dataset.still);
  if(e.target.closest('.lb-prev')) return openStill(stillAt - 1);
  if(e.target.closest('.lb-next')) return openStill(stillAt + 1);
});
document.addEventListener('keydown', e => {
  if(!modal.open || !modal.classList.contains('photo')) return;
  if(e.key === 'ArrowRight') openStill(stillAt + 1);
  if(e.key === 'ArrowLeft') openStill(stillAt - 1);
});
modal.addEventListener('close', () => modal.classList.remove('photo'));

// ---------- board -> shot: wipe between the animated storyboard and the real shot ----------
const BVS = [
  {f:'sb4', tc:'0:15', title:{en:'Father and son',ar:'الأب وولده'},
   board:{en:'Father and son by the car, fire in front.',ar:'الأب وولده جنب السيارة، والنار قدامهم.'},
   shot:{en:'Same frame, same fire, same cup.',ar:'نفس الكادر، نفس النار، نفس الكوب.'}},
  {f:'sb2', tc:'0:17', title:{en:'The circle',ar:'الدايرة'},
   board:{en:'The drone rises over the circle around the fire.',ar:'الدرون يطلع فوق الدايرة حول النار.'},
   shot:{en:'The real drone take, from the fire up to the full circle (shown 4× faster).',ar:'لقطة الدرون الحقيقية، من النار لين الدايرة كاملة (مسرّعة ٤ مرات).'}},
  {f:'sb1', tc:'0:11', title:{en:'The coffee goes around',ar:'القهوة تدور'},
   board:{en:'Cups passed down the line, hand to hand.',ar:'الأكواب تنتقل من يد ليد على طول الصف.'},
   shot:{en:'Shot close on the hands, by the fire.',ar:'صوّرناها قريب على الأيادي، جنب النار.'}},
  {f:'sb3', tc:'0:08', title:{en:'The card slap',ar:'ضربة الورق'},
   board:{en:'A card slammed down mid-game.',ar:'ورقة تنضرب على الأرض وسط اللعب.'},
   shot:{en:'On set it became the laugh after it. The reaction played better.',ar:'في التصوير صارت الضحكة اللي بعدها. ردة الفعل كانت أقوى.'}},
];
const BVS_DIRIYAH = [
  {f:'d02', tc:'0:05', title:{en:'The tailor',ar:'الخيّاط'},
   board:{en:'A tailor with a cup of Diriyah tea. Push in.',ar:'الخيّاط وكوب شاي الدرعية. بوش إن.'},
   shot:{en:'Shot in a real tailor shop, between the racks.',ar:'صوّرناها في محل خياطة حقيقي، بين الرفوف.'}},
  {f:'d01', tc:'0:00', title:{en:'Eyes off the phone',ar:'يرفع راسه من الجوال'},
   board:{en:'He looks up from his phone and talks to camera. Tilt up.',ar:'يرفع راسه من الجوال ويكلّم الكاميرا. تيلت لفوق.'},
   shot:{en:'Same table, same tilt, same first line.',ar:'نفس الطاولة، نفس التيلت، نفس أول جملة.'}},
  {f:'d08', tc:'0:16', title:{en:'Cup to camera',ar:'الكوب للكاميرا'},
   board:{en:'He raises the cup to the camera.',ar:'يرفع الكوب للكاميرا.'},
   shot:{en:'Through a car window, the drive-thru moment (shown at half speed).',ar:'من شباك السيارة، لحظة الدرايف ثرو (بنص السرعة).'}},
  {f:'d04', tc:'0:08', title:{en:'At the counter',ar:'عند الكاشير'},
   board:{en:'A customer at the cashier smiles and drinks.',ar:'الزبون عند الكاشير.. يبتسم ويشرب.'},
   shot:{en:'Same smile, same sip, same counter.',ar:'نفس الابتسامة، نفس الرشفة، نفس الكاونتر.'}},
  {f:'d12', tc:'0:23', title:{en:'The dallah pour',ar:'صبّ القهوة بالدلّة'},
   board:{en:'Coffee poured from the dallah, cup held out.',ar:'صبّ القهوة بالدلّة والفنجال ممدود.'},
   shot:{en:'Same pour, same angle, same cup.',ar:'نفس الصبّة، نفس الزاوية، نفس الفنجال.'}},
  {f:'d14', tc:'0:28', title:{en:'The end card',ar:'الخاتمة'},
   board:{en:'Rack focus, then “عزنا بطبعنا” and the logos.',ar:'تغبيش، ثم "عزنا بطبعنا" والشعارات.'},
   shot:{en:'Exactly as drawn.',ar:'زي ما انرسمت بالضبط.'}},
];
function bvsHTML(intro){
  return `<div class="bvs">
    <div class="bvs-head">
      <h4 class="sub">${bi({en:'Board → Shot',ar:'من البورد للتصوير'})}</h4>
      <p class="bvs-intro">${bi(intro)}</p>
    </div>
    <div class="bvs-stage">
      <div class="bvs-frame" style="--x:50%">
        <video class="bvs-shot" muted loop playsinline preload="none"></video>
        <div class="bvs-boardwrap"><video class="bvs-board" muted loop playsinline preload="none"></video></div>
        <div class="bvs-handle" aria-hidden="true"><span></span></div>
        <span class="bvs-tag l">${bi({en:'Storyboard',ar:'الستوري بورد'})}</span>
        <span class="bvs-tag r"></span>
      </div>
      <div class="bvs-list" role="tablist"></div>
    </div>
  </div>`;
}
// wipe between the storyboard and the real shot; stops itself when its block leaves the page
function mountBVS(root, scenes, dir){
  const frameEl = root.querySelector('.bvs-frame'), vShot = root.querySelector('.bvs-shot'),
        vBoard = root.querySelector('.bvs-board'), list = root.querySelector('.bvs-list'), tc = root.querySelector('.bvs-tag.r');
  list.innerHTML = scenes.map((s,i) => `
    <button class="bvs-item" type="button" role="tab" data-bvs="${i}">
      <img src="${dir}/${s.f}-board.jpg" alt="" loading="lazy">
      <span class="bvs-txt">
        <b><i>${pad(i+1)}</i> ${bi(s.title)}</b>
        <span class="bvs-note"><em>${bi({en:'Board',ar:'البورد'})}</em> ${bi(s.board)}</span>
        <span class="bvs-note"><em>${bi({en:'Shot',ar:'التصوير'})}</em> ${bi(s.shot)}</span>
      </span>
    </button>`).join('');
  let cur = -1, userAt = 0, visible = false, t0 = performance.now(), sceneStart = 0;
  function show(i){
    if(i === cur) return; cur = i; sceneStart = performance.now();
    list.querySelectorAll('.bvs-item').forEach((b,k) => { b.classList.toggle('on', k===i); b.setAttribute('aria-selected', k===i); });
    const f = `${dir}/${scenes[i].f}`;
    vShot.poster = `${f}-shot.jpg`; vBoard.poster = `${f}-board.jpg`;
    vShot.src = `${f}-shot.mp4`; vBoard.src = `${f}-board.mp4`;
    tc.innerHTML = `${bi({en:'Film',ar:'الفيلم'})} ${scenes[i].tc}`;
    if(visible && !reduce){ vShot.play().catch(()=>{}); vBoard.play().catch(()=>{}); }
  }
  list.addEventListener('click', e => { const b = e.target.closest('[data-bvs]'); if(b){ userAt = performance.now(); show(+b.dataset.bvs); } });
  const setX = clientX => {
    const r = frameEl.getBoundingClientRect();
    frameEl.style.setProperty('--x', Math.min(100, Math.max(0, (clientX - r.left)/r.width*100)).toFixed(2) + '%');
    userAt = performance.now();
  };
  frameEl.addEventListener('pointermove', e => setX(e.clientX));
  frameEl.addEventListener('pointerdown', e => { setX(e.clientX); frameEl.setPointerCapture(e.pointerId); });
  frameEl.addEventListener('touchmove', e => { setX(e.touches[0].clientX); e.preventDefault(); }, {passive:false});
  const obs = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    [vShot, vBoard].forEach(v => visible && !reduce ? v.play().catch(()=>{}) : v.pause());
  }, {threshold:.3});
  obs.observe(frameEl);
  show(0);
  (function idle(now){
    if(!frameEl.isConnected){ obs.disconnect(); return; }
    if(visible && now - userAt > 2500 && !reduce){
      const x = 50 + Math.sin((now - t0)/1100) * 38;
      frameEl.style.setProperty('--x', x.toFixed(2) + '%');
      if(now - sceneStart > 7000 && now - userAt > 7000) show((cur + 1) % scenes.length);
    }
    requestAnimationFrame(idle);
  })(performance.now());
}
mountBVS($('#bvs'), BVS, 'media/bvs');
$('#bvs-diriyah').innerHTML = bvsHTML({en:'The ad was drawn frame by frame before the shoot. Move across the frame to wipe between the board and the final ad.',ar:'الإعلان انرسم لقطة لقطة قبل التصوير. حرّك على الصورة عشان تقارن بين البورد والإعلان النهائي.'});
mountBVS($('#bvs-diriyah .bvs'), BVS_DIRIYAH, 'media/bvs-diriyah');

// ---------- 8OZ: two gathering circles that stack into the 8 ----------
{
  const svg = $('.eight');
  if(svg){
    const ring = (cy, d) => {
      const dots = Array.from({length:9}, (_,k) => {
        const a = k/9*Math.PI*2 - Math.PI/2;
        return `<circle class="p" cx="${(60+Math.cos(a)*44).toFixed(1)}" cy="${(cy+Math.sin(a)*44).toFixed(1)}" r="4.2" style="transition-delay:${(d+.6+k*.06).toFixed(2)}s"/>`;
      }).join('');
      return `<circle class="r" cx="60" cy="${cy}" r="44" pathLength="1" style="transition-delay:${d}s"/>
              <circle class="f" cx="60" cy="${cy}" r="5" style="transition-delay:${d+.4}s"/>${dots}`;
    };
    svg.innerHTML = ring(52, 0) + ring(148, .5);
    // draw, hold ~4s, clear, draw again, for as long as it is on screen
    let timer = 0, on = false;
    const cycle = () => {
      svg.classList.add('in');
      timer = setTimeout(() => { svg.classList.remove('in'); timer = setTimeout(cycle, 1300); }, 6000);
    };
    new IntersectionObserver(([en]) => {
      if(en.isIntersecting && !on){ on = true; if(reduce) svg.classList.add('in'); else cycle(); }
      else if(!en.isIntersecting && on){ on = false; clearTimeout(timer); svg.classList.remove('in'); }
    }, {threshold:.6}).observe(svg);
  }
}

// ---------- storyboard decks: a 3D stack of pages that deals itself, or all pages at once ----------
function mountDeck(root, pages, alt){
  const N = pages.length;
  root.innerHTML = `
    <div class="deck-head">
      <h3 class="sub">${bi({en:'From the storyboard deck',ar:'من عرض الستوري بورد'})}</h3>
      <div class="deck-toggle" role="group" aria-label="View">
        <button type="button" data-mode="stack" class="on" aria-pressed="true">${bi({en:'Preview',ar:'عرض'})}</button>
        <button type="button" data-mode="all" aria-pressed="false">${bi({en:'All',ar:'الكل'})}</button>
        <i aria-hidden="true"></i>
      </div>
    </div>
    <div class="deck-stage">
      <div class="deck-stack">${pages.map((p,i) => `<button type="button" class="dk" data-i="${i}" aria-label="${alt} ${i+1}"><img src="boards/${p}.jpg" alt="" loading="lazy" draggable="false"></button>`).join('')}</div>
      <div class="deck-ctrl">
        <button type="button" class="dk-prev" aria-label="Previous">‹</button>
        <div class="dk-dots">${pages.map((_,i) => `<button type="button" data-go="${i}" aria-label="${i+1}"></button>`).join('')}</div>
        <span class="dk-count"></span>
        <button type="button" class="dk-next" aria-label="Next">›</button>
      </div>
    </div>
    <div class="boards deck-all" hidden>${pages.map(p => `<button type="button" data-zoom="boards/${p}.jpg"><img src="boards/${p}.jpg" alt="${alt}" loading="lazy"></button>`).join('')}</div>`;
  const stage = root.querySelector('.deck-stage'), all = root.querySelector('.deck-all'), stack = root.querySelector('.deck-stack');
  const cards = [...root.querySelectorAll('.dk')], dots = [...root.querySelectorAll('[data-go]')];
  let front = 0, busy = false, userAt = 0, visible = false, last = performance.now();
  const layout = () => {
    cards.forEach((c,i) => { const k = (i - front + N) % N; c.style.setProperty('--k', k); c.classList.toggle('front', k === 0); c.classList.toggle('far', k > 3); c.style.zIndex = N - k; });
    dots.forEach((d,i) => d.classList.toggle('on', i === front));
    root.querySelector('.dk-count').textContent = `${pad(front+1)} / ${pad(N)}`;
  };
  // the front card is thrown off to the side, then slides back in at the bottom of the pile
  const next = () => {
    if(busy) return; busy = true;
    const c = cards[front]; c.classList.add('out');
    setTimeout(() => { c.classList.add('back'); c.classList.remove('out'); front = (front + 1) % N; layout();
      requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.remove('back'); busy = false; })); }, 520);
  };
  const prev = () => {
    if(busy) return; busy = true;
    front = (front - 1 + N) % N; const c = cards[front];
    c.classList.add('back'); layout(); c.classList.add('in');
    setTimeout(() => { c.classList.remove('in','back'); busy = false; }, 560);
  };
  const touch = () => { userAt = performance.now(); };
  root.querySelector('.dk-next').addEventListener('click', () => { touch(); next(); });
  root.querySelector('.dk-prev').addEventListener('click', () => { touch(); prev(); });
  dots.forEach(d => d.addEventListener('click', () => { touch(); front = +d.dataset.go; layout(); }));
  cards.forEach(c => c.addEventListener('click', () => { if(c.classList.contains('front') && !moved) openZoom(c.querySelector('img').src); }));
  // swipe / drag the top card
  let x0 = null, moved = false;
  stack.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; });
  stack.addEventListener('pointerup', e => {
    if(x0 === null) return; const dx = e.clientX - x0; x0 = null;
    if(Math.abs(dx) > 40){ moved = true; touch(); (dx > 0) === (document.documentElement.dir !== 'rtl') ? next() : prev(); }
  });
  stack.addEventListener('mouseenter', touch);
  // Preview / All switch
  root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
    const allMode = b.dataset.mode === 'all';
    root.querySelectorAll('[data-mode]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    root.querySelector('.deck-toggle').classList.toggle('is-all', allMode);
    stage.hidden = allMode; all.hidden = !allMode;
  }));
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, {threshold:.4}).observe(stack);
  setInterval(() => {
    const now = performance.now();
    if(visible && !stage.hidden && !reduce && !modal.open && now - userAt > 6000 && now - last > 3200){ last = now; next(); }
  }, 400);
  layout();
}
mountDeck($('#deck-8oz'), BOARDS_8OZ, '8OZ storyboard page');
mountDeck($('#deck-diriyah'), BOARDS_DIRIYAH, 'Diriyah Tea storyboard page');


// phone nav bar: a copy of the header links, shown once the hero is behind you, hidden near the contact icons
{
  const bar = document.createElement('nav'); bar.className = 'mbar'; bar.setAttribute('aria-label','Sections');
  bar.innerHTML = document.querySelector('.nav nav').innerHTML; document.body.appendChild(bar);
  const contact = document.getElementById('contact');
  const upd = () => {
    const past = scrollY > innerHeight * .6;
    const nearEnd = contact && contact.getBoundingClientRect().top < innerHeight * .5;
    bar.classList.toggle('on', past && !nearEnd);
  };
  addEventListener('scroll', upd, {passive:true}); upd();
}

// deep link: taregox.github.io/#p-ballpress opens that project (used by the PDF portfolio)
{ const m = location.hash.match(/^#p-([\w-]+)/);
  if(m) setTimeout(() => openProject(m[1]), document.getElementById('intro') ? 1900 : 0); }
