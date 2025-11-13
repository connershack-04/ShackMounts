const ctaButton = document.querySelector('#cta');
const contactSection = document.querySelector('#contact');
const yearSpan = document.querySelector('#year');

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (ctaButton && contactSection) {
  ctaButton.addEventListener('click', () => {
    contactSection.scrollIntoView({ behavior: 'smooth' });
    contactSection.classList.add('is-highlighted');

    setTimeout(() => {
      contactSection.classList.remove('is-highlighted');
    }, 1600);
  });
}
