const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.querySelector('#idea-form');
const status = document.querySelector('#form-status');
form?.addEventListener('submit', async event => {
  event.preventDefault();
  status.className = 'form-status';
  if (!form.checkValidity()) { form.reportValidity(); return; }
  if (window.location.hostname.endsWith('github.io')) {
    status.textContent = 'This GitHub Pages preview does not collect submissions. For an official enquiry, email cdc@nluo.ac.in.';
    status.classList.add('success');
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = 'Saving…';
  try {
    const response = await fetch('/api/suggestions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to save your idea.');
    status.textContent = data.message;
    status.classList.add('success');
    form.reset();
  } catch (error) {
    status.textContent = error.message;
    status.classList.add('error');
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Submit idea <span>↗</span>';
  }
});
