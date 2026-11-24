'use client';

// Google Analytics 4 for wide-wings.ae (property "wide-wings.ae", stream
// G-T7R3YW7F1D). Page views come from GA4's enhanced measurement, which also
// counts client-side navigations. On top of that we send lead events:
//   generate_lead   contact form sent (fired from app/contact/page.tsx)
//   phone_click     any tel: link
//   whatsapp_click  any wa.me / WhatsApp link
//   email_click     any mailto: link
// Mark these as key events in GA4 (Admin › Events) to count them as conversions.
import { useEffect } from 'react';
import Script from 'next/script';

export const GA_MEASUREMENT_ID = 'G-T7R3YW7F1D';

type Gtag = (command: 'event' | 'config' | 'js', target: string | Date, params?: Record<string, unknown>) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag('event', name, { page_path: window.location.pathname, ...params });
}

export default function Analytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) trackEvent('phone_click', { link_url: href });
      else if (/wa\.me|whatsapp\.com/i.test(href)) trackEvent('whatsapp_click', { link_url: href });
      else if (href.startsWith('mailto:')) trackEvent('email_click', { link_url: href });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
