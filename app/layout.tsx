import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ChatWidget from "@/components/ChatWidget";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import { getPageMetadata } from "@/lib/seo";
import { SITEWIDE_SCHEMA } from "@/lib/schema";

const STATIC_DEFAULTS: Metadata = {
  authors: [{ name: 'Wide Wings Media' }],
  creator: 'Wide Wings Media',
  publisher: 'Wide Wings Media',
  icons: {
    icon: '/brand-wings.svg',
    shortcut: '/brand-wings.svg',
    apple: '/brand-wings.svg',
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageMetadata('home');
  // getPageMetadata may return { absolute } for titles that already carry the brand
  const homeTitle = seo.title && typeof seo.title === 'object' && 'absolute' in seo.title ? seo.title.absolute : seo.title;
  return {
    ...STATIC_DEFAULTS,
    ...seo,
    title: homeTitle
      ? { default: homeTitle as string, template: '%s | Wide Wings Media' }
      : { default: 'Wide Wings Media: Leading Digital Marketing Agency in Dubai', template: '%s | Wide Wings Media' },
    openGraph: {
      type: 'website',
      locale: 'en_AE',
      siteName: 'Wide Wings Media',
      ...seo.openGraph,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') ?? '';
  const hideChrome = pathname.startsWith('/admin') || pathname.startsWith('/leadsheet') || pathname.startsWith('/home-v4');

  return (
    <html lang="en">
      <body style={{ fontFamily: "'Calibri', 'Arial', sans-serif", background: "#0a0a1a", color: "#333333", overflowX: "hidden" }}>
        {!hideChrome && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(SITEWIDE_SCHEMA) }}
          />
        )}
        {!hideChrome && <ScrollReveal />}
        {!hideChrome && <Header />}
        {children}
        {!hideChrome && <Footer />}
        {!hideChrome && <WhatsAppButton />}
        {!hideChrome && <ChatWidget />}
        {/* Google Analytics: live site only, never on admin/leadsheet */}
        {!hideChrome && process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
