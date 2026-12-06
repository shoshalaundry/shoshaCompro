import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Link Cabang & Kontak Resmi",
  description:
    "Temukan lokasi 10 cabang SHO-SHA Laundry terdekat di Jakarta, akses halaman outlet, media sosial resmi, dan layanan Customer Service WhatsApp.",
  alternates: { canonical: "/linkbranch" },
  openGraph: {
    title: "Link Cabang & Kontak Resmi | SHO-SHA LAUNDRY",
    description:
      "Daftar resmi lokasi 10 cabang SHO-SHA Laundry beserta tautan Google Maps dan kontak Customer Service.",
    url: "/linkbranch",
  },
};

export default function LinkBranchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
