// Conversion tracking for Google Tag Manager.
// Pushes an event to window.dataLayer when a visitor:
//   phone_call_click      taps a phone number (tel: link)
//   email_click           taps an email address (mailto: link)
//   booking_open          opens the "Book an appointment" window
//   booking_form_new_tab  opens the Google Form in a new tab
//   ask_ai_click          uses an "Ask AI for a summary" link in the footer
// Each event also carries: placement (where on the page), link_text and page_path.
// In GTM, make a Custom Event trigger for each event name and send it to GA4.

type DL = Record<string, unknown>[];
const w = window as unknown as { dataLayer?: DL };
w.dataLayer = w.dataLayer || [];

function placementOf(el: Element): string {
  const tagged = el.closest<HTMLElement>('[data-placement]');
  if (tagged?.dataset.placement) return tagged.dataset.placement;
  if (el.closest('dialog')) return 'booking_window';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const section = el.closest('section');
  if (section) {
    const label = section.getAttribute('aria-labelledby');
    const heading = label ? document.getElementById(label)?.textContent : null;
    return (heading || section.getAttribute('aria-label') || section.id || 'section').trim().slice(0, 60);
  }
  return 'page';
}

function push(event: string, el: Element, extra: DL[number] = {}) {
  w.dataLayer!.push({
    event,
    placement: placementOf(el),
    link_text: (el.textContent?.replace(/\s+/g, ' ').trim() || el.getAttribute('aria-label') || '').slice(0, 80),
    page_path: location.pathname,
    // Clear values from earlier events: GTM's data layer remembers them otherwise.
    phone_number: undefined,
    ...extra
  });
}

document.addEventListener(
  'click',
  (e) => {
    const target = e.target as Element | null;
    if (!target) return;

    const booking = target.closest('[data-open-booking]');
    if (booking) {
      push('booking_open', booking);
      return;
    }

    const link = target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';

    if (href.startsWith('tel:')) push('phone_call_click', link, { phone_number: href.slice(4) });
    else if (href.startsWith('mailto:')) push('email_click', link);
    else if (href.includes('docs.google.com/forms')) push('booking_form_new_tab', link);
    else if (link.dataset.askAi) push('ask_ai_click', link, { ai_service: link.dataset.askAi });
  },
  { capture: true }
);
