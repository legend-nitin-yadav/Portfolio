'use strict';
const config = window.PORTFOLIO;
document.querySelectorAll('.linkedin').forEach(link => link.href = config.linkedin);
document.querySelector('#year').textContent = new Date().getFullYear();
const projects = [
  { title: 'Mori — a fresher kind of website', description: 'An imagined matcha brand with a calm, product-focused storefront. This self-initiated visual concept explores how a daily ritual can become a memorable online experience.', direction: 'Earthy greens, editorial typography and a clear product hierarchy. Scope shown: homepage art direction. This is a visual concept, not a functioning online store.', service: 'Website design & development' },
  { title: 'Forma — built to move', description: 'A self-initiated identity concept for an imagined movement studio. A distinctive wordmark and bold lilac palette give the brand an energetic, confident voice.', direction: 'A compact symbol, expressive type and a simple color system designed to work across digital touchpoints and printed materials.', service: 'Logo & brand identity' },
  { title: 'The Creator Edit — made for the click', description: 'A self-initiated thumbnail concept exploring a recognizable visual language for creator content. The brief: communicate one idea quickly and clearly at a small size.', direction: 'Large readable type, strong contrast and a focused headline. This concept demonstrates visual direction; no click-through or performance results are claimed.', service: 'YouTube thumbnails' },
  { title: 'Daybreak — a daily dose of good', description: 'An imagined neighborhood coffee brand, expressed through coordinated social and print concepts. Warm colors and friendly typography turn a simple coffee moment into a distinctive identity.', direction: 'A flexible orange-and-cream palette, expressive type and a sunshine motif that can extend to social posts, posters and packaging.', service: 'Print & marketing design' }
];
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    document.querySelectorAll('.project').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
      if (!card.hidden) count++;
    });
    document.querySelector('#filter-status').textContent = `${count} projects shown`;
  });
});
const dialog = document.querySelector('#project-dialog');
dialog.setAttribute('aria-labelledby', 'dialog-title');
document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => {
  const project = projects[Number(card.dataset.project)];
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-direction').textContent = project.direction;
  document.querySelector('#dialog-contact').dataset.service = project.service;
  dialog.showModal();
}));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
document.querySelector('#dialog-contact').addEventListener('click', event => {
  document.querySelector('#service').value = event.currentTarget.dataset.service;
  dialog.close();
});
document.querySelectorAll('.service-list [data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#service').value = link.dataset.service;
}));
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
  fallback.textContent = 'open your prepared message here ↗';
  fallback.style.textDecoration = 'underline';
  status.append(fallback);
  window.open(url, '_blank', 'noopener,noreferrer');
});
