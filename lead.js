'use strict';
/* ================= SETTINGS =================
   Leads go to the same Google Sheet script and the same WhatsApp number as the earlier ScriptEdge page. */
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw5-cAnZI-ruNGVWAMORNMzi2lCbjG26X6O69E7ZRr06Wy-2afbVe1Jn3o6Y-U1VmW3/exec';
const WA_NUMBER = '919155960159';
const CLIENT = 'ScriptEdge';

const QUESTIONS = [
  { k: 'q1', label: 'Aap currently kis Affiliate Platform/Company ke saath kaam kar rahe hain, aur kitne time se active hain?', opts: ['Abhi start nahi kiya hai', '1 month se kam', '1–6 months', '6–12 months', '1 year se zyada'] },
  { k: 'q2', label: 'Aapki current Affiliate Marketing journey kis stage par hai?', opts: ['Abhi learning phase mein hoon', 'Leads generate hoti hain, lekin sales nahi aa rahi', 'Kabhi-kabhi sales hoti hain, lekin consistency nahi hai', 'Sales ho rahi hain, lekin scale nahi kar paa raha/rahi', 'Consistent sales hain, ab business grow karna hai'] },
  { k: 'q3', label: 'Ab tak aapne apni Affiliate Marketing growth ke liye approximately kitna invest kiya hai?', opts: ['Abhi tak kuch invest nahi kiya', '₹1,000–₹5,000', '₹5,000–₹15,000', '₹15,000–₹30,000', '₹30,000+'] },
  { k: 'q4', label: 'Agar consultation mein aapko apni current situation ke according practical growth roadmap aur suitable mentorship/support offer kiya jaata hai, toh kya aap apni growth ke liye khud mein invest karne ke liye ready hain?', opts: ['Yes, agar solution valuable aur relevant ho', 'Interested hoon, pehle details samajhna chahta/chahti hoon', 'Abhi financially ready nahi hoon', 'Filhaal sirf free information explore kar raha/rahi hoon'] },
  { k: 'q5', label: 'Aap consultation call ke liye kis time available rahenge?', opts: ['10 AM – 12 PM', '12 PM – 2 PM', '2 PM – 4 PM', '4 PM – 6 PM', '6 PM – 8 PM'] },
];
const NOT_STARTED = 'Abhi start nahi kiya hai';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- headline words rise one by one ---------- */
let wordNo = 0;
const split = (node) => [...node.childNodes].forEach((child) => {
  if (child.nodeType !== Node.TEXT_NODE) return split(child);
  const parts = child.textContent.split(' ').flatMap((word, i, all) => {
    const out = [];
    if (word) {
      const span = document.createElement('span');
      span.className = 'w';
      span.style.setProperty('--n', wordNo++);
      span.textContent = word;
      out.push(span);
    }
    if (i < all.length - 1) out.push(document.createTextNode(' '));
    return out;
  });
  child.replaceWith(...parts);
});
$$('[data-words]').forEach(split);

/* ---------- reveal on scroll + number counters ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target);
}), { threshold: 0.12 });
$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
  el.addEventListener('transitionend', () => { el.style.transitionDelay = '0ms'; }, { once: true });
});
const counters = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target;
  counters.unobserve(el);
  const end = Number(el.dataset.target);
  const pre = el.dataset.prefix || '';
  const post = el.dataset.suffix || '';
  if (reduce) return;
  const t0 = performance.now();
  (function step(t) {
    const k = Math.min((t - t0) / 1800, 1);
    el.textContent = pre + Math.round(end * (1 - (1 - k) ** 4)) + post;
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: 0.5 });
$$('.counter').forEach((c) => counters.observe(c));

/* ---------- scroll: progress bar, glass nav, timelines, stacking mentor cards, sticky button ---------- */
const cards = $$('.mcard');
const timelines = $$('.timeline');
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $('#nav').classList.toggle('scrolled', scrollY > 20);
  $('#sticky').classList.toggle('show', scrollY > 560);
  timelines.forEach((t) => {
    const top = t.getBoundingClientRect().top;
    t.style.setProperty('--t', Math.max(0, Math.min(1, (innerHeight * 0.85 - top) / (innerHeight * 0.5))).toFixed(3));
  });
  if (!reduce) {
    cards.forEach((card, i) => {
      let covered = 0;
      for (let j = i + 1; j < cards.length; j++) {
        const gap = cards[j].getBoundingClientRect().top - card.getBoundingClientRect().top;
        covered += Math.max(0, Math.min(1, 1 - gap / card.offsetHeight));
      }
      card.style.setProperty('--s', (1 - covered * 0.045).toFixed(4));
      card.style.filter = covered > 0.05 ? `brightness(${(1 - Math.min(covered, 3) * 0.06).toFixed(3)})` : '';
    });
  }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- pointer effects on computers only ---------- */
if (fine && !reduce) {
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
      el.style.setProperty('--tx', `${(0.5 - y) * 7}deg`);
      el.style.setProperty('--ty', `${(x - 0.5) * 7}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
  });
  $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* ---------- hero video: thumbnail first, the player loads on tap ---------- */
(() => {
  const box = $('#vid');
  const id = box.dataset.id;
  const thumb = $('#vthumb');
  const fallbacks = ['hqdefault', 'sddefault', 'mqdefault'];
  let k = 0;
  const next = () => { if (k < fallbacks.length) thumb.src = `https://i.ytimg.com/vi/${id}/${fallbacks[k++]}.jpg`; };
  thumb.onerror = next;
  thumb.onload = () => { if (thumb.naturalWidth && thumb.naturalWidth < 200) next(); };
  const play = () => {
    box.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="ScriptEdge video"></iframe>`;
    box.onclick = null;
    box.style.cursor = 'default';
  };
  box.onclick = play;
  box.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } };
})();

/* ---------- feedback marquees ---------- */
const lb = $('#lb');
const lbin = $('#lbin');
const openBox = (node) => { lbin.replaceChildren(node); lb.showModal(); };
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.close')) lb.close(); });
lb.addEventListener('close', () => lbin.replaceChildren());
const frame = (id) => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
  f.allow = 'autoplay; encrypted-media; fullscreen';
  f.allowFullscreen = true;
  f.title = 'Video feedback';
  return f;
};
const picture = (src, alt) => {
  const im = new Image();
  im.alt = alt; im.referrerPolicy = 'no-referrer'; im.loading = 'lazy'; im.src = src;
  return im;
};
const ibb = ['7Jbvs7ZL/IMG-20260906-WA0057', 'Y7XCf1Fv/IMG-20260913-WA0055', 'M5fzpdPZ/IMG-20260913-WA0059', 'MxHzRF28/IMG-20260914-WA0018', 'hRKycg3Y/IMG-20260914-WA0023', 'S75sBFt9/IMG-20260914-WA0024', 'CsWkz8jS/IMG-20260914-WA0034', 'VsDR6tW/IMG-20260917-WA0000', 'KpRptRN6/IMG-20260917-WA0001', 'NgnrnTms/IMG-20260917-WA0002', 'KpYFZ3xZ/IMG-20260917-WA0003', 'FL9SJhjf/IMG-20260920-WA0000', '272wdQHJ/IMG-20260920-WA0001', 'SX8Sbb0Y/IMG-20260920-WA0002', '5gt00BwL/IMG-20260920-WA0003', '995hNSr1/IMG-20260920-WA0004', 'JjSv4YfF/IMG-20260920-WA0005']
  .map((s) => `https://i.ibb.co/${s}.jpg`);
const postimg = ['PJtN2tcP/nasreen-mam-finel', 'G3qpbnVx/Rukkaya-appi-finel', 'LXSzFFwM/Farheen-mam', 'vBDGBcp7/Firdous-finel', 'CxF50LL7/Ahemadi-mam-finel', 'nhcF5R0w/balvinder-finel', 'rFhXd8NQ/faizeen-finel', 'FRbwhmKb/Nadeem-finel', 'pL97pKTL/Rukhsaar-finel']
  .map((s) => `https://i.postimg.cc/${s}.jpg`);
const edgeVideos = ['TMSlTcz7NHA', 'IqyQ1rzJ07Q', 'x61M1ixO3Dg', 'mYlN04MaDR8', 'w4lVxWJqOhk', '0amDCIWuKlg', '4pcZ6vcHEwM', 'mVRvhK9rhos', 'RQDYvm8UH50', 'vFOniIdO_1o', 'aiE59cvJ_P0'];
const habitVideos = ['zOIbW4cp5V0', 'cxCnF8go0MM', 'vBWFbX9u3EU', 'cF9HqmGrdz0'];
function shotButton(src, label) {
  const b = document.createElement('button');
  b.className = 'shot';
  b.setAttribute('aria-label', label);
  const im = picture(src, label);
  im.onerror = () => b.remove();
  b.append(im);
  b.onclick = () => openBox(picture(src, label));
  return b;
}
function videoButton(id, label) {
  const b = document.createElement('button');
  b.className = 'short';
  b.setAttribute('aria-label', label);
  b.append(picture(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, label), document.createElement('span'));
  b.onclick = () => openBox(frame(id));
  return b;
}
function fill(track, videos, shots, name) {
  const every = Math.max(1, Math.floor(shots.length / videos.length));
  for (let copy = 0; copy < 2; copy++) {
    let v = 0;
    shots.forEach((src, i) => {
      if (i % (every + 1) === 0 && v < videos.length) track.append(videoButton(videos[v++], `${name} video feedback`));
      track.append(shotButton(src, `${name} feedback screenshot`));
    });
    videos.slice(v).forEach((id) => track.append(videoButton(id, `${name} video feedback`)));
  }
}
fill($('#edgeTrack'), edgeVideos, ibb, 'Learning');
fill($('#habitTrack'), habitVideos, postimg, 'Service');

/* ================= consultation form (6 steps) ================= */
const fm = $('#fm');
const pm = $('#pm');
const panes = $('#panes');
QUESTIONS.forEach((q, i) => {
  const d = document.createElement('div');
  d.className = 'pane';
  d.dataset.step = i + 1;
  let h = `<p class="qt">${esc(q.label)}</p>`;
  q.opts.forEach((o) => { h += `<label class="opt"><input type="radio" name="${q.k}" value="${esc(o)}"><span>${esc(o)}</span></label>`; });
  if (q.k === 'q1') h += '<div class="sdrop" id="pdrop"><div class="f" style="margin-bottom:0"><label for="platform">Affiliate Platform / Company Name *</label><input id="platform" type="text" placeholder="e.g. company or platform name"><p class="err">Please enter the platform/company name</p></div></div>';
  h += '<p class="err">Please select an option to continue</p>';
  d.innerHTML = h;
  panes.appendChild(d);
});
const TOTAL = 6;
let step = 1;
let source = 'Website';
const pfill = $('#pfill');
const stepno = $('#stepno');
const bk = $('#bk');
const nx = $('#nx');
const paneEl = (n) => document.querySelector(`.pane[data-step="${n}"]`);
function show(n, back) {
  step = n;
  $$('.pane').forEach((p) => p.classList.remove('act', 'back'));
  const p = paneEl(n);
  p.classList.toggle('back', !!back);
  p.classList.add('act');
  pfill.style.width = `${(n / TOTAL) * 100}%`;
  stepno.textContent = `Step ${n} of ${TOTAL}`;
  bk.hidden = n === 1;
  nx.textContent = n === TOTAL ? 'Confirm & Continue on WhatsApp' : 'Continue';
  fm.scrollTop = 0;
}
function valid(n) {
  const p = paneEl(n);
  p.classList.remove('bad');
  if (n <= 5) {
    const q = QUESTIONS[n - 1];
    const c = document.querySelector(`input[name="${q.k}"]:checked`);
    if (!c) { p.classList.add('bad'); return false; }
    if (q.k === 'q1' && c.value !== NOT_STARTED) {
      const pf = $('#platform');
      const bad = pf.value.trim().length < 2;
      pf.closest('.f').classList.toggle('bad', bad);
      if (bad) return false;
    }
    return true;
  }
  const name = $('#f_name').value.trim();
  const phone = $('#f_phone').value.replace(/\D/g, '');
  const b1 = name.length < 2;
  const b2 = !/^[6-9]\d{9}$/.test(phone);
  $('#f_name').closest('.f').classList.toggle('bad', b1);
  $('#f_phone').closest('.f').classList.toggle('bad', b2);
  return !b1 && !b2;
}
function openForm(src) {
  source = src || 'Website';
  fm.showModal();
  show(1);
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('.open-form');
  if (t) { e.preventDefault(); openForm(t.dataset.source); }
});
/* close on the × or on a tap outside the box (not on its padding) */
[fm, pm].forEach((d) => d.addEventListener('click', (e) => {
  const r = d.getBoundingClientRect();
  const outside = e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  if (outside || e.target.closest('[data-close]')) d.close();
}));
$('#ppBtn').onclick = () => pm.showModal();

/* Q1: show the platform name box unless "not started"; Q2-Q5 move on by themselves */
document.addEventListener('change', (e) => {
  if (e.target.name === 'q1') $('#pdrop').classList.toggle('show', e.target.value !== NOT_STARTED);
  if (e.target.name && /^q[2-5]$/.test(e.target.name)) {
    paneEl(step).classList.remove('bad');
    setTimeout(() => { if (step === Number(e.target.name.slice(1)) && valid(step)) show(step + 1); }, 450);
  }
});
bk.onclick = () => { if (step > 1) show(step - 1, true); };
nx.onclick = () => { if (!valid(step)) return; if (step < TOTAL) show(step + 1); else submitForm(); };
$('#mainForm').addEventListener('submit', (e) => { e.preventDefault(); nx.click(); });

/* Meta events on the final submit: Contact + Lead (same as the earlier page) */
function trackLead(slot) {
  try {
    if (typeof fbq === 'function') {
      /* Contact = the person finished the form and is going to WhatsApp with all details */
      fbq('track', 'Contact', { content_name: 'ScriptEdge Consultation', content_category: slot || '', method: 'WhatsApp' });
      fbq('track', 'Lead', { content_name: 'ScriptEdge Consultation', content_category: slot || '' });
    }
  } catch (err) { /* tracking must never block the lead */ }
}

function submitForm() {
  const a = {};
  QUESTIONS.forEach((q) => { a[q.k] = document.querySelector(`input[name="${q.k}"]:checked`).value; });
  const started = a.q1 !== NOT_STARTED;
  const platform = started ? $('#platform').value.trim() : 'Not started yet';
  const name = $('#f_name').value.trim();
  const phone = $('#f_phone').value.replace(/\D/g, '');

  /* data to the Google Sheet: same fields as the earlier page */
  const summary = `Platform: ${platform} (${a.q1}) | Stage: ${a.q2} | Invested: ${a.q3} | Ready: ${a.q4}`;
  const params = new URLSearchParams({
    name, phone, age: '-', gender: '-', profession: summary,
    source: `${source} | ${CLIENT} | CALL SLOT: ${a.q5}`,
    platform_name: platform, experience: a.q1, stage: a.q2, invested: a.q3, ready_to_invest: a.q4, call_slot: a.q5, client: CLIENT,
  });
  try { fetch(`${SCRIPT_URL}?${params}`, { method: 'POST', mode: 'no-cors', keepalive: true }).catch(() => {}); } catch (err) { /* ignore */ }

  trackLead(a.q5);

  const msg = encodeURIComponent(`Hello ScriptEdge Team! 👋

I'd like to book a consultation. Here are my details:

Name: ${name}
WhatsApp: ${phone}

Affiliate Platform/Company: ${platform}
Experience: ${a.q1}
Current stage: ${a.q2}
Invested so far: ${a.q3}
Ready to invest in growth: ${a.q4}
Preferred call time: ${a.q5}

Please confirm my consultation slot. Thank you!`);
  fm.close();
  setTimeout(() => { $('#mainForm').reset(); $('#pdrop').classList.remove('show'); }, 400);
  const wa = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  /* Instagram/Facebook in-app browsers often block new tabs: then open WhatsApp in this tab,
     a moment later so the Contact and Lead events finish sending first */
  const tab = window.open(wa, '_blank');
  if (!tab) setTimeout(() => { location.href = wa; }, 600);
}
