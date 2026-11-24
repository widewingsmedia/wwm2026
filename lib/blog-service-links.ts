// Which service page each blog post links to (SEO plan, Month 2: "link every
// blog post to its service page"). The link sits at the end of the article
// with keyword anchor text, so the posts pass their authority to the service
// pages we want to rank. Chosen by the post's category; SLUG_OVERRIDES wins.

type ServiceLink = { href: string; anchor: string };

const SERVICES = {
  all: { href: '/digital-marketing-services/', anchor: 'digital marketing services in Dubai' },
  seo: { href: '/seo-services-dubai/', anchor: 'SEO services in Dubai' },
  localSeo: { href: '/local-seo-services-dubai/', anchor: 'local SEO services in Dubai' },
  b2bSeo: { href: '/b2b-seo-services-in-dubai/', anchor: 'B2B SEO services in Dubai' },
  ppc: { href: '/ppc-advertising-company-dubai/', anchor: 'PPC and Google Ads management in Dubai' },
  social: { href: '/social-media-marketing-agency-in-dubai/', anchor: 'social media marketing in Dubai' },
  web: { href: '/web-design-company-dubai/', anchor: 'web design and development in Dubai' },
  content: { href: '/content-creation-dubai/', anchor: 'content creation services in Dubai' },
  outdoor: { href: '/outdoor-advertising-dubai/', anchor: 'outdoor advertising in Dubai' },
  pr: { href: '/pr-agency-dubai/', anchor: 'PR services in Dubai' },
  branding: { href: '/branding-agency-dubai/', anchor: 'branding services in Dubai' },
  email: { href: '/email-marketing-dubai/', anchor: 'email marketing services in Dubai' },
  analytics: { href: '/analytics-performance-marketing/', anchor: 'analytics and conversion rate optimisation' },
  healthcare: { href: '/healthcare-marketing-agency-in-dubai/', anchor: 'healthcare marketing in Dubai' },
} satisfies Record<string, ServiceLink>;

const BY_CATEGORY: Record<string, ServiceLink> = {
  'SEO': SERVICES.seo,
  'B2B': SERVICES.b2bSeo,
  'SEM': SERVICES.ppc,
  'PPC': SERVICES.ppc,
  'Social Media': SERVICES.social,
  'Web Development': SERVICES.web,
  'Ecommerce': SERVICES.web,
  'Content': SERVICES.content,
  'Creative': SERVICES.content,
  'OOH': SERVICES.outdoor,
  'Advertising': SERVICES.outdoor,
  'PR': SERVICES.pr,
  'Branding': SERVICES.branding,
  'Email Marketing': SERVICES.email,
  'Analytics': SERVICES.analytics,
  'Healthcare': SERVICES.healthcare,
};

const SLUG_OVERRIDES: Record<string, ServiceLink> = {
  'local-seo-and-ai-for-small-businesses': SERVICES.localSeo,
  'rank-higher-google-maps-abu-dhabi': { href: '/local-seo-services-in-abu-dhabi/', anchor: 'local SEO services in Abu Dhabi' },
  'multiple-business-locations-uae': SERVICES.localSeo,
  'what-are-banner-ads': SERVICES.ppc,
  'improve-website-conversion-rates-uae': SERVICES.analytics,
  'broadcast-tv-advertising-for-millions': SERVICES.all,
  'connected-tv-advertising': SERVICES.all,
};

export function serviceLinkFor(slug: string, category: string): ServiceLink {
  const link = SLUG_OVERRIDES[slug] ?? BY_CATEGORY[category] ?? SERVICES.all;
  // A page never links to itself (the healthcare post is the healthcare landing page).
  return link.href === `/${slug}/` ? SERVICES.all : link;
}
