/**
 * Everything you are likely to edit lives here: image paths + copy.
 *
 *  background  Tall scene (≈ 1 : 1.05, e.g. 2400×2260). Top = sky, bottom = hills.
 *              The hero is 200vh tall and this image scrolls through it.
 *  foreground  PNG with a TRANSPARENT top. Hill crest + people. It is drawn ABOVE
 *              the dashboard, which is what creates the wavy "hill cuts the
 *              dashboard" effect. Recommended 2400×665 (≈ 3.6 : 1).
 *  dashboard   Product screenshot, any aspect ratio. Its bottom is hidden by the
 *              foreground hills, so a tall screenshot works best.
 */
export const heroAssets = {
  background: '/images/hero-banner.webp',
  foreground: '/images/hero-foreground.png',
  dashboard: '/images/hero-dashboard.webp',
} as const

export const heroContent = {
  title: ['Modern people platform', 'for growing enterprises'],
  description:
    'We give you enterprise scale and depth with the ease of a modern platform. One interconnected, AI\u2011native core runs your payroll, hiring, performance, time, attendance, shifts, and more. Try our UX built to feel effortless for your HR team and every employee.',
  primaryCta: { label: 'Talk to an expert', href: '#' },
  secondaryCta: { label: 'See it in action', href: '#' },
  marqueeLabel: 'Trusted by 12,500+ companies.',
  // Swap for real <img> logos if you prefer; see LogoMarquee.tsx
  marqueeLogos: ['Northwind', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark', 'Wayne', 'Wonka', 'Soylent'],
}

export const navContent = {
  brand: 'acme',
  links: [
    { label: 'Products', menu: true },
    { label: 'Platform', menu: true },
    { label: 'Solutions', menu: true },
    { label: 'Pricing', menu: false },
    { label: 'Resources', menu: true },
  ],
  locale: 'EN',
  login: 'Login',
  primary: 'Book a demo',
  secondary: 'Take a tour',
}
