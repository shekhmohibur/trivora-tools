import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import InitialLoader from "@/components/InitialLoader";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://trivora.top"),

  title: {
    default: "Trivora - Modern Online Tools",
    template: "%s | Trivora",
  },

  description:
    "Modern online utility platform with QR generator, URL shortener, password generator, JSON formatter, image compressor and many more powerful developer tools.",

  keywords: [
    "online tools",
    "QR generator",
    "URL shortener",
    "password generator",
    "JSON formatter",
    "image compressor",
    "meta tag generator",
    "developer tools",
    "free tools",
    "markdown editor",
    "unit converter",
  ],

  authors: [
    {
      name: "Trivora",
    },
  ],

  creator: "Trivora",

  publisher: "Trivora",

  applicationName: "Trivora",

  category: "technology",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://trivora.top",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://trivora.top",
    siteName: "Trivora",
    title: "Trivora - Modern Online Tools",
    description:
      "Modern utility platform for developers, creators and businesses.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trivora",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Trivora - Modern Online Tools",
    description:
      "Modern utility platform for developers, creators and businesses.",

    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#020617",
};

export default function RootLayout({ children }) {

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >

      <body className="min-h-screen bg-slate-950 text-white flex flex-col overflow-x-hidden antialiased">

        {/* Adsense */}
        <script
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4636958011734698"
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Trivora",
              url: "https://trivora.top",

              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://trivora.top/tools?q={search_term_string}",
                "query-input":
                  "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Organization Schema */}
        <Script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Trivora",
              url: "https://trivora.top",
              logo: "https://trivora.top/logo.png",
            }),
          }}
        />

<InitialLoader>

  <Navbar />

  <main className="flex-1">
    {children}
  </main>

  <Footer />

</InitialLoader>

      </body>

    </html>
  );

}
