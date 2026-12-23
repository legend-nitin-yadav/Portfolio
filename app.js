'use strict';
const config = window.PORTFOLIO;
const $ = selector => document.querySelector(selector);
if ($('.linkedin')) $('.linkedin').href = config.linkedin;
const modal = $('dialog');
const sphere = $('#sphere');
let index = 0;
const category = file => /^(brand|mark)/.test(file) ? 'Logos' :
  /^(story|video|show)/.test(file) ? 'Thumbnails' : 'Posters';
const services = {Logos:'Logo design',Posters:'Poster design',Thumbnails:'YouTube thumbnails'};
const label = item => artwork[item[0]] ? 'Original work' : item[4] ? 'Independent redesign' : /^(mark|art)/.test(item[0]) ? 'Reinterpretation' : 'Concept';
function show(n) {
  index = (n + designs.length) % designs.length;
  const item = designs[index];
  const [file, title, audience, description, source] = item;
  $('#piece').src = artwork[file] || 'assets/' + file + '.webp';
  $('#piece').alt = title;
  $('#title').textContent = title;
  $('#kind').textContent = category(file) + ' · ' + label(item);
  $('#audience').textContent = 'Audience · ' + audience;
  $('dialog p').textContent = description;
  const original = $('#original a');
  original.replaceChildren();
  $('#original').hidden = $('#redesign').hidden = $('.source').hidden = !source;
  $('.artwork').classList.toggle('compare', Boolean(source));
  if (source) {
    original.href = $('.source').href = 'https://www.youtube.com/watch?v=' + source;
    $('.source').textContent = 'Watch on YouTube';
    const cover = new Image();
    cover.alt = title + ' — original YouTube thumbnail';
    const urls = [
      'originals/' + source + '.jpg',
      'https://i.ytimg.com/vi/' + source + '/maxresdefault.jpg',
      'https://i.ytimg.com/vi/' + source + '/mqdefault.jpg'
    ];
    function loadCover() {
      if (!original.contains(cover)) return;
      if (urls.length) cover.src = urls.shift();
      else original.textContent = 'View the original on YouTube ↗';
    }
    cover.onerror = loadCover;
    cover.onload = () => { if (cover.naturalWidth < 300) loadCover(); };
    original.append(cover);
    loadCover();
  }
  $('.hire').dataset.service = services[category(file)];
  if (!$('#service')) $('.hire').href = '/?service=' + encodeURIComponent(services[category(file)]) + '#contact';
  $('#position').textContent = (index + 1) + ' / ' + designs.length;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
$('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
$('#before').onclick = () => show(index - 1);
$('#after').onclick = () => show(index + 1);
modal.onkeydown = e => {
  if(e.key === 'ArrowLeft') show(index - 1);
  if(e.key === 'ArrowRight') show(index + 1);
};
function card(i, globe) {
  const [file, name] = designs[i];
  const button = document.createElement('button');
  button.setAttribute('aria-label', name);
  const image = new Image();
  image.alt = '';
  image.draggable = false;
  image.loading = globe ? 'eager' : 'lazy';
  image.src = artwork[file] || (globe ? 'mini/' : 'assets/') + file + '.webp';
  button.append(image);
  if (!globe) {
    const title=document.createElement('h3'); title.textContent=name; const meta=document.createElement('small'); meta.textContent=category(file)+' · '+label(designs[i]); button.append(title,meta);
    button.onclick = () => show(i);
  }
  return button;
}
function render(filter) {
  $('#gallery').replaceChildren();
  designs.forEach(([file], i) => {
    if (filter === 'All' || category(file) === filter) $('#gallery').append(card(i,false));
  });
  if (filter === 'All' || filter === 'Websites') {
    const web = document.createElement('a');
    web.className = 'web';
    web.href = 'https://examdeskasoe.netlify.app/';
    web.target = '_blank';
    web.rel = 'noopener';
    web.innerHTML = '<div><img src="assets/exam.webp" loading="lazy" alt=""></div><h3>ExamDesk</h3><small>CUET and tuition exams · Open live demo</small>';
    $('#gallery').insertBefore(web,$('#gallery').children[3] || null);
  }
}
const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', item === button));
  render(button.textContent);
});
if ($('#gallery')) render('All');

if (sphere) {
// Latitude rings. Each panel sits tangent to the sphere.
let yaw = -7, pitch = -6, drag, moved = false, hovering = false;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tiles = [];
const total = Math.min(designs.length,30);
const rows = Array.from({length:5}, (_,i) => Math.floor(total/5)+(i < total%5 ? 1 : 0));
rows.forEach((count,row) => {
  const latitude = (row - 2) * 35;
  for (let j=0; j<count; j++) {
    const i = tiles.length;
    const slot = i;
    const button = card(slot,true);
    button.dataset.kind = category(designs[slot][0]);
    const longitude = 360 * (j + (row % 2)/2) / count;
    button.onclick = e => { if (!moved || !e.detail) show(slot); };
    button.onfocus = () => {
      if (button.matches(':focus-visible')) { yaw = -longitude; pitch = -latitude; paint(); }
    };
    tiles.push({button,longitude,latitude});
    sphere.append(button);
  }
});
const rad = Math.PI/180;
function paint() {
  const size = sphere.clientWidth;
  sphere.style.perspective = size*2.6 + 'px';
  for(const {button,longitude,latitude} of tiles) {
    const a = longitude + yaw;
    const z = Math.cos(pitch*rad)*Math.cos(latitude*rad)*Math.cos(a*rad)-Math.sin(pitch*rad)*Math.sin(latitude*rad);
    button.style.transform = 'rotateX('+pitch+'deg) rotateY('+a+'deg) rotateX('+latitude+'deg) translateZ('+size*.438+'px)';
    button.style.opacity = z < 0 ? .17 : .68+.32*z;
    button.style.pointerEvents = z < .04 ? 'none' : 'auto';
  }
}
new ResizeObserver(paint).observe(sphere);
sphere.onpointerdown = e => {
  if (!e.isPrimary) return;
  moved = false;
  drag = {x:e.clientX,y:e.clientY,yaw,pitch};
};
sphere.onpointermove = e => {
  if (!drag || !e.isPrimary) return;
  const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  if (!moved && Math.hypot(dx,dy)<6) return;
  moved = true;
  sphere.setPointerCapture(e.pointerId);
  yaw = drag.yaw + dx*130/sphere.clientWidth;
  pitch = Math.max(-80,Math.min(80,drag.pitch - dy*105/sphere.clientWidth));
  paint();
};
window.addEventListener('pointerup',()=>drag=null);
sphere.onpointercancel = () => drag=null;
sphere.onpointerenter = e => hovering = e.pointerType==='mouse';
sphere.onpointerleave = () => hovering=false;
$('#prev').onclick = () => { yaw -= 45; paint(); };
$('#next').onclick = () => { yaw += 45; paint(); };
function updatePlay() {
  $('#pause').textContent = paused ? 'Play' : 'II';
  $('#pause').setAttribute('aria-label', paused ? 'Play rotation' : 'Pause rotation');
}
$('#pause').onclick = () => { paused=!paused; updatePlay(); };
updatePlay();
let last = 0, visible = true;
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(sphere);
function tick(now) {
  if(now-last>32) {
    if(visible && !paused && !drag && !hovering && !modal.open && !sphere.querySelector(':focus-visible')) {
      yaw += Math.min(60,now-last)*.005;
      paint();
    }
    last = now;
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
}
if ($('#service')) {
const requested = new URLSearchParams(location.search).get('service');
if (Object.values(services).includes(requested)) $('#service').value = requested;
document.querySelectorAll('[data-service],.hire').forEach(link => link.onclick = () => {
  $('#service').value = link.dataset.service;
  modal.close();
});
document.querySelector('form').oninput = () => $('#form-status').replaceChildren();
document.querySelector('#inquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const get = name => String(data.get(name) || '').trim();
  if (!get('name') || get('brief').length < 15) {
    document.querySelector('#form-status').textContent = 'Please enter your name and at least 15 characters describing your project.';
    return;
  }
  const message = `Hi ${config.name}! I’d love to discuss a project.\n\nName: ${get('name')}\nBrand / business: ${get('business') || 'Not specified'}\nService: ${get('service')}\nBudget: ${get('budget')}\nTimeline: ${get('timeline')}\n\nProject details:\n${get('brief')}\n\nSent from your portfolio.`;
  const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  const status = document.querySelector('#form-status');
  status.textContent = 'Your message is ready. If WhatsApp didn’t open, ';
  const fallback = document.createElement('a');
  fallback.href = url;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'open your prepared message here';
  fallback.style.textDecoration = 'underline';
  status.append(fallback);
  window.open(url, '_blank', 'noopener,noreferrer');
});

}
