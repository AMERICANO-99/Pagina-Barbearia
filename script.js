const loader = document.querySelector('.loader');
window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 500));

const header = document.querySelector('#header');
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
  backTop.classList.toggle('show', window.scrollY > 500);
});
backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();

// Efeito sutil de movimento 3D no logo ao mover o mouse.
const visual = document.querySelector('.hero-visual');
const logo = document.querySelector('.logo-3d');
if (visual && logo && window.matchMedia('(pointer:fine)').matches) {
  visual.addEventListener('mousemove', (e) => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    logo.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${y * -14}deg)`;
  });
  visual.addEventListener('mouseleave', () => {
    logo.style.transform = '';
  });
}
