import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bel-Air Residences",
  description: "A polished residential web experience for Bel-Air Residences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
