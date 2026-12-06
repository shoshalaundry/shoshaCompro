import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering ditanyakan seputar layanan Self-Service 24 Jam, Drop-Off, Membership TORU dengan cashback hingga 25%, dan lokasi cabang SHO-SHA Laundry.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ | SHO-SHA LAUNDRY",
    description:
      "Pertanyaan umum seputar layanan Self-Service 24 Jam, Drop-Off, dan Membership TORU SHO-SHA Laundry.",
    url: "/faq",
  },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
