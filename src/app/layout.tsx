import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://deimos.ai"),
  title: {
    default: "Deimos AI | The Intelligence Layer for Tomorrow",
    template: "%s | Deimos AI",
  },
  description:
    "Deimos AI is building the future intelligence ecosystem, starting with Luna AI Hub and expanding into agents, research, APIs, enterprise solutions, creative tools, and education AI products.",
  applicationName: "Deimos AI",
  authors: [{ name: "Deimos AI" }],
  creator: "Deimos AI",
  publisher: "Deimos AI",
  keywords: [
    "Deimos AI",
    "Luna AI Hub",
    "AI assistant",
    "AI ecosystem",
    "AI agents",
    "developer APIs",
    "enterprise AI",
  ],
  openGraph: {
    title: "Deimos AI | The Intelligence Layer for Tomorrow",
    description:
      "A premium AI company and innovation hub building an ecosystem of intelligent products, beginning with Luna AI Hub.",
    url: "https://deimos.ai",
    siteName: "Deimos AI",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Deimos AI neural intelligence field",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deimos AI | The Intelligence Layer for Tomorrow",
    description:
      "Building the Future Intelligence Ecosystem, starting with Luna AI Hub.",
    images: ["/opengraph-image"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#03040a] font-sans text-white">{children}</body>
    </html>
  );
}
