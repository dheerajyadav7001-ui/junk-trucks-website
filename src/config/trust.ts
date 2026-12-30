// Trust wording used across the site (visible text, static HTML and FAQ schema).
// Insurance and WSIB coverage confirmed by the owner. Edit here to change everywhere.
import type { FaqItem } from '../types';

export const TRUST_LINE =
  'Fully insured and WSIB-covered. Price confirmed before we load. Same-day pickup often available.';

export const INSURED_FAQ: FaqItem = {
  question: 'Are you insured?',
  answer: 'Yes. Junk Trucks is fully insured and WSIB-covered.',
};

export const SAME_DAY_FAQ: FaqItem = {
  question: 'Do you offer same-day junk removal in Ottawa?',
  answer:
    'Same-day pickup is often available, depending on the schedule that day. Call (343) 777-0398 or send a photo as early as you can and we will tell you the earliest time we can get to you.',
};
