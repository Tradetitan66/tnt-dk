import type { Metadata } from "next";
import { Funnel_Sans } from "next/font/google";
import "./globals.css";

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
});

export const metadata: Metadata = {
  title: "TNT Apple Energy | Ignite Your Power",
  description: "Electrolytes • Caffeine • Maximum Impact",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${funnelSans.variable}`}>
      <body className="font-sans antialiased text-white">{children}</body>
    </html>
  );
}
