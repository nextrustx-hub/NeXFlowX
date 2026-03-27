import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F172A" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nextrustx.com"),
  title: {
    default: "NexTrustX Flow - O Maior Arsenal de Automação n8n | 4.300+ Workflows",
    template: "%s | NexTrustX Flow",
  },
  description: "Aceda a mais de 4.300 workflows premium n8n prontos a usar. Orquestre fluxos financeiros, crie Agentes de IA e automatize a sua infraestrutura. Operado por IAHub360 Ltd.",
  keywords: [
    "n8n", 
    "workflows", 
    "automação", 
    "AI agents", 
    "agentes de IA", 
    "no-code", 
    "workflow templates", 
    "NexTrustX", 
    "IAHub360",
    "automação empresarial",
    "integrações",
    "CRM",
    "DevOps",
    "ChatGPT",
    "OpenAI"
  ],
  authors: [{ name: "IAHub360 Ltd", url: "https://nextrustx.com" }],
  creator: "IAHub360 Ltd",
  publisher: "NexTrustX",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadata: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "mobile-web-app-capable": "yes",
  },
  icons: {
    icon: [
      { url: "/logo.jpg", sizes: "32x32", type: "image/jpeg" },
      { url: "/logo.jpg", sizes: "192x192", type: "image/jpeg" },
    ],
    apple: [
      { url: "/logo.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "NexTrustX Flow - 4.300+ Workflows Premium n8n",
    description: "O Maior Arsenal de Automação n8n. Aceda a workflows premium para agentes de IA, CRM, DevOps e muito mais.",
    url: "https://nextrustx.com",
    siteName: "NexTrustX Flow",
    type: "website",
    locale: "pt_PT",
    alternateLocale: ["pt_BR", "en_GB", "en_US"],
    images: [
      {
        url: "/logo.jpg",
        width: 2048,
        height: 2048,
        alt: "NexTrustX Flow - Biblioteca de Workflows n8n",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nextrustx",
    creator: "@nextrustx",
    title: "NexTrustX Flow - O Maior Arsenal de Automação n8n",
    description: "4.300+ Workflows Premium n8n para IA, CRM, DevOps e Mais",
    images: {
      url: "/logo.jpg",
      alt: "NexTrustX Flow Logo",
    },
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
    <html lang="pt" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0F172A] text-white overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
