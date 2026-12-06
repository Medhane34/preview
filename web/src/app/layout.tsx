import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";

import { Providers } from "@/components/providers";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Placeholder origin — swap for the real domain before launch.
export const metadata: Metadata = {
  metadataBase: new URL("https://grandkubi.example.com"),
  title: {
    default: "Grand Kubi — Turkish Restaurant in Addis Ababa",
    template: "%s · Grand Kubi",
  },
  description:
    "Charcoal-grilled Turkish cooking, meze made fresh each morning, and a table long enough for everyone you brought. Bole, Addis Ababa.",
  openGraph: {
    title: "Grand Kubi — Turkish Restaurant in Addis Ababa",
    description:
      "Charcoal-grilled Turkish cooking, meze made fresh each morning, and a table long enough for everyone you brought.",
    type: "website",
    locale: "en_ET",
    siteName: "Grand Kubi",
  },
  robots: { index: false, follow: false }, // preview build with placeholder content
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
