/**
 * HOLIDAY CATERING SPECIAL — the one place to update dates and spots.
 *
 * Sam: to change spots, edit the number after `spots:`. Set it to 0 and that
 * date shows "Booked" and leaves the form dropdown. Past dates drop off by
 * themselves. After `endDate`, the banner and the special stop showing.
 *
 * Read by: the site-wide banner (HolidayBanner.astro), /holiday-special
 * (date grid + form dropdown) and the box on /holiday-party-catering.
 * Dates are Los Angeles dates, written YYYY-MM-DD.
 */
export const holidaySpecial = {
  endDate: '2026-12-31', // last day of the special (the banner hides after this)
  dates: [
    { date: '2026-12-08', spots: 1 },
    { date: '2026-12-11', spots: 1 },
    { date: '2026-12-15', spots: 1 },
    { date: '2026-12-18', spots: 2 },
    { date: '2026-12-22', spots: 1 },
    { date: '2026-12-24', spots: 3, label: 'Christmas Eve', short: 'Xmas Eve' },
    { date: '2026-12-31', spots: 3, label: "New Year's Eve", short: 'NYE' },
  ] as { date: string; spots: number; label?: string; short?: string }[],

  // Offer copy (Sam, Dec 3 2026). Use exactly.
  name: 'Holiday Catering Special',
  headline: 'Feeds 20 for $500',
  priceNote: '(plus tax)',
  plates: '20 Sampler Plates: lemongrass grilled chicken, lemongrass beef skewer, pork belly, coconut chive corn, pickled veggies and rice',
  upgrade: 'Optional upgrade: coconut lime leaf rice for all 20, +$50',
  minimumLine: "We've lowered our catering minimum through the end of the year. Only a few spots each day, first come, first served.",
  delivery: 'Delivery only, no pickup.',
  deliveryFees: ['Free delivery within 4 miles of 90232', '4–10 miles: $50 · past 10 miles: $50 + $1/mi round trip'],
  times: ['5 PM', '6 PM', '7 PM'],
  confirm: 'After a request comes in, we confirm and send an invoice within 24 hours.',
  path: '/holiday-special',
  formName: 'holiday-special',
};

/** Today's date in Los Angeles as YYYY-MM-DD. */
export function todayLA(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** True while the special is running (today is on or before the end date). */
export const holidayActive = (now = new Date()) => todayLA(now) <= holidaySpecial.endDate;

/** Dates from today on, with display text. Past dates are left out. */
export function upcomingHolidayDates(now = new Date()) {
  const today = todayLA(now);
  return holidaySpecial.dates
    .filter((d) => d.date >= today && d.date <= holidaySpecial.endDate)
    .map((d) => {
      const dt = new Date(`${d.date}T12:00:00Z`);
      const dow = dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
      const md = `${dt.getUTCMonth() + 1}/${dt.getUTCDate()}`;
      const booked = d.spots <= 0;
      const spots = `${d.spots} spot${d.spots === 1 ? '' : 's'}`;
      const spotsText = booked ? 'Booked' : `${spots} left`;
      // Dropdown text, like the Instagram slides: "Thu 12/24, Christmas Eve (3 spots)"
      const option = `${dow} ${md}${d.label ? `, ${d.label}` : ''} (${spots})`;
      const value = `${dow} ${md}${d.label ? `, ${d.label}` : ''}`;
      return { ...d, dow, md, booked, spotsText, option, value, tileTop: d.short || dow, special: Boolean(d.label) };
    });
}
