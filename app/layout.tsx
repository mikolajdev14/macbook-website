import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const appleSans = localFont({
  src: [
    { path: "../public/fonts/thin.otf", weight: "100", style: "normal" },
    { path: "../public/fonts/ultralight.otf", weight: "200", style: "normal" },
    { path: "../public/fonts/light.otf", weight: "300", style: "normal" },
    { path: "../public/fonts/regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/medium.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/semibold.otf", weight: "600", style: "normal" },
    { path: "../public/fonts/bold.otf", weight: "700", style: "normal" },
    { path: "../public/fonts/black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-apple-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MacBook Pro",
  description:
    "MacBook Pro with the M4 family of chips. Liquid Retina XDR display, up to 24 hours of battery life, and Apple Intelligence built in.",
};

export const viewport: Viewport = {
  themeColor: "#060607",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${appleSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <div className="grain-layer" aria-hidden="true" />
      </body>
    </html>
  );
}
