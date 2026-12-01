"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

interface GalleryProps {
  variant?: "gradient" | "default";
  className?: string;
}

const images = [
  { src: "/outlets/rd_lama.jpg", alt: "Outlet modern SHO SHA", span: "row-span-2" },
  { src: "/mesin/mesin_rdlama2.webp", alt: "Mesin cuci industri" },
  { src: "/gallery/galeri8.webp", alt: "Tim profesional", span: "md:col-span-2" },
  { src: "/gallery/galeri2.webp", alt: "Hasil cucian rapi", span: "col-span-2 md:col-span-1" },
  { src: "/gallery/galeri5.webp", alt: "Pelayanan terbaik", span: "md:row-span-2" },
  { src: "/mesin/mesin_pahlawan2.webp", alt: "Area packing premium", span: "row-span-2 md:row-span-1" },
  { src: "/mesin/mesin_ptk.webp", alt: "Interior outlet bersih", span: "md:col-span-2" },
  { src: "/gallery/galeri1.webp", alt: "Quality control pakaian", span: "col-span-2 md:col-span-1" },
];

export default function Gallery({
  variant = "gradient",
  className = "",
}: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);

  const open = useCallback((i: number) => {
    setIndex(i);
    setZoom(false);
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    setZoom(false);
  }, []);

  const next = useCallback(() => {
    setIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return (prevIndex + 1) % images.length;
    });
    setZoom(false);
  }, []);

  const prev = useCallback(() => {
    setIndex((prevIndex) => {
      if (prevIndex === null) return null;
      return (prevIndex - 1 + images.length) % images.length;
    });
    setZoom(false);
  }, []);

  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [index, close, next, prev]);

  return (
    <section
      className={`px-6 py-28 ${variant === "gradient" ? "bg-white" : ""} ${className}`}
      id="gallery"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Gallery
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl text-[#0A192F]">
            Lihat lebih dekat.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Lihat aktivitas, outlet modern, dan kualitas layanan laundry kami.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              onClick={() => open(i)}
              whileHover={{ scale: 1.03 }}
              className={`group relative cursor-pointer overflow-hidden rounded-sm ${img.span ?? ""}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-medium text-white">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-lg"
              onClick={close}
            />

            <div className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 text-white bg-black/40 px-3 py-1 rounded-full text-sm">
              {index + 1} / {images.length}
            </div>

            <button
              onClick={close}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-50 text-white"
              aria-label="Tutup galeri"
            >
              <X size={30} />
            </button>

            <button
              onClick={prev}
              className="absolute left-2 md:left-6 z-50 text-white bg-black/40 p-2 md:p-3 rounded-full hover:bg-black/60 transition"
              aria-label="Gambar sebelumnya"
            >
              <ChevronLeft size={28} />
            </button>

            <motion.div
              key={images[index].src}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-[92vw] md:w-[70vw] lg:w-[60vw] max-w-[900px] aspect-[16/10] overflow-hidden"
            >
              <motion.div
                animate={{ scale: zoom ? 1.8 : 1 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="w-full h-full"
              >
                <Image
                  src={images[index].src}
                  alt={images[index].alt}
                  fill
                  priority
                  sizes="80vw"
                  className="object-contain rounded-sm"
                />
              </motion.div>
            </motion.div>

            <button
              onClick={next}
              className="absolute right-2 md:right-6 z-50 text-white bg-black/40 p-2 md:p-3 rounded-full hover:bg-black/60 transition"
              aria-label="Gambar selanjutnya"
            >
              <ChevronRight size={28} />
            </button>

            <button
              onClick={() => setZoom(!zoom)}
              className="absolute bottom-6 left-6 z-50 text-white bg-black/40 p-3 rounded-full hover:bg-black/60 transition cursor-pointer"
              aria-label="Perbesar / perkecil"
            >
              {zoom ? <ZoomOut size={24} /> : <ZoomIn size={24} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
