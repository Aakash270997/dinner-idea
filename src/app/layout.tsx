import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Little Invitation 🍽️",
  description: "A frontend developer's creative way of asking a friend to dinner.",
  keywords: ["invitation", "dinner", "developer", "creative"],
  openGraph: {
    title: "A Little Invitation 🍽️",
    description: "Something a developer built instead of sending a boring message.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#080810",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#2e2e50] text-white`}>
        {children}
      </body>
    </html>
  );
}
