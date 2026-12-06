import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ketentuan Layanan",
  description:
    "Pelajari syarat dan ketentuan penggunaan layanan laundry Self-Service 24 Jam dan Drop-Off SHO-SHA Laundry.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Ketentuan Layanan | SHO-SHA LAUNDRY",
    url: "/terms",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
