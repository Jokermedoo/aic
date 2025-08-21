import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chat2Site - Convert Chat into Website Instantly",
  description: "Use our AI-powered platform to generate complete, production-ready websites simply by having a conversation.",
  // Schema.org for SEO
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Chat2Site",
      "operatingSystem": "WEB",
      "applicationCategory": "DeveloperApplication",
      "offers": {
        "@type": "Offer",
        "price": "9.00",
        "priceCurrency": "USD"
      },
      "description": "An AI-powered platform that converts conversations into full websites.",
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
