const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const card = document.getElementById('tilt-card');
if (card && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const visual = card.parentElement;
  visual.addEventListener('mousemove', event => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.animation = 'none';
    card.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 18}deg) translateY(-7px)`;
  });
  visual.addEventListener('mouseleave', () => {
    card.style.animation = '';
    card.style.transform = '';
  });
}
