const form = document.querySelector('#quote-form');
const note = document.querySelector('#form-note');
document.querySelector('#year').textContent = new Date().getFullYear();
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Quote request from ${data.get('name')}`);
  const body = encodeURIComponent(`Hello Prodexon,\n\nI would like a quote.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nRequirements: ${data.get('details') || 'Not specified'}\n\nI will attach my PDF drawing, STEP/STP, DXF or DWG files to this email.`);
  window.location.href = `mailto:pericharlaravivarma777@gmail.com?subject=${subject}&body=${body}`;
  note.textContent = 'Your email app is opening. Please attach your drawing or CAD files before sending.';
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
