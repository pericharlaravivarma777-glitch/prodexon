const form = document.querySelector('#quote-form');
const note = document.querySelector('#form-note');
const fileInput = document.querySelector('#files');
document.querySelector('#year').textContent = new Date().getFullYear();
fileInput.addEventListener('change', () => {
  const count = fileInput.files.length;
  if (count) note.textContent = `${count} file${count > 1 ? 's' : ''} selected. Submit to open a prepared email; attach the selected files there before sending.`;
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Quote request from ${data.get('name')}`);
  const body = encodeURIComponent(`Hello Prodexon,\n\nI would like a quote.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nRequirements: ${data.get('details') || 'Not specified'}\n\nI will attach my drawing/model files to this email.`);
  window.location.href = `mailto:pericharlaravivarma777@gmail.com?subject=${subject}&body=${body}`;
  note.textContent = 'Your email app is opening. Please attach the selected files, then send your request.';
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
