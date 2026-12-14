import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/animations/Preloader";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = "https://ljngtaguig.vercel.app";
const siteName = "LJ ng Taguig";
const siteDescription =
  "Dyter LJ Federiz's portfolio showcasing web development, UI/UX design, data analytics, SQL, and project work.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: "%s | LJ ng Taguig",
  },
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  description: siteDescription,
  keywords: [
    "LJ ng Taguig",
    "Dyter LJ",
    "Dyter LJ Federiz",
    "portfolio",
    "portfolio website",
    "web development",
    "web developer",
    "ui ux designer",
    "data analysis",
    "data science",
    "data analytics",
    "sql",
    "projects",
    "skills",
    "experiences",
  ],
  authors: [{ name: "Dyter LJ Federiz", url: siteUrl }],
  creator: "Dyter LJ Federiz",
  category: "portfolio",
  verification: {
    google: "dCvJGHn0bZM7enxFcHuXi82DlyelxmUJDwkjSj5hin0",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteUrl,
    title: "Dyter LJ Federiz Portfolio",
    description: siteDescription,
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dyter LJ Federiz Portfolio",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon/favicon-16x16.png",
    apple: "/favicon/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

const THEME_INIT_SCRIPT = `
  (() => {
    try {
      const storedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = storedTheme ? storedTheme === 'dark' : prefersDark;
      document.documentElement.classList.toggle('dark', isDark);
    } catch (error) {}
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/fonts/stylesheet.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Dyter LJ Federiz",
                  alternateName: ["Dyter LJ", "LJ ng Taguig"],
                  url: siteUrl,
                  jobTitle: "Web Developer",
                  sameAs: [siteUrl],
                  description: siteDescription,
                },
                {
                  "@type": "WebSite",
                  name: siteName,
                  url: siteUrl,
                  description: siteDescription,
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-zinc-50">
        <Preloader />
  <script
    dangerouslySetInnerHTML={{
      __html: THEME_INIT_SCRIPT,
    }}
  />

  <Analytics />

  {children}
</body>
    </html>
  );
}