import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOWKEY | Glow, Naturally",
  description: "Premium, gentle skincare made for Indian skin.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
