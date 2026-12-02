const form = document.querySelector('#quote-form');
const note = document.querySelector('#form-note');
const year = document.querySelector('#year');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (year) year.textContent = new Date().getFullYear();

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const company = data.get('company') || 'Not specified';
    const details = data.get('details') || 'Not specified';
    const subject = encodeURIComponent(`Manufacturing enquiry from ${name}`);
    const body = encodeURIComponent(
      `Hello Prodexon Technologies,\n\nI would like to request a quotation.\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nRequirements: ${details}\n\nI will attach the relevant PDF drawing, STEP/STP, DXF or DWG files to this email.\n\nPlease review and get back to me with a quotation.\n\nThank you.`
    );
    if (note) note.textContent = 'Your email app is opening. Please attach your drawing or CAD files before sending.';
    window.location.href = `mailto:info@prodexontechnologies.com?subject=${subject}&body=${body}`;
  });
}
