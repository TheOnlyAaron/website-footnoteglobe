/**
 * Channel identity, in one place. The landing page, meta tags and footer read
 * from here. Fill in a platform's url once its account exists; empty ones
 * show as "soon" and are not linked.
 */
export const SITE = {
  name: 'Footnote Globe',
  handle: '@footnoteglobe',
  domain: 'footnoteglobe.com',
  kicker: 'History, located',
  tagline: 'The history that ended up in the footnotes.',
  blurb: 'Short, true stories from the margins of the history books. Each one starts on the globe, zooms to the place and the year, and tells you what happened there in about a minute. Longer deep dives follow.',
  status: 'First episodes in production',
  platforms: [
    { name: 'YouTube', url: '' },
    { name: 'TikTok', url: '' },
    { name: 'Instagram', url: '' },
    { name: 'Facebook', url: '' },
  ],
};
