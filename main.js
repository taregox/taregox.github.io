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
    id:'diriyah', cover:'diriyah-nd', client:'Diriyah Tea',
    tag:{en:'National Day · Opening',ar:'اليوم الوطني · الافتتاح'},
    sum:{en:'A National Day film shot on a majlis set, plus launch films for the tea house.',ar:'فيلم اليوم الوطني في مجلس بنيناه، وأفلام افتتاح لبيت الشاي.'},
    idea:{en:'Build a majlis set inside the tea house and let guests talk about what the day means to them, in their own words.',ar:'نبني مجلس داخل بيت الشاي ونخلي الضيوف يتكلمون عن معنى اليوم بكلامهم.'},
    role:{en:'Concept, hand-drawn storyboard, set, casting, direction, shoot, edit.',ar:'الفكرة، ستوري بورد بخط اليد، الديكور، الكاستنج، الإخراج، التصوير، المونتاج.'},
    films:[['diriyah-nd','l',{en:'National Day film',ar:'فيلم اليوم الوطني'}],['diriyah-ad','s',{en:'Square ad',ar:'إعلان مربع'}],['diriyah-opening','v',{en:'Opening film',ar:'فيلم الافتتاح'}]],
    boards:['diriyah-1','diriyah-2','diriyah-3','diriyah-4'],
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
    id:'ballpress', cover:'ballpress-founder', client:'Ball Press',
    tag:{en:'Product ad series',ar:'سلسلة إعلانات منتج'},
    sum:{en:'A founder-led ad series for a padel-ball pressuriser.',ar:'سلسلة إعلانات بصوت المؤسس لجهاز يحافظ على كور البادل.'},
    idea:{en:'Two years of playing, the problem, six months of research, the product, ten court contracts. The founder tells it straight to camera, then a kinetic cut sells the product.',ar:'سنتين لعب، المشكلة، ست شهور بحث، المنتج، عشر عقود مع ملاعب. المؤسس يحكيها للكاميرا مباشرة، وبعدها نسخة كاينتك تبيع المنتج.'},
    role:{en:'Concept, script, direction, shoot, on-screen copy.',ar:'الفكرة، النص، الإخراج، التصوير، نصوص الشاشة.'},
    films:[['ballpress-founder','l',{en:'Founder story',ar:'قصة المؤسس'}],['ballpress-kinetic','l',{en:'Kinetic cut',ar:'نسخة كاينتك'}]],
  },
  {
    id:'strike', cover:'strike-2', client:'Strike',
    tag:{en:'Padel brand films',ar:'أفلام براند بادل'},
    sum:{en:'Tactile, close-up padel films: rackets, shoes, the ball, the court.',ar:'أفلام بادل قريبة وملموسة: المضرب، الحذاء، الكورة، الملعب.'},
    idea:{en:'Make the sport feel physical: macro details and low angles instead of wide match coverage.',ar:'نخلي الرياضة تنحس: تفاصيل قريبة وزوايا منخفضة بدل لقطات المباراة الواسعة.'},
    role:{en:'Concept, direction, shoot.',ar:'الفكرة، الإخراج، التصوير.'},
    films:[['strike-2','l',{en:'4:3 film',ar:'فيلم 4:3'}],['strike-1','v',{en:'Vertical film',ar:'فيلم عمودي'}]],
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

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi = o => `<span data-l="en">${esc(o.en)}</span><span data-l="ar">${esc(o.ar)}</span>`;
const arNum = n => n.toLocaleString('ar-SA');

// ---------- render ----------
$('#steps').innerHTML = STEPS.map(([t,d],i) =>
  `<li class="${i>=2&&i<=6?'core':''}"><i><span data-l="en">${i+1}</span><span data-l="ar">${arNum(i+1)}</span></i><b>${bi(t)}</b><span>${bi(d)}</span></li>`).join('');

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

$('#boards-8oz').innerHTML = BOARDS_8OZ.map(b =>
  `<button type="button" data-zoom="boards/${b}.jpg"><img src="boards/${b}.jpg" alt="8OZ storyboard page" loading="lazy"></button>`).join('');

// ---------- modal ----------
const modal = $('#modal'), body = $('#modal-body');
function openProject(id){
  const p = PROJECTS.find(x => x.id === id); if(!p) return;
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
    ${p.boards?`<h4 class="sub" style="margin:36px 0 14px">${bi({en:'Storyboard sketches',ar:'رسومات الستوري بورد'})}</h4>
      <div class="boards tall">${p.boards.map(b=>`<button type="button" data-zoom="boards/${b}.jpg"><img src="boards/${b}.jpg" alt="Storyboard sketch" loading="lazy"></button>`).join('')}</div>`:''}`;
  modal.showModal();
  body.scrollTop = 0;
}
function openZoom(src){
  body.innerHTML = `<div class="zoom"><img src="${esc(src)}" alt="Storyboard page"></div>`;
  if(!modal.open) modal.showModal();
}
document.addEventListener('click', e => {
  const card = e.target.closest('.card'); if(card) return openProject(card.dataset.id);
  const z = e.target.closest('[data-zoom]'); if(z) return openZoom(z.dataset.zoom);
});
$('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if(e.target === modal) modal.close(); });
modal.addEventListener('close', () => { body.querySelectorAll('video').forEach(v => v.pause()); body.innerHTML = ''; });

// ---------- loops play only while on screen ----------
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){ const h=$('.hero-vid'); h.removeAttribute('autoplay'); h.pause(); }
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
  const names = ['8OZ Coffee','Diriyah Tea','MyCorner','Ball Press','TNT','Strike'];
  const row = names.map(n => `<span>${n}</span><i></i>`).join('');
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
    const card = e.target.closest('.card, [data-zoom], .feature-film video');
    const link = e.target.closest('a, button, .lang');
    cursor.classList.toggle('on-card', !!card);
    cursor.classList.toggle('on-link', !card && !!link);
    const ar = document.documentElement.lang === 'ar';
    label.textContent = card ? (card.matches('[data-zoom]') ? (ar?'كبّر':'View') : (ar?'شاهد':'Watch')) : '';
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
  let seen = false; try{ seen = sessionStorage.getItem('introSeen') === '1'; }catch{}
  if(reduce || seen){ intro.remove(); }
  else {
    try{ sessionStorage.setItem('introSeen','1'); }catch{}
    document.documentElement.classList.add('intro-on');
    const done = () => { intro.classList.add('out'); document.documentElement.classList.remove('intro-on'); setTimeout(() => intro.remove(), 900); };
    setTimeout(done, 2100);
    intro.addEventListener('click', done);
  }
}
