// ہیمبرگر مینو
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));

// صفحہ تبدیل کرنے کا نظام
const navLinks = document.querySelectorAll('.nav-link, .footer a[href^="#"], .btn[href^="#"]');
const sections = document.querySelectorAll('.page-section');

function showSection(hash) {
  const id = hash.replace('#', '') || 'home';
  sections.forEach(sec => {
    if (sec.id === id) sec.classList.add('active');
    else sec.classList.remove('active');
  });
  // مینو میں active کلاس اپڈیٹ کریں
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
  });
  nav.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const hash = link.getAttribute('href');
    history.pushState(null, '', hash);
    showSection(hash);
  });
});

// براؤزر واپس/فارورڈ یا پیج لوڈ پر صحیح صفحہ کھولیں
window.addEventListener('hashchange', () => showSection(location.hash));
window.addEventListener('DOMContentLoaded', () => showSection(location.hash));

// رابطہ فارم
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('آپ کا پیغام کامیابی سے بھیج دیا گیا ہے!');
    form.reset();
  });
}