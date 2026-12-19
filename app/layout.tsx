import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taza Mandi | Authentic Mandi Restaurant in Kottakkal & Tirur",
  description:
    "Taza Mandi is an authentic Mandi restaurant with branches in Kottakkal and Tirur, Keralam, serving chicken, beef, and Al-Faham preparations. All you can eat, happy-hour food, and a private dining room. Call 095448 48585 or 095265 05051.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
