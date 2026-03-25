import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OBA — Orbital Breakfast Authenticator",
  description: "Cosmic authorization required before toast. Aerospace-grade breakfast security.",
  keywords: ["toast", "satellite", "authorization", "breakfast", "cosmic", "orbital"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-starlight font-body antialiased min-h-screen">
        <div className="scan-line-overlay" />
        <div className="grid-bg noise-overlay vignette min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
