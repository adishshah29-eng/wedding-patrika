/* Reads one inside page of the card at a comfortable size. Traps focus, Esc closes, focus returns. */
export function buildModal(pages, lenis) {
  const modal = document.querySelector('.modal');
  const body = modal.querySelector('.modal-body');
  const tabs = [...modal.querySelectorAll('.tabs button')];
  let lastFocus = null;

  function show(key) {
    tabs.forEach((b) => { const on = b.dataset.view === key; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    body.innerHTML = `<div class="doc">${pages.raw[key]}</div>`;
    body.scrollTop = 0;
  }
  function open(key) {
    lastFocus = document.activeElement;
    show(key);
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    gsap.fromTo('.modal-bg', { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo('.modal-card', { y: 60, rotationX: -12, opacity: 0, scale: 0.94 }, { y: 0, rotationX: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.4)' });
    modal.querySelector('.close').focus();
  }
  function close() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    lenis && lenis.start();
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => open(b.dataset.page)));
  tabs.forEach((b) => b.addEventListener('click', () => show(b.dataset.view)));
  modal.querySelector('.close').addEventListener('click', close);
  modal.querySelector('.modal-bg').addEventListener('click', close);
  addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = [...modal.querySelectorAll('button, a[href]')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
