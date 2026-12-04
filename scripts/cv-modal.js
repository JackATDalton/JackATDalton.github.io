(() => {
  const modal = document.getElementById('cv-modal');
  const triggers = document.querySelectorAll('[data-cv-trigger]');
  if (!modal || !triggers.length) return;

  let lastTrigger = null;

  const open = (trigger) => {
    lastTrigger = trigger;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    const firstOption = modal.querySelector('.cv-option');
    if (firstOption) firstOption.focus();
  };

  const close = () => {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    const finish = () => {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
    } else {
      modal.addEventListener('transitionend', finish, { once: true });
      setTimeout(finish, 300);
    }
    if (lastTrigger) lastTrigger.focus();
  };

  for (const trigger of triggers) {
    trigger.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      open(trigger);
    });
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  for (const option of modal.querySelectorAll('.cv-option')) {
    option.addEventListener('click', () => close());
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) close();
  });
})();
