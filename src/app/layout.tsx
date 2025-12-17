import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZAITUN - Perkebunan Kelapa Sawit Profesional | Musi Banyuasin",
  description: "ZAITUN adalah perusahaan perkebunan kelapa sawit profesional di Musi Banyuasin, Sumatera Selatan. Menyediakan produk berkualitas tinggi dengan praktik pertanian berkelanjutan.",
  keywords: ["ZAITUN", "kelapa sawit", "perkebunan", "Musi Banyuasin", "Sumatera Selatan", "pertanian berkelanjutan", "minyak sawit", "agribisnis"],
  authors: [{ name: "ZAITUN Team" }],
  icons: {
    icon: "/zaitun-logo.png",
  },
  openGraph: {
    title: "ZAITUN - Perkebunan Kelapa Sawit Profesional",
    description: "Produsen kelapa sawit terkemuka dengan kualitas premium dan praktik berkelanjutan di Musi Banyuasin, Sumatera Selatan",
    url: "https://zaitun-palmoil.com",
    siteName: "ZAITUN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAITUN - Perkebunan Kelapa Sawit Profesional",
    description: "Produsen kelapa sawit terkemuka dengan kualitas premium dan praktik berkelanjutan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="3d3hnbk3gp3jk1tsibv72sdt3if5tg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
