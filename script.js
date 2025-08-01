// Scroll animation
const animItems = document.querySelectorAll('.animate');

const scrollHandler = () => {
  animItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top <= window.innerHeight - 100) {
      item.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', scrollHandler);
window.addEventListener('load', scrollHandler);

// Smooth scroll for button
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
