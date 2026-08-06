const form = document.querySelector('#quote-form');
const note = document.querySelector('#form-note');

const ticker = document.querySelector('.ticker');
const tickerTrack = document.querySelector('.ticker-track');
const tickerSet = tickerTrack?.querySelector('.ticker-set');

function sizeTicker() {
  if (!ticker || !tickerTrack || !tickerSet) return;

  tickerTrack.querySelectorAll('[data-ticker-clone]').forEach((clone) => clone.remove());
  const setWidth = tickerSet.getBoundingClientRect().width;
  tickerTrack.style.setProperty('--ticker-distance', `-${setWidth}px`);

  while (tickerTrack.scrollWidth < ticker.clientWidth + setWidth) {
    const clone = tickerSet.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.dataset.tickerClone = 'true';
    tickerTrack.append(clone);
  }
}

sizeTicker();
window.addEventListener('resize', sizeTicker);
document.fonts?.ready.then(sizeTicker);
document.querySelector('#year').textContent = new Date().getFullYear();
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Quote request from ${data.get('name')}`);
  const body = encodeURIComponent(`Hello Prodexon,\n\nI would like a quote.\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nRequirements: ${data.get('details') || 'Not specified'}\n\nI will attach my PDF drawing, STEP/STP, DXF or DWG files to this email.\n\nPlease get back to me with a quote within 24 hours.`);
  window.location.href = `mailto:info@prodexontechnologies.com?subject=${subject}&body=${body}`;
  note.textContent = 'Your email app is opening. Please attach your drawing or CAD files before sending. We will get back to you within 24 hours.';
});
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
