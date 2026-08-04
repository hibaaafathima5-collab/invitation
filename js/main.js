/* ================= LOADER ================= */
window.addEventListener('load', () => {
  setTimeout(() => { document.getElementById('loader').classList.add('hide'); }, 1200);
});

/* ================= GATE ================= */
const gate = document.getElementById('gate');
const blessing = document.getElementById('blessing');

// Background Music
const bgMusic = document.getElementById('bgMusic');
document.getElementById('openInviteBtn').addEventListener('click', () => {

  // Play Background Music
  bgMusic.currentTime = 0;
  bgMusic.play().catch(error => {
    console.log("Audio playback failed:", error);
  });

  gate.classList.add('opened');
  spawnPetalBurst(18);

  // Skip blessing screen — hide it immediately and go straight to main content
  blessing.classList.add('hide');
  document.body.style.overflow = 'auto';

  setTimeout(() => {
    gate.style.display = 'none';
    startPageAnimations();
  }, 1300);
});

/* ================= LAMP / BLESSING ================= */
const lampWrap = document.getElementById('lampWrap');
const blessingHint = document.getElementById('blessingHint');
const blessingDate = document.getElementById('blessingDate');
const blessingEnterBtn = document.getElementById('blessingEnterBtn');
let lit = false;
function lightLamp(){
  if (lit) return;
  lit = true;
  lampWrap.classList.add('lit');
  blessingHint.style.opacity = '0';
  setTimeout(() => {
    blessingDate.classList.add('show');
    blessingEnterBtn.classList.add('show');
    spawnPetalBurst(14);
  }, 500);
}
lampWrap.addEventListener('click', lightLamp);
lampWrap.addEventListener('keypress', (e) => { if (e.key === 'Enter' || e.key === ' ') lightLamp(); });
blessingEnterBtn.addEventListener('click', () => {
  blessing.classList.add('hide');
  document.body.style.overflow = 'auto';
  startPageAnimations();
});
document.body.style.overflow = 'hidden';

/* ================= PETALS ================= */
function spawnPetalBurst(count){ for (let i = 0; i < count; i++){ setTimeout(() => spawnPetal(), i * 90); } }
function spawnPetal(){
  const p = document.createElement('div');
  p.className = 'petal';
  const size = 8 + Math.random() * 10;
  const startX = Math.random() * window.innerWidth;
  const isJasmine = Math.random() > 0.4;
  p.style.left = startX + 'px';
  p.innerHTML = isJasmine
    ? '<svg width="'+size+'" height="'+size+'" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3" fill="#fff"/><circle cx="5" cy="7" r="3" fill="#fdfdf6"/><circle cx="15" cy="7" r="3" fill="#fdfdf6"/><circle cx="5" cy="13" r="3" fill="#fdfdf6"/><circle cx="15" cy="13" r="3" fill="#fdfdf6"/></svg>'
    : '<svg width="'+size+'" height="'+size+'" viewBox="0 0 20 20"><path d="M10 0C10 6 4 8 4 14C4 18 7 20 10 20C13 20 16 18 16 14C16 8 10 6 10 0Z" fill="#C89B3C" opacity="0.75"/></svg>';
  document.body.appendChild(p);
  const duration = 5 + Math.random() * 4;
  const drift = (Math.random() - 0.5) * 160;
  const rotate = Math.random() * 360;
  const anim = p.animate([
    { transform: 'translate(0,0) rotate(0deg)', opacity: 0.9 },
    { transform: `translate(${drift}px, ${window.innerHeight + 40}px) rotate(${rotate}deg)`, opacity: 0.15 }
  ], { duration: duration * 1000, easing: 'ease-in' });
  anim.onfinish = () => p.remove();
}
setInterval(() => { if (!blessing.classList.contains('hide')) return; if (Math.random() > 0.55) spawnPetal(); }, 2200);

/* ================= HERO DECOR ================= */
document.getElementById('heroDecor').innerHTML = `
<svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;opacity:0.45;">
  <path d="M-10 800 C 30 720, 8 640, 40 590" stroke="#C89B3C" stroke-width="1.4" fill="none" opacity="0.55"/>
  <path d="M410 800 C 370 715, 392 635, 360 585" stroke="#C89B3C" stroke-width="1.4" fill="none" opacity="0.55"/>
  <circle cx="34" cy="580" r="3" fill="#C89B3C" opacity="0.5"/>
  <circle cx="366" cy="575" r="3" fill="#C89B3C" opacity="0.5"/>
</svg>`;

/* ================= LENIS SMOOTH SCROLL + GSAP ================= */
let lenis;
function startPageAnimations(){
  if (window.Lenis && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    lenis.on('scroll', () => ScrollTrigger.update());
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.to('#heroEyebrow', {opacity:1, duration:1, delay:0.2});
  gsap.fromTo('#heroLine', {opacity:0,y:14}, {opacity:1,y:0,duration:1,delay:0.4});
  gsap.fromTo('#heroDate', {opacity:0,y:14}, {opacity:1,y:0,duration:1,delay:0.6});

  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.fromTo(el, {opacity:0, y:26}, {
      opacity:1, y:0, duration:0.9, ease:'power2.out',
      scrollTrigger:{ trigger: el, start:'top 88%' }
    });
  });

  gsap.to('#hero .rays', {
    scrollTrigger:{ trigger:'#hero', start:'top top', end:'bottom top', scrub:true },
    scale:1.8, opacity:0.4
  });

  ScrollTrigger.create({
    trigger: '#invite-message', start:'top 60%',
    onEnter: () => { const el = document.getElementById('inviteSign'); if(el) el.classList.add('write'); }
  });

  const fill = document.getElementById('trackFill');
  const dot = document.getElementById('trackDot');
  ScrollTrigger.create({
    trigger: document.body, start:'top top', end:'bottom bottom',
    onUpdate: (self) => { fill.style.height = self.progress*100 + '%'; dot.style.top = self.progress*100 + '%'; }
  });
}

/* ================= COUNTDOWN ================= */
const weddingDate = new Date('2026-08-23T10:00:00+05:30').getTime();
function updateCountdown(){
  const diff = Math.max(0, weddingDate - Date.now());
  document.getElementById('cdDays').textContent = String(Math.floor(diff/86400000)).padStart(2,'0');
  document.getElementById('cdHours').textContent = String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
  document.getElementById('cdMins').textContent = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
  document.getElementById('cdSecs').textContent = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ================= ADD TO CALENDAR ================= */
const gcalUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent('Wedding of Abhijith and Akhila') +
  '&dates=20260823T043000Z/20260823T053000Z&details=' +
  encodeURIComponent('Wedding Ceremony of Abhijith & Akhila') +
  '&location=' + encodeURIComponent('JM Mahal, Manali, Palakkad, Kerala');
document.getElementById('gcalBtn').href = gcalUrl;

function downloadIcs(){
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',
    'SUMMARY:Wedding of Abhijith and Akhila',
    'DTSTART:20260823T043000Z',
    'DTEND:20260823T053000Z',
    'LOCATION:JM Mahal, Manali, Palakkad, Kerala',
    'DESCRIPTION:Wedding Ceremony of Abhijith & Akhila',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], {type:'text/calendar'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Abhijith-Akhila-Wedding.ics';
  link.click();
}
document.getElementById('icsBtn').addEventListener('click', downloadIcs);

/* ================= GALLERY: LIGHTBOX ================= */
const galFrames = Array.from(document.querySelectorAll('.gal-frame'));
let lbIndex = 0;
const lightbox = document.getElementById('lightbox');
const lbInner = document.getElementById('lbInner');
function openLightbox(i){
  lbIndex = i;
  const f = galFrames[lbIndex];
  lbInner.style.background = f.style.background;
  lbInner.innerHTML = f.querySelector('.fill').innerHTML;
  lightbox.classList.add('show');
}
galFrames.forEach((f,i) => f.addEventListener('click', () => openLightbox(i)));
document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('show'));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('show'); });
document.getElementById('lbPrev').addEventListener('click', () => openLightbox((lbIndex - 1 + galFrames.length) % galFrames.length));
document.getElementById('lbNext').addEventListener('click', () => openLightbox((lbIndex + 1) % galFrames.length));

/* ================= SEND GIFT ================= */
document.getElementById('copyUpiBtn').addEventListener('click', async () => {
  const id = document.getElementById('upiIdText').textContent;
  try{ await navigator.clipboard.writeText(id); const b=document.getElementById('copyUpiBtn'); const old=b.textContent; b.textContent='Copied!'; setTimeout(()=>b.textContent=old,1500); }
  catch(e){ alert('UPI ID: ' + id); }
});
document.getElementById('downloadQrBtn').href = document.getElementById('qrImg').src;
