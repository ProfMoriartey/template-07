import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Geist, JetBrains_Mono, Martian_Mono } from "next/font/google";
import A11yPanel from "~/components/A11yPanel";
import { ContactProvider } from "~/components/ContactDialog";
import JsonLd from "~/components/JsonLd";
import Navbar from "~/components/Navbar";
import { TransitionProvider } from "~/components/PageTransition";
import Preloader from "~/components/Preloader";
import SmoothScroll from "~/components/SmoothScroll";
import { services } from "~/data/services";
import { site } from "~/data/site";
import { PrefsProvider, prefsBootScript } from "~/lib/prefs";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});
const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  weight: ["400", "500"],
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description: site.description,
    siteName: site.name,
    images: [
      { url: "/opengraph-image.png", width: 1200, height: 630, alt: site.name },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = { themeColor: "#fafafa" };

// Organisation and website description for search engines
const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      knowsAbout: services.map((s) => s.title),
      sameAs: site.social.filter((s) => s.href).map((s) => s.href),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jetbrains.variable} ${martian.variable} ${geist.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the animation and readable-mode classes before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: prefsBootScript }} />
        <JsonLd data={organization} />
      </head>
      <body>
        <PrefsProvider>
          <SmoothScroll />
          <TransitionProvider>
            <ContactProvider>
              <a
                href="#main"
                className="meta bg-ink text-paper fixed top-2 left-2 z-[1000] -translate-y-[200%] px-4 py-3 focus:translate-y-0"
              >
                Skip to content
              </a>
              <Navbar />
              {children}
              <A11yPanel />
            </ContactProvider>
          </TransitionProvider>
          <Preloader />
        </PrefsProvider>
      </body>
    </html>
  );
}
