import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Layanan laundry modern 24 jam dengan mesin cuci komersial berstandar industri, pembayaran QRIS otomatis, dan hasil cucian bersih, higienis, serta wangi tahan lama.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SHO-SHA LAUNDRY | Layanan Laundry Modern 24 Jam",
    description:
      "Layanan laundry modern 24 jam Self-Service dan Drop-Off dengan mesin cuci industri dan pembayaran QRIS otomatis.",
    url: "/",
  },
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
