"use client";

import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { CheckCircle2, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandName } from "@/components/ui/brand-name";
import Gallery from "@/components/layouts/gallery";
import Cta from "@/components/layouts/cta";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

const timeline = [
  {
    year: "2011",
    title: "Berdiri",
    desc: "SHO-SHA LAUNDRY didirikan dengan 1 outlet pertama.",
  },
  {
    year: "2015",
    title: "Ekspansi",
    desc: "Berkembang menjadi 5 outlet di Jakarta.",
  },
  {
    year: "2020",
    title: "11+ Outlet",
    desc: "Beroperasi di berbagai lokasi strategis.",
  },
  {
    year: "2025",
    title: "Layanan Modern 24 Jam",
    desc: "Integrasi pembayaran QRIS otomatis dan sistem membership digital di seluruh cabang.",
  },
];

function AnimatedNumber({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { damping: 50, stiffness: 100 });

  useEffect(() => {
    motionVal.set(value);
  }, [motionVal, value]);

  useEffect(() => {
    return spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Intl.NumberFormat("id-ID").format(
          Math.floor(v)
        )}${suffix}`;
      }
    });
  }, [spring, prefix, suffix]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* ═══ HERO SECTION ═══ */}
      <section
        ref={heroRef}
        className="relative min-h-screen pt-24 pb-0 overflow-hidden bg-[#0A192F]"
      >
        <motion.div
          style={{ y: heroParallaxY }}
          className="absolute inset-0 z-0"
        >
          <Image
            src="/mesin/mesin_rdlama1.webp"
            alt="SHO SHA Laundry"
            fill
            sizes="100vw"
            className="object-cover opacity-15"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#0A192F]/80 z-0" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full h-full min-h-[calc(100vh-6rem)]">
          <div className="grid lg:grid-cols-2 gap-12 h-full min-h-[calc(100vh-6rem)]">
            <div className="text-center lg:text-left flex flex-col justify-center pb-12">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-6"
              >
                <BrandName
                  className="text-white"
                  sizeClassName="text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                  subtitleClassName="text-white text-[10px] sm:text-lg md:text-xl mt-1 tracking-[0.4em] sm:tracking-[0.55em]"
                />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 mt-8 mb-10 leading-relaxed"
              >
                Layanan laundry profesional dengan standar premium untuk pakaian
                Anda.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
              >
                <Button
                  size="lg"
                  className="rounded-sm bg-[#FFD400] text-[#0A192F] hover:bg-[#FFB703] font-bold h-14 px-10 text-base shadow-none"
                  asChild
                >
                  <a href="#gallery">Lihat Galeri</a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-sm border border-white/20 !bg-transparent text-white hover:!bg-white hover:!text-[#0A192F] h-14 px-10 text-base shadow-none"
                  asChild
                >
                  <a
                    href={buildWaUrl(CONTACT_CONFIG.WA_ADMIN)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hubungi Kami
                  </a>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="hidden lg:flex items-end justify-center relative h-full"
            >
              <Image
                src="/hero/hero1.webp"
                alt="Brand Ambassador"
                width={640}
                height={800}
                priority
                sizes="(min-width: 1024px) 50vw, 1px"
                className="h-[90%] max-h-[90vh] w-auto object-contain object-bottom scale-[1.25] origin-bottom drop-shadow-[0_20px_60px_rgba(255,212,0,0.12)] z-10 pointer-events-none"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ KEPEMIMPINAN / CEO ═══ */}
      <section className="py-24 px-6 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn>
            <div className="relative aspect-[4/5] max-w-sm mx-auto md:mx-0 overflow-hidden bg-gray-100">
              <Image
                src="/founder/yesi.webp"
                alt="Yesi Elfira"
                fill
                sizes="(max-width: 768px) 100vw, 384px"
                loading="lazy"
                className="object-cover object-top"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="flex flex-col justify-center">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Kepemimpinan
            </h2>
            <h3 className="text-3xl md:text-5xl font-black text-[#0A192F] mb-6 leading-tight">
              Menetapkan Standar Premium
            </h3>
            <div className="w-12 h-1 bg-[#FFD400] mb-8" />
            <blockquote className="border-l-4 border-gray-200 pl-6 mb-8">
              <p className="text-xl md:text-2xl text-gray-500 italic leading-relaxed">
                &ldquo;Rahasia keberhasilan kami selama 15 tahun bukan hanya
                pada mesin-mesin canggih, melainkan pada komitmen kontrol
                kualitas yang konsisten dan pelayanan terbaik bagi setiap
                pelanggan kami.&rdquo;
              </p>
            </blockquote>
            <div>
              <h4 className="text-xl font-black text-[#0A192F]">Yesi Elfira</h4>
              <p className="text-sm font-bold text-[#FFD400] uppercase tracking-wider mb-4">
                Founder &amp; CEO SHO-SHA
              </p>
              <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                Ahli operasional dan quality control dengan track record
                membangun belasan outlet unggulan.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ TENTANG KAMI ═══ */}
      <section className="py-24 px-6 bg-gray-50 border-b border-gray-100">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Tentang Kami
            </h2>
            <h3 className="text-3xl md:text-4xl font-black text-[#0A192F] mb-6 leading-tight">
              Berbekal pengalaman lebih dari 15 tahun di dunia laundry.
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              SHO SHA hadir sebagai solusi kebutuhan masyarakat akan laundry
              modern yang berkualitas. Kami mengintegrasikan teknologi
              pembayaran otomatis (QRIS) dan mesin cuci industri terbaik untuk
              memastikan pakaian pelanggan bersih sempurna.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Dikelola oleh tim profesional dan ahli.",
                "Teknologi modern untuk operasional 24 jam.",
                "Sistem pencucian 1 mesin 1 pelanggan yang higienis.",
                "SOP ketat yang menjamin kualitas unggul.",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FFD400] shrink-0 mt-0.5" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="rounded-sm border-[#0A192F] text-[#0A192F] hover:bg-[#0A192F] hover:text-white transition-colors h-12 px-6 shadow-none"
              asChild
            >
              <Link href="/linkbranch">Lihat Cabang Kami</Link>
            </Button>
          </FadeIn>

          <FadeIn delay={0.2} className="relative">
            <div className="aspect-[4/3] rounded-sm overflow-hidden relative shadow-xl">
              <Image
                src="/assets/team.webp"
                alt="Tim SHO SHA"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -left-2 sm:-bottom-6 sm:-left-6 bg-[#0A192F] text-white p-3.5 sm:p-6 rounded-sm shadow-2xl border border-[#FFD400]/20">
              <Shield className="w-4 h-4 sm:w-6 sm:h-6 text-[#FFD400] mb-1.5 sm:mb-3" />
              <div className="text-xl sm:text-3xl font-black mb-0.5 sm:mb-1">
                <AnimatedNumber value={2000} suffix="+" />
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-wide">
                Pelanggan Puas
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ VISI & MISI ═══ */}
      <section className="py-24 px-6 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-16">
          <FadeIn>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Visi Kami
            </h2>
            <p className="text-2xl md:text-3xl font-black text-[#0A192F] leading-tight">
              Menjadi jaringan laundry modern terkemuka di Indonesia yang
              menghadirkan standar kebersihan, kecepatan, dan kenyamanan terbaik
              bagi masyarakat.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Misi Kami
            </h2>
            <p className="text-xl md:text-2xl font-bold text-gray-700 leading-relaxed">
              Memberikan layanan laundry 24 jam yang higienis, praktis dengan
              teknologi digital, dan mudah dijangkau dengan dukungan operasional
              penuh dari tim profesional.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══ PERJALANAN KAMI (TIMELINE) ═══ */}
      <section className="relative py-24 px-6 bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
          <span className="text-[25vw] md:text-[22vw] lg:text-[20vw] font-black text-gray-900 opacity-[0.03] whitespace-nowrap leading-none tracking-tighter">
            SHO-SHA
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <FadeIn className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Perjalanan Kami
            </h2>
            <h3 className="text-3xl md:text-4xl font-black text-[#0A192F]">
              15+ Tahun Membangun Kepercayaan
            </h3>
          </FadeIn>

          <div className="relative border-l-2 border-gray-200 ml-4">
            {timeline.map((item, idx) => (
              <FadeIn
                key={item.year}
                delay={0.1 * idx}
                className="mb-12 relative pl-8"
              >
                <div className="absolute w-4 h-4 bg-[#FFD400] rounded-none -left-[9px] top-1 border-2 border-white shadow-sm" />
                <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-200 hover:border-[#FFD400]/50 transition-colors">
                  <span className="text-[#0A192F] font-black text-xl mb-1 block">
                    {item.year}
                  </span>
                  <h4 className="text-lg font-bold text-[#0A192F] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Cta />
      <Gallery />
    </div>
  );
}
