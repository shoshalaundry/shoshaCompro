import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Pelajari lebih lanjut tentang SHO-SHA Laundry, visi, misi, dan pengalaman lebih dari 15 tahun dalam menghadirkan layanan laundry modern 24 jam sejak 2011.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Tentang Kami | SHO-SHA LAUNDRY",
    description:
      "Pelajari lebih lanjut tentang SHO-SHA Laundry, visi, misi, dan perjalanan kami sejak 2011.",
    url: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
