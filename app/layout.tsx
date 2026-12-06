import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/json-ld";
import FloatingWa from "@/components/ui/floating-wa";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "https://shosha-laundry.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "SHO-SHA LAUNDRY | Layanan Laundry Modern 24 Jam",
    template: "%s | SHO-SHA LAUNDRY",
  },
  description:
    "Layanan laundry modern 24 jam dengan mesin cuci komersial berstandar industri, pembayaran QRIS otomatis, dan hasil cucian bersih, higienis, serta wangi tahan lama di 10 cabang Jakarta.",
  keywords: [
    "laundry profesional",
    "laundry 24 jam",
    "laundry self service",
    "laundry drop off",
    "laundry jakarta",
    "laundry petukangan",
    "laundry radio dalam",
    "laundry kiloan",
    "self service laundry",
    "sho sha laundry",
  ],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "SHO-SHA LAUNDRY" }],
  creator: "SHO-SHA LAUNDRY",
  publisher: "SHO-SHA LAUNDRY",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: baseUrl,
    siteName: "SHO-SHA LAUNDRY",
    title: {
      default: "SHO-SHA LAUNDRY | Layanan Laundry Modern 24 Jam",
      template: "%s | SHO-SHA LAUNDRY",
    },
    description:
      "Layanan laundry modern 24 jam Self-Service dan Drop-Off dengan mesin cuci industri, pembayaran QRIS otomatis, dan sistem 1 mesin 1 pelanggan.",
    images: [
      {
        url: "/assets/logo2.webp",
        width: 1200,
        height: 1200,
        alt: "SHO-SHA LAUNDRY - Layanan Laundry Modern 24 Jam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: "SHO-SHA LAUNDRY | Layanan Laundry Modern 24 Jam",
      template: "%s | SHO-SHA LAUNDRY",
    },
    description:
      "Layanan laundry modern 24 jam Self-Service dan Drop-Off dengan mesin cuci industri dan pembayaran QRIS otomatis.",
    images: ["/assets/logo2.webp"],
  },
  verification: {
    other: {
      "facebook-domain-verification": "j0fkroeolvc6naei81c0rrbqjpsfrs",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Laundry Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <JsonLd />
        {children}
        <FloatingWa />
      </body>
    </html>
  );
}
