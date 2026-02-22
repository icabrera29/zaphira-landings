import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zaphira Bebes - Próximamente",
  description: "Zaphira Bebes - Tu tienda online de ropa para bebés. Sitio web disponible pronto.",
  icons: {
    icon: '/imgs/favicon.ico',
    apple: '/imgs/favicon.ico',
  },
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
