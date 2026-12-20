'use strict';
const config = window.PORTFOLIO;
const $ = selector => document.querySelector(selector);
$('.linkedin').href = config.linkedin;

const scenes = ['summit', 'sea', 'desert'];
let current = 0;
document.querySelectorAll('.controls button').forEach((button, i) => {
  button.onclick = () => {
    current = (current + (i ? 1 : -1) + scenes.length) % scenes.length;
    $('#landscape').src = 'assets/' + scenes[current] + '.webp';
    $('#counter').textContent = '0' + (current + 1);
  };
});

const projects = [
  ['Apex Grand Prix', 'Posters', 'poster0', 'A motor racing poster built around a single diagonal. The blurred car cuts across the race number to suggest speed.'],
  ['Muse', 'Posters', 'poster1', 'An editorial portrait study. The pleated collar echoes the fine strokes of the magazine title.'],
  ['Phase', 'Posters', 'poster2', 'A live electronic music poster pairing a liquid chrome sculpture with a rigid grid of type.'],
  ['ExamDesk', 'Websites', 'exam', 'Explore the live CUET and tuition exam platform. The entry screen separates students joining an exam from teachers signing in.', 'https://examdeskasoe.netlify.app/'],
  ['Crazy XYZ', 'Thumbnails', 'video0', 'Driving Our Car Underwater', 'QWVKVcuEpBc'],
  ['MR. INDIAN HACKER', 'Thumbnails', 'video1', '4×4 Flying Thar — Extreme Durability Test', 'DovUuXGK0t8'],
  ['Fukra Insaan', 'Thumbnails', 'video2', 'Giving Triggered Insaan ₹2,50,000 to spend in one hour', '6IZOLbtuS1w']
];
const modal = $('dialog');
function show([name, category, file, description, target]) {
  const video = category === 'Thumbnails';
  $('dialog img').src = 'assets/' + file + '.webp';
  $('dialog img').alt = video ? description : name;
  $('#title').textContent = name;
  $('dialog p').textContent = video ? 'Independent redesign for “' + description + '”. No creator affiliation.' : description;
  $('.source').hidden = !target;
  $('.source').href = video ? 'https://www.youtube.com/watch?v=' + target : target || '#';
  $('.source').innerHTML = video ? 'Original on YouTube <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5H19V19"/></svg>' : 'Open live demo <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5H19V19"/></svg>';
  $('.hire').dataset.service = video ? 'YouTube thumbnails' : target ? 'Website design & development' : 'Poster design';
  modal.showModal();
}
$('.close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
function render(filter) {
  $('#gallery').replaceChildren();
  projects.forEach(project => {
    const [name, category, file, description, target] = project;
    if (filter !== 'All' && category !== filter) return;
    const web = category === 'Websites';
    const card = document.createElement(web ? 'a' : 'button');
    if (web) {
      card.href = target;
      card.target = '_blank';
      card.rel = 'noopener';
      card.className = 'web';
    } else card.onclick = () => show(project);
    const tag = web ? 'Website · Open live demo' : target ? 'Thumbnail · Independent redesign' : 'Poster · Concept';
    card.innerHTML = `<div><img loading="lazy" src="assets/${file}.webp" alt=""></div><h3>${name} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5H19V19"/></svg></h3><small>${tag}</small>`;
    if (web) card.setAttribute('aria-label', 'Open ExamDesk live demo — CUET and tuition exams');
    $('#gallery').append(card);
  });
}
const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', item === button));
  render(button.textContent);
});
render('All');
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
