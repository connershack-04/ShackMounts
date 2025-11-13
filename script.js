const yearSpan = document.querySelector('#year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const pageWrappers = Array.from(document.querySelectorAll('.page-wrapper'));
const navTriggers = Array.from(document.querySelectorAll('[data-target]'));

const setPageVisibility = (pageName) => {
  let activePageExists = false;

  pageWrappers.forEach((wrapper) => {
    const isActive = wrapper.dataset.page === pageName;
    wrapper.classList.toggle('is-active', isActive);
    wrapper.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    if (isActive) activePageExists = true;
  });

  navTriggers.forEach((trigger) => {
    const isActive = trigger.dataset.target === pageName;
    trigger.classList.toggle('nav-active', isActive);
    trigger.classList.toggle('is-active', isActive);
  });

  if (!activePageExists) {
    setPageVisibility('hero');
    return;
  }

  currentHash = pageName === 'hero' ? '' : `#${pageName}`;
  const targetUrl = `${window.location.pathname}${currentHash}`;
  window.history.replaceState({}, '', targetUrl);
};

let currentHash = window.location.hash || '';
const initialPage = currentHash.replace('#', '') || 'hero';

navTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    const { target } = event.currentTarget.dataset;
    if (target) {
      setPageVisibility(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});

setPageVisibility(initialPage);
