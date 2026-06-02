import { Testimonial } from '@core/models/portfolio.models';

/**
 * Placeholder testimonials. Replace `quote`, `name`, `role`, and `company`
 * with real recommendations as they come in.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    name: 'Engineering Manager',
    role: 'Engineering Manager',
    company: 'Product Company',
    avatar: 'assets/images/testimonial-1.svg',
    relationship: 'manager',
    quote:
      'Salman consistently translated ambiguous requirements into clean, reusable Angular architecture. His components became the backbone of how the team shipped features.',
  },
  {
    id: 't2',
    name: 'Senior Backend Engineer',
    role: 'Senior Backend Engineer',
    company: 'Product Company',
    avatar: 'assets/images/testimonial-2.svg',
    relationship: 'colleague',
    quote:
      'One of the most reliable full-stack developers I have worked with. His Node.js APIs were well-structured, secure, and a pleasure to integrate against.',
  },
  {
    id: 't3',
    name: 'Product Client',
    role: 'Founder',
    company: 'Startup Client',
    avatar: 'assets/images/testimonial-3.svg',
    relationship: 'client',
    quote:
      'Delivered a polished, performant product ahead of schedule. Communication was clear and the final result exceeded what we imagined.',
  },
];
