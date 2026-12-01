import type { Metadata } from "next";
import { OUTLETS_DATA } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = OUTLETS_DATA.find((o) => o.slug === slug);
  const name = data
    ? data.name
    : slug
        .split("-")
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(" ");
  const description =
    data?.description ||
    `Layanan laundry modern 24 jam dengan standar kualitas premium di cabang ${name}.`;

  return {
    title: `Cabang ${name}`,
    description,
    alternates: { canonical: `/outlets/${slug}` },
    openGraph: {
      title: `Cabang ${name} | SHO-SHA LAUNDRY`,
      description,
      url: `/outlets/${slug}`,
      images: data?.image_hero ? [{ url: data.image_hero }] : undefined,
    },
  };
}

export default function OutletLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
