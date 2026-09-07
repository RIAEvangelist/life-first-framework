(() => {
  const header = document.querySelector('.masthead');

  if (header) {
    // Wrapped navigation changes the space needed above section-link targets.
    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty('--masthead-height', String(header.getBoundingClientRect().height) + 'px');
    };
    updateHeaderHeight();
    const headerResizeObserver = new ResizeObserver(updateHeaderHeight);
    headerResizeObserver.observe(header);
  }

  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 520);
    };
    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true });
  }
})();
