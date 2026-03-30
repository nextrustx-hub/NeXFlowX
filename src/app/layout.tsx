import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { I18nProvider } from "@/lib/i18n/context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#060B18",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nextrustx.com"),
  title: {
    default: "NexTrustX | Enterprise Automation Infrastructure & n8n Library",
    template: "%s | NexTrustX",
  },
  description:
    "The world's largest n8n automation library (+4,300 pre-built JSON templates). Workflow orchestration solutions and B2B consultancy for agencies and IT companies. Powered by IAHub360.",
  keywords: [
    "n8n templates",
    "workflow automation",
    "JSON library",
    "IAHUB360",
    "NexTrustX",
    "business automation",
    "payment orchestration",
    "enterprise automation",
    "n8n workflows",
    "IT consultancy",
    "B2B automation",
  ],
  authors: [{ name: "IAHub360 Ltd", url: "https://nextrustx.com" }],
  creator: "IAHub360 Labs",
  publisher: "IAHub360 Ltd",
  icons: {
    icon: [{ url: "/logo.jpg", sizes: "32x32", type: "image/jpeg" }],
    apple: [{ url: "/logo.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "NexTrustX | Enterprise Automation Infrastructure & n8n Library",
    description:
      "+4,300 pre-built n8n JSON templates. Workflow orchestration and B2B IT consultancy.",
    url: "https://nextrustx.com",
    siteName: "NexTrustX",
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_BR", "pt_PT", "en_GB"],
    images: [
      { url: "/logo.jpg", width: 2048, height: 2048, alt: "NexTrustX", type: "image/jpeg" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NexTrustX | Enterprise Automation Infrastructure & n8n Library",
    description: "+4,300 pre-built n8n JSON templates. Workflow orchestration & B2B consultancy.",
    images: { url: "/logo.jpg", alt: "NexTrustX Logo" },
    creator: "@iahub360",
    site: "@iahub360",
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
  alternates: {
    canonical: "https://nextrustx.com",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#060B18] text-white overflow-x-hidden`}
      >
        <I18nProvider>
          {children}
          <Toaster />
        </I18nProvider>
      </body>
    </html>
  );
}
