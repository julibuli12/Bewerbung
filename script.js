const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const topBtn = document.querySelector('.top-btn');
const revealElements = document.querySelectorAll('.reveal');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

revealElements.forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
  topBtn.classList.toggle('show', window.scrollY > 600);
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
