/* The 3D card: the cover turns over, the insert slides out, the tri-fold opens (phones pan panel by panel). */
export function buildPatrika(root, reduce) {
  const cam = root.querySelector('.p-cam');
  const pw = () => cam.offsetWidth;
  let timeline = null;

  const mm = gsap.matchMedia();
  mm.add({ wide: '(min-width: 761px)', narrow: '(max-width: 760px)' }, (ctx) => {
    const wide = ctx.conditions.wide;
    const fit = () => Math.min(1, (innerWidth * 0.94) / (3 * pw()));
    const drop = () => pw() * 0.15; // room above the card for its rope
    const open = wide ? 14 : 10;    // the opened sheet stands slightly folded, like on a table
    gsap.set('.cover3d', { rotationX: 16, rotationY: -28, y: drop, autoAlpha: 1, '--sx': '130%' });
    gsap.set('.tri', { z: -16, y: drop, yPercent: 0, autoAlpha: 0 });
    gsap.set('.flap.left', { rotationY: 180, z: 3 });
    gsap.set('.flap.right', { rotationY: -180, z: 1.5 });
    gsap.set('.flap .shade', { opacity: 0.55 });
    gsap.set('.mid .shade', { opacity: 0.4 });
    gsap.set('.p-shadow', { scaleX: 1, y: drop, opacity: 1 });
    gsap.set(cam, { x: 0, scale: wide ? 0.96 : 0.92 });

    const pt = gsap.timeline({
      defaults: { ease: 'power1.inOut' },
      scrollTrigger: { trigger: root, start: 'top top', end: wide ? '+=480%' : '+=680%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    });
    // 1. the cover turns over; light runs across each face and the shadow thins as it goes edge-on
    pt.to('.cover3d', { rotationX: 0, rotationY: 180, duration: 1.4 }, 0)
      .to('.cover3d', { '--sx': '-40%', duration: 0.6, ease: 'none' }, 0.05)
      .set('.cover3d', { '--sx': '130%' }, 0.7)
      .to('.cover3d', { '--sx': '-40%', duration: 0.6, ease: 'none' }, 0.75)
      .to('.p-shadow', { scaleX: 0.25, duration: 0.7 }, 0)
      .to('.p-shadow', { scaleX: 1, duration: 0.7 }, 0.7)
      .to({}, { duration: 0.3 })
    // 2. the folded insert slides up out of the cover, the cover drops away
      .set('.tri', { autoAlpha: 1 }, 1.6)
      .to('.tri', { yPercent: -70, duration: 0.9, ease: 'power2.out' }, 1.7)
      .to('.cover3d', { y: () => innerHeight * 0.85, rotationX: -25, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, 2.5)
      .to('.tri', { y: 0, yPercent: 0, z: 0, duration: 0.8 }, 2.55)
      .to('.p-shadow', { y: 0, duration: 0.8 }, 2.55)
      .to(cam, { scale: wide ? 1.08 : 1, duration: 0.8 }, 2.55)
    // 3. the left flap opens
      .to('.flap.left', { rotationY: open, z: 0, duration: 1 }, 3.4)
      .to('.flap.left .shade', { opacity: 0, duration: 1 }, 3.4)
      .to(cam, { x: () => (wide ? 0 : pw()), scale: wide ? () => Math.min(1.02, (innerWidth * 0.94) / (3 * pw())) : 1, duration: 1 }, 3.4)
    // 4. the right flap opens onto the middle panel
      .to('.flap.right', { rotationY: -open, z: 0, duration: 1 }, 4.5)
      .to(['.flap.right .shade', '.mid .shade'], { opacity: 0, duration: 1 }, 4.5)
      .to(cam, { x: 0, scale: wide ? fit : 1, duration: 1 }, 4.5)
      .to('.p-shadow', { scaleX: () => (wide ? 2.7 * fit() : 1), duration: 1 }, 4.5);
    if (!wide) {
      // 5. phones: look at the right panel, then step back to see the whole sheet
      pt.to(cam, { x: () => -pw(), duration: 0.9 }, 5.8)
        .to(cam, { x: 0, scale: fit, duration: 1 }, 7.0)
        .to('.p-shadow', { scaleX: () => 2.7 * fit(), duration: 1 }, 7.0);
    }
    pt.to('.p-hint', { opacity: 1, duration: 0.3 }, wide ? 5.4 : 7.9).to({}, { duration: 0.5 });
    timeline = pt;
    return () => { timeline = null; };
  });

  // a gentle 3D turn with the pointer
  if (!reduce) {
    const tiltX = gsap.quickTo(cam, 'rotationX', { duration: 0.9, ease: 'power3' });
    const tiltY = gsap.quickTo(cam, 'rotationY', { duration: 0.9, ease: 'power3' });
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      tiltY((e.clientX / innerWidth - 0.5) * 10); tiltX((e.clientY / innerHeight - 0.5) * -8);
    });
  }
  return () => timeline;
}
