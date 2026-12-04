const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const WHATSAPP_NUMBER = '201557349913';
document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const type = document.getElementById('projectType').value;
  const details = document.getElementById('projectDetails').value.trim();
  const message = `مرحباً Ziad Web Studio،\nاسمي: ${name}\nنوع المشروع: ${type}\nالتفاصيل: ${details || 'أرغب في مناقشة تفاصيل المشروع.'}`;
  const status = document.getElementById('formMessage');
  status.textContent = 'جاري فتح واتساب لإرسال طلبك...';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
