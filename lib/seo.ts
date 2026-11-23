import type { Metadata } from 'next';
import { store, type SeoData } from './admin/store';
import { getSeoOverride } from './admin/seo-kv';

// Matches the canonical URL base already hardcoded in lib/admin/store.ts's makeSeo().
export const SITE_URL = 'https://wide-wings.ae';

// Client-supplied meta titles without the brand name that must not get the
// layout's " | Wide Wings Media" suffix (Oct 2026 copy docs).
const EXACT_TITLE_PAGES = new Set(['web-app-development', 'ooh-advertising']);

// Resolves the SEO data for a page: an admin-saved override (Vercel KV) takes
// priority, falling back to the hardcoded defaults in lib/admin/store.ts.
export async function resolveSeoData(pageId: string): Promise<SeoData | undefined> {
  const override = await getSeoOverride(pageId);
  if (override) return override;
  return store.seo.get(pageId);
}

// Builds a Next.js Metadata object from resolved SEO data. Pass a pageId that
// matches an entry in lib/admin/store.ts (static pages) or `blog-<slug>`.
export async function getPageMetadata(pageId: string): Promise<Metadata> {
  const seo = await resolveSeoData(pageId);
  if (!seo) return {};
  return seoDataToMetadata(seo);
}

// Google shows roughly 60 characters of a title. When the layout's brand
// suffix would push a title past that, the title is used on its own instead.
const BRAND_SUFFIX = ' | Wide Wings Media';
const MAX_TITLE_LENGTH = 60;

// Canonical URLs always point at the live domain. An override saved in the
// admin SEO Manager while the site was on a preview domain (e.g.
// wwm-mu.vercel.app) is rewritten to https://wide-wings.ae with the same path.
function liveCanonical(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url, SITE_URL);
    return `${SITE_URL}${u.pathname}`;
  } catch {
    return undefined;
  }
}

export function seoDataToMetadata(seo: SeoData): Metadata {
  const canonical = liveCanonical(seo.canonicalUrl);
  const keywords = [seo.focusKeyword, ...(seo.secondaryKeywords ? seo.secondaryKeywords.split(',').map(k => k.trim()) : [])]
    .filter(Boolean) as string[];

  return {
    // The root layout appends " | Wide Wings Media" to every title. Titles that
    // already carry the brand, or were specified word-for-word by the client,
    // are used as-is so the brand isn't doubled.
    title: seo.metaTitle
      ? (/wide wings/i.test(seo.metaTitle) || EXACT_TITLE_PAGES.has(seo.pageId)
        || seo.metaTitle.length + BRAND_SUFFIX.length > MAX_TITLE_LENGTH
        ? { absolute: seo.metaTitle }
        : seo.metaTitle)
      : undefined,
    description: seo.metaDescription || undefined,
    keywords: keywords.length ? keywords : undefined,
    alternates: canonical ? { canonical } : undefined,
    robots: { index: !seo.noindex, follow: !seo.nofollow },
    openGraph: {
      title: seo.ogTitle || seo.metaTitle || undefined,
      description: seo.ogDescription || seo.metaDescription || undefined,
      url: canonical,
      type: 'website',
      images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
    },
    twitter: {
      card: seo.twitterCard || 'summary_large_image',
      title: seo.ogTitle || seo.metaTitle || undefined,
      description: seo.ogDescription || seo.metaDescription || undefined,
      images: seo.ogImage ? [seo.ogImage] : undefined,
    },
  };
}

// Metadata for pages that are not managed in the SEO Manager (e.g. case
// studies). Gives them their own canonical and og:url; without these they
// inherit the home page's canonical from the root layout.
export function staticPageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: title.length + BRAND_SUFFIX.length > MAX_TITLE_LENGTH ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
  };
}
