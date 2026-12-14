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

// Empty until the first real testimonial: the section stays hidden on every page.
export const testimonials: Testimonial[] = [];
