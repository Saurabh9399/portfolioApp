import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteData } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700", "800"],
});

const { meta } = siteData;

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabh-jirapure.vercel.app"),
  title: {
    default: `${meta.name} — ${meta.title}`,
    template: `%s | ${meta.name}`,
  },
  description: meta.description,
  keywords: [
    "React.js Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "TypeScript",
    "GraphQL",
    "AI-augmented development",
    "MCP Server",
    "Cursor IDE",
    "Saurabh Jirapure",
    "Portfolio",
    "Pune",
    "Software Engineer",
  ],
  authors: [{ name: meta.name }],
  creator: meta.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saurabh-jirapure.vercel.app",
    title: `${meta.name} — ${meta.title}`,
    description: meta.description,
    siteName: meta.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${meta.name} — ${meta.title}`,
    description: meta.description,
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

export const viewport: Viewport = {
  themeColor: "#04040a",
  width: "device-width",
  initialScale: 1,
  // Never disable zoom — accessibility requirement (WCAG 1.4.4 Resize Text).
  // Users with low vision must be able to pinch-zoom to 500%.
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${sora.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
