import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const appleSans = localFont({
  src: [
    {
      path: "../public/fonts/regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/semibold.otf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-apple-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MacBook Pro",
  description: "Explore MacBook Pro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${appleSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
