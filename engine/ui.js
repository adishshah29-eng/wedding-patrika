/* Pairs each route's native interface strings with their English counterparts. */
export const ui = (n) => ({
  skip: [n.skip, 'Skip to the invitation'],
  cue: { story: [n.cueStory, 'Scroll down to watch the story'], card: [n.cueCard, 'Keep scrolling to open the invitation'] },
  patrikaEyebrow: n.patrika,
  tap: [n.tap, 'Tap a page to read it'],
  muhurat: n.muhurat,
  units: n.units,
  eventsHead: [n.eventsHead, n.eventsHeadEn],
  calendar: `${n.calendar} · Add to calendar`,
  directions: n.directions,
  blessing: n.blessing,
  tabs: n.tabs,
});
