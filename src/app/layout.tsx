import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPref";
import { ogImage, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Bryce McAnany" },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: "Bryce McAnany" }],
  openGraph: {
    type: "website",
    siteName: "Bryce McAnany",
    title: site.title,
    description: site.description,
    url: "/",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [ogImage.url] },
  // Paste the Search Console HTML tag code into this env var in Vercel to verify.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#0b0b0f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gaId = site.gaId;
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        {/* Standard Google tag, placed in the head so Search Console can verify ownership through GA4. */}
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        )}
      </head>
      <body>
        <MotionProvider>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
