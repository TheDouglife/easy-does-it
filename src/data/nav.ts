// Site navigation, shared by the header (desktop and mobile menu) and the footer.
// Links are root-relative so they work from every page; on the home page,
// '/#faq' and '/#contact' still scroll within the page.

export type NavLink = { href: string; label: string };

export const mainNav: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/#faq', label: 'FAQs' },
  { href: '/#contact', label: 'Contact' }
];

export const legalNav: NavLink[] = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' }
];

/** '/services/' and '/services' are the same page. */
const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

/** True when the link points at the page being rendered (in-page '#' links never count). */
export function isCurrent(href: string, pathname: string): boolean {
  if (href.includes('#')) return false;
  return normalize(href) === normalize(pathname);
}
