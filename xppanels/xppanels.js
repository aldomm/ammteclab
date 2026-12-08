'use strict';
const folder = document.querySelector('#platform-folder');
for (const button of document.querySelectorAll('[data-platform]')) {
  button.addEventListener('click', () => {
    folder.textContent = button.dataset.platform;
    for (const item of document.querySelectorAll('[data-platform]')) item.setAttribute('aria-pressed', String(item === button));
  });
}
const viewer = document.querySelector('#image-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-lightbox]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const source = link.querySelector('img');
      viewer.querySelector('img').src = link.href;
      viewer.querySelector('img').alt = source.alt;
      viewer.querySelector('p').textContent = source.alt;
      viewer.showModal();
    });
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
}
