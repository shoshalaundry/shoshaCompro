"use client";

import { useEffect, useState, use } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import "leaflet/dist/leaflet.css";
import {
  Instagram,
  MapPin,
  Clock,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { OUTLETS_DATA, buildWaUrl } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

function TikTokIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
    </svg>
  );
}

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

export default function OutletPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const data = OUTLETS_DATA.find((o) => o.slug === slug);

  const [markerIcon, setMarkerIcon] = useState<any>(null);

  useEffect(() => {
    import("leaflet").then((L) => {
      const icon = new L.Icon({
        iconUrl: "/assets/point.gif",
        iconSize: [60, 60],
        iconAnchor: [30, 45],
      });
      setMarkerIcon(icon);
    });
  }, []);

  if (!data || !data.hasCustomPage) {
    return notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#0A192F] font-sans">
      {/* ═══ HERO ═══ */}
      <section className="relative h-[55vh] min-h-[440px] w-full bg-[#0A192F] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('${data.image_hero}')` }}
          />
          <div className="absolute inset-0 bg-[#0A192F]/80" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center px-6 text-center pt-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6">
            Cabang <span className="text-[#FFD400]">{data.name}</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg text-gray-300 font-normal">
            {data.description}
          </p>
        </div>
      </section>

      {/* ═══ CONTENT ═══ */}
      <section className="py-24 px-6 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start">
            {/* LEFT: Info & Gallery */}
            <div className="lg:col-span-8 space-y-16">
              <div>
                <h2 className="text-3xl font-black text-[#0A192F] mb-6 flex items-center gap-4">
                  <span className="w-12 h-1 bg-[#FFD400]" />
                  Profil Outlet
                </h2>
                <div className="prose prose-lg text-gray-600 max-w-none">
                  <p className="whitespace-pre-line leading-relaxed">
                    {data.profile_description
                      .split(/(\*\*.*?\*\*)/g)
                      .map((part, idx) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong
                            key={idx}
                            className="font-bold text-[#0A192F]"
                          >
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0A192F] mb-6 uppercase tracking-wider">
                  Galeri Outlet
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {data.gallery.map((img, i) => (
                    <div
                      key={i}
                      className={`relative overflow-hidden rounded-sm border border-gray-200 bg-gray-100 ${
                        i === 0
                          ? "col-span-2 aspect-[21/9]"
                          : "aspect-[3/4]"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${data.name} Gallery ${i + 1}`}
                        fill
                        sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
                        loading={i === 0 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Map & Contact */}
            <div className="lg:col-span-4 sticky top-24 space-y-8">
              {/* Map Block */}
              <div className="border border-gray-200 bg-gray-50 p-3 rounded-sm h-[380px]">
                <div className="w-full h-full bg-gray-200 relative z-0">
                  {markerIcon ? (
                    <MapContainer
                      center={data.coordinates}
                      zoom={16}
                      scrollWheelZoom={true}
                      style={{ height: "100%", width: "100%", zIndex: 0 }}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={data.coordinates} icon={markerIcon}>
                        <Popup className="rounded-sm">
                          <div className="p-1 text-center">
                            <p className="font-bold text-[#0A192F] mb-1">
                              SHO-SHA LAUNDRY
                            </p>
                            <p className="text-xs font-extrabold uppercase text-[#FFD400]">
                              {data.name}
                            </p>
                          </div>
                        </Popup>
                      </Marker>
                    </MapContainer>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                      Memuat Peta...
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Info Box */}
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm">
                <h3 className="text-lg font-bold text-[#0A192F] mb-6 uppercase tracking-wider">
                  Informasi Kontak
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 text-gray-400">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#0A192F] mb-1">
                        Alamat
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {data.address}
                      </p>
                    </div>
                  </div>

                  {data.staff_hours && data.staff_hours.trim() !== "" && (
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 text-gray-400">
                        <Clock size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0A192F] mb-1">
                          Jam Operasional Karyawan
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                          {data.staff_hours}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="h-px bg-gray-200" />

                  {(() => {
                    const hasInstagram = Boolean(
                      data.instagram &&
                        data.instagram.trim() !== "" &&
                        data.instagram.trim() !== "#"
                    );
                    const hasTiktok = Boolean(
                      data.tiktok &&
                        data.tiktok.trim() !== "" &&
                        data.tiktok.trim() !== "#"
                    );
                    if (!hasInstagram && !hasTiktok) return null;

                    return (
                      <div
                        className={`grid gap-3 ${
                          hasInstagram && hasTiktok ? "grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {hasInstagram && (
                          <a
                            href={data.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white border border-gray-200 hover:border-[#0A192F] transition-colors rounded-sm"
                          >
                            <Instagram size={20} className="text-[#0A192F]" />
                            <span className="text-xs font-bold text-[#0A192F]">
                              Instagram
                            </span>
                          </a>
                        )}
                        {hasTiktok && (
                          <a
                            href={data.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center gap-2 p-4 bg-white border border-gray-200 hover:border-[#0A192F] transition-colors rounded-sm"
                          >
                            <TikTokIcon className="w-5 h-5 text-[#0A192F]" />
                            <span className="text-xs font-bold text-[#0A192F]">
                              TikTok
                            </span>
                          </a>
                        )}
                      </div>
                    );
                  })()}

                  {data.maps_link && data.maps_link !== "#" && (
                    <Button
                      variant="outline"
                      className="w-full h-11 rounded-sm font-bold border-gray-300 bg-white text-[#0A192F] hover:!bg-[#0A192F] hover:!text-white hover:border-[#0A192F] transition-colors"
                      asChild
                    >
                      <a
                        href={data.maps_link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Buka di Google Maps
                      </a>
                    </Button>
                  )}

                  {data.whatsapp && data.whatsapp.trim() !== "" && (
                    <Button
                      className="w-full h-12 rounded-sm font-bold bg-[#FFD400] text-[#0A192F] hover:bg-[#FFB703]"
                      asChild
                    >
                      <a
                        href={buildWaUrl(
                          data.whatsapp,
                          `Halo Sho-Sha Laundry Cabang ${data.name}!`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Hubungi Outlet
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
