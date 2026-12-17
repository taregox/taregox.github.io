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
    id:'diriyah', cover:'diriyah-ad', client:'Diriyah Tea',
    tag:{en:'National Day · Opening',ar:'اليوم الوطني · الافتتاح'},
    sum:{en:'A National Day film shot on a majlis set, plus launch films for the tea house.',ar:'فيلم اليوم الوطني في مجلس بنيناه، وأفلام افتتاح لبيت الشاي.'},
    idea:{en:'Build a majlis set inside the tea house and let guests talk about what the day means to them, in their own words.',ar:'نبني مجلس داخل بيت الشاي ونخلي الضيوف يتكلمون عن معنى اليوم بكلامهم.'},
    role:{en:'Concept, hand-drawn storyboard, set, casting, direction, shoot, edit.',ar:'الفكرة، ستوري بورد بخط اليد، الديكور، الكاستنج، الإخراج، التصوير، المونتاج.'},
    films:[['diriyah-ad','s',{en:'National Day ad',ar:'إعلان اليوم الوطني'}],['diriyah-nd','l',{en:'National Day film',ar:'فيلم اليوم الوطني'}],['diriyah-opening','v',{en:'Opening film',ar:'فيلم الافتتاح'}]],
    bvs:{dir:'media/bvs-diriyah', intro:{en:'The National Day ad was drawn frame by frame before the shoot. Move across the frame to wipe between the board and the final ad.',ar:'إعلان اليوم الوطني انرسم لقطة لقطة قبل التصوير. حرّك على الصورة عشان تقارن بين البورد والإعلان النهائي.'}},
  },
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
function openZoom(src){
  modal.classList.remove('photo');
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
    const card = e.target.closest('.card, [data-zoom], [data-still], .feature-film video, .bvs-frame');
    const link = e.target.closest('a, button, .lang');
    cursor.classList.toggle('on-card', !!card);
    cursor.classList.toggle('on-link', !card && !!link);
    const ar = document.documentElement.lang === 'ar';
    label.textContent = card ? card.matches('.bvs-frame') ? (ar?'حرّك':'Move') : (card.matches('[data-zoom], [data-still]') ? (ar?'كبّر':'View') : (ar?'شاهد':'Watch')) : '';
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

// ---------- stills: a film roll you scroll through ----------
const STILLS = [
  [1200,1800,'Gold','ذهب'],[1800,1233,'The dome','القبة'],[1200,1800,'The break','الضربة الأولى'],
  [1200,1800,'Shades','نظارة'],[1200,1800,'Petals','ورد'],[1800,1200,'Crossing','عبور'],
  [1350,1800,'Bread','خبز'],[1738,1159,'Full moon','بدر'],[1012,1800,'Red','أحمر'],
  [1200,1800,'Mihrab','المحراب'],[1200,1800,'Lights','أضواء'],[1800,1012,'Sunset','غروب'],
  [1200,1800,'Red scarf','الشال الأحمر'],[1440,1800,'Looking up','من تحت'],[1200,1800,'Bouquet','باقة'],
  [1200,1800,'Bride','عروس'],[1800,1200,'Storm','عاصفة'],[1350,1800,'Crosswalk','ممر المشاة'],
];
const pad = n => String(n).padStart(2,'0');
const stillsSec = $('#stills'), roll = $('#roll'), rollTrack = $('#rollTrack');
rollTrack.innerHTML = STILLS.map(([w,h,en,ar],i) => `
  <button class="frame" type="button" data-still="${i}" style="--r:${(w/h).toFixed(3)}">
    <span class="pic"><img src="stills/${pad(i+1)}-s.jpg" alt="${esc(en)}" loading="lazy" width="${w}" height="${h}"></span>
    <span class="fcap"><b>${pad(i+1)}</b>${bi({en,ar})}</span>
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
      <span><b>${pad(stillAt+1)}</b> ${bi({en,ar})}</span>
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
PROJECTS.find(p => p.id === 'diriyah').bvs.scenes = BVS_DIRIYAH;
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
    new IntersectionObserver(([en], o) => { if(en.isIntersecting){ svg.classList.add('in'); o.disconnect(); } }, {threshold:.6}).observe(svg);
  }
}
