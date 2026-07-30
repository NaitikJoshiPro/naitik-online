import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const site = "https://naitik.online";
const description =
  "Full-stack engineer building AI systems and fintech platforms. Sole engineer on a multi-tenant trade-credit platform. Shipped systems that recovered $2M+ across 86,000+ cases.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Naitik Joshi, Full-Stack Engineer",
  description,
  keywords: [
    "Naitik Joshi",
    "full-stack engineer",
    "AI systems",
    "fintech",
    "Next.js",
    "RAG",
    "LLM orchestration",
  ],
  authors: [{ name: "Naitik Joshi", url: site }],
  alternates: { canonical: site },
  openGraph: {
    type: "website",
    url: site,
    title: "Naitik Joshi, Full-Stack Engineer",
    description,
    siteName: "naitik.online",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naitik Joshi, Full-Stack Engineer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The inline script below stamps a class onto <html> before hydration, so
    // React is told not to flag the resulting className mismatch.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/*
          Flags motion synchronously before first paint so entrance states can
          be authored in CSS. Without JS, or with reduced motion, the flag is
          absent and everything renders in its resolved state.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion')}}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
