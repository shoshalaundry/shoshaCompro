import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Pelajari bagaimana SHO-SHA Laundry mengumpulkan, menggunakan, dan melindungi informasi pribadi pelanggan.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Kebijakan Privasi | SHO-SHA LAUNDRY",
    url: "/privacy",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
