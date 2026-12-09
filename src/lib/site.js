// Site-wide constants (links, navigation).
export const APP = 'https://app.sessionpilot.nl';
export const APPSTORE = 'https://apps.apple.com/us/app/session-pilot-ops/id6795077651';
export const PLAY =
  'https://play.google.com/store/apps/details?id=com.proxiestudio.web.sessionpilotops.session_pilot_ops';
export const LINKEDIN = 'https://www.linkedin.com/company/session-pilot/posts/?feedView=all';

export const NAV = [
  {
    label: 'Industries',
    href: '/industries',
    // Shown in the hover dropdown under "Industries" (same look as the Tools mega-menu).
    // icon: a key in src/lib/data/toolIcons.js; line: one sentence under the name.
    children: [
      { label: 'Restaurants', href: '/restaurants', icon: 'restaurants', line: 'Daily operations, teams and food safety in one platform.' },
      { label: 'Hotels', href: '/hotels', icon: 'hotels', line: 'Housekeeping, maintenance and guest services in one place.' },
      { label: 'Hospitality', href: '/hospitality', icon: 'hospitality', line: 'Guest services, staff and upkeep across your business.' }
    ]
  },
  { label: 'Features', href: '/features' },
  { label: 'POS', href: '/pos' },
  { label: 'Integrations', href: '/intergrations' },
  // Opens the Tools mega-menu: the four groups from src/lib/data/tools.js as columns
  { label: 'Tools', href: '/tools', mega: true },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Articles', href: '/article' }
];

import { base } from '#lib/base.js';
export const asset = (f) => `${base}/assets/${f}`;
