// Money Clarity - static site script
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
  }

  // Highlight active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // Load homepage.txt dynamically into #dynamic-content
  const target = document.getElementById('dynamic-content');
  if (target) {
    fetch('homepage.txt')
      .then(r => {
        if (!r.ok) throw new Error('Failed to load content');
        return r.text();
      })
      .then(text => {
        // Remove leading numbering like "1: " from each line, render as paragraphs.
        // Treat short lines (likely headings) differently.
        const lines = text.split('\n')
          .map(l => l.replace(/^\s*\d+:\s?/, '').trim())
          .filter(l => l.length > 0);

        const html = lines.map(line => {
          if (line.length < 90 && !/[.!?]$/.test(line)) {
            return `<h3>${escapeHtml(line)}</h3>`;
          }
          return `<p>${escapeHtml(line)}</p>`;
        }).join('');

        target.innerHTML = html;
      })
      .catch(err => {
        target.innerHTML = `<p class="loading">Unable to load content: ${err.message}</p>`;
      });
  }

  // Contact form (UI only)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.querySelector('.form-status');
      if (status) status.textContent = 'Thanks! Your message has been received (demo only).';
      form.reset();
    });
  }
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
