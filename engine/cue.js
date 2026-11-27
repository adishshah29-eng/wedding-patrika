/* The bilingual scroll guide and the "skip to the invitation" button. */
export function buildCue(cfg, story, getPatrika, lenis) {
  const cue = document.querySelector('.scroll-cue');
  const skip = document.querySelector('.skip');
  let phase = 'story';
  function set(p) {
    if (p === phase) return;
    phase = p;
    cue.classList.toggle('gone', !p);
    if (p) { cue.querySelector('.mr').textContent = cfg.ui.cue[p][0]; cue.querySelector('.en').textContent = cfg.ui.cue[p][1]; }
  }
  function update() {
    const s = story.scrollTrigger, pt = getPatrika()?.scrollTrigger, y = scrollY;
    if (y < s.start + (s.end - s.start) * 0.93) set('story');
    else if (pt && y < pt.start + (pt.end - pt.start) * 0.86) set('card');
    else set('');
    skip.classList.toggle('gone', y > s.end - innerHeight * 0.2);
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });

  /* skip means skip: jump, let the timelines catch up, then hand focus to the first page */
  skip.addEventListener('click', (e) => {
    e.preventDefault();
    const pt = getPatrika()?.scrollTrigger;
    const y = pt ? pt.end - 2 : document.querySelector('#patrika').offsetTop;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo({ top: y, behavior: 'instant' });
    ScrollTrigger.update();
    const panel = document.querySelector('.panel');
    let tries = 0;
    const focus = () => {
      if (getComputedStyle(panel).visibility !== 'hidden') panel.focus({ preventScroll: true });
      else if (tries++ < 40) setTimeout(focus, 100);
    };
    setTimeout(focus, 100);
  });
}
