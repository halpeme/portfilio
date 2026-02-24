// Portfolio — main.js
// Add interactivity here as needed.
// Currently: graceful handling for missing preview images.

document.querySelectorAll('.card-preview img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
  });
});
