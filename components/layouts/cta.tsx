"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

interface CtaProps {
  title?: string;
  description?: string;
  primaryBtnText?: string;
  secondaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnLink?: string;
}

export default function Cta({
  title = "Siap Menikmati Layanan Laundry Terbaik Hari Ini_",
  description = "Percayakan perawatan pakaian harian Anda di jaringan cabang SHO-SHA Laundry. Bersih maksimal, higienis, wangi tahan lama, dan praktis dengan teknologi modern 24 jam.",
  primaryBtnText = "Hubungi via WhatsApp",
  secondaryBtnText = "Lokasi Cabang",
  primaryBtnLink = buildWaUrl(CONTACT_CONFIG.WA_ADMIN),
  secondaryBtnLink = "/linkbranch",
}: CtaProps) {
  const isInternalSecondary = secondaryBtnLink.startsWith("/");

  return (
    <section className="relative py-32 px-6 flex items-center justify-center overflow-hidden bg-[#0A192F]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/mesin/mesin_rdlama1.webp"
          alt="CTA Background"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/90 to-[#0A192F]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight"
        >
          {title.split("_")[0]}
          {title.includes("_") && <span className="text-[#FFD400]">_</span>}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto rounded-none bg-white text-[#0A192F] hover:bg-gray-100 font-bold h-14 px-8 text-base shadow-none transition-colors"
            asChild
          >
            <a href={primaryBtnLink} target="_blank" rel="noopener noreferrer">
              {primaryBtnText}
            </a>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto rounded-none border border-white/30 bg-transparent text-white hover:bg-white/10 font-bold h-14 px-8 text-base shadow-none transition-colors"
            asChild
          >
            {isInternalSecondary ? (
              <Link href={secondaryBtnLink}>{secondaryBtnText}</Link>
            ) : (
              <a href={secondaryBtnLink}>{secondaryBtnText}</a>
            )}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
