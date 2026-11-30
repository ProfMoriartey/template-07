import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { cn } from "~/lib/utils";
import SmoothScroll from "~/components/SmoothScroll";
import Preloader from "~/components/Preloader";
import GlobalBackground from "../components/GlobalBackground";
import { site } from "~/data/site";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Web Development",
    "UI/UX Design",
    "Full-Stack Agency",
    "Next.js",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: "/opengraph-image.png", // add this file to /public (1200×630)
        width: 1200,
        height: 630,
        alt: site.name,
      },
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(geist.variable, "font-mono", jetbrainsMono.variable)}
    >
      <body>
        <SmoothScroll>
          <Preloader />
          <GlobalBackground />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
