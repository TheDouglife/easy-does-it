// Real customers only, with their written permission.
// Replace the placeholders below with real entries. The section hides if this list is empty.
// Add a snapshot to src/assets/images/testimonials/ and import it here, e.g.:
//   import joan from '../assets/images/testimonials/joan.jpg';
//   { first: 'Joan', who: 'Joan M., Village of Fernandina', before: 'He set up our new laptop and', highlight: 'explained everything in plain English', after: '. Highly recommend.', photo: joan }
import type { ImageMetadata } from 'astro';

export type Testimonial = {
  first: string;
  who: string;
  before: string;
  highlight: string;
  after: string;
  photo?: ImageMetadata;
};

export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  first: `[Customer ${n}]`,
  who: '[Customer name, their Village]',
  before: '[Opening of a real customer quote, in their words.]',
  highlight: '[the key phrase to highlight]',
  after: ' [The rest of the quote.]'
}));
