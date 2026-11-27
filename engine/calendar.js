/* Google Calendar "add event" link from two ISO date-times. */
const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export function calendarLink(title, start, end, location) {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${stamp(start)}/${stamp(end)}`, location });
  return `https://calendar.google.com/calendar/render?${q}`;
}
