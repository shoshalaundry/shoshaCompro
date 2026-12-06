"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Droplets,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Shield,
  ShieldCheck,
  Building2,
  Clock,
  Award,
  Smartphone,
  Users,
  Wrench,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/layouts/gallery";
import Cta from "@/components/layouts/cta";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

/* ═══════════════════════════════════════════
   DATA ARRAYS
   ═══════════════════════════════════════════ */

const services = [
  {
    icon: Sparkles,
    title: "Self-Service Laundry",
    desc: "Kemudahan mencuci dan mengeringkan pakaian sendiri dengan harga hemat dan mesin siap pakai 24 Jam.",
  },
  {
    icon: Droplets,
    title: "Drop-Off Laundry",
    desc: "Tidak punya waktu? Cukup serahkan pakaian Anda, dan tim profesional kami akan mengurus semuanya.",
  },
  {
    icon: CreditCard,
    title: "Membership Exclusive",
    desc: "Jadilah pelanggan setia dan nikmati berbagai keuntungan eksklusif, akumulasi poin, serta penawaran menarik.",
  },
];

const keunggulanList = [
  {
    icon: Award,
    title: "MESIN INDUSTRI TOP TIER",
    desc: "Menggunakan mesin cuci dan pengering komersial kapasitas besar dengan kualitas terbaik.",
  },
  {
    icon: Clock,
    title: "OPERASIONAL 24 JAM",
    desc: "Outlet self-service beroperasi 24 jam nonstop setiap hari menyesuaikan jadwal Anda.",
  },
  {
    icon: Smartphone,
    title: "PEMBAYARAN QRIS OTOMATIS",
    desc: "Sistem pembayaran digital terintegrasi QRIS yang praktis, cepat, dan tanpa repot uang tunai.",
  },
  {
    icon: ShieldCheck,
    title: "1 MESIN 1 PELANGGAN",
    desc: "Jaminan higienitas penuh karena pakaian Anda tidak pernah dicampur dengan pelanggan lain.",
  },
  {
    icon: Sparkles,
    title: "DETERJEN & PARFUM PREMIUM",
    desc: "Menggunakan deterjen ramah lingkungan dan parfum laundry grade A yang wangi tahan lama.",
  },
  {
    icon: Users,
    title: "TIM PROFESIONAL",
    desc: "Dikelola oleh orang-orang terbaik yang sudah berpengalaman dan terlatih dengan SOP ketat.",
  },
  {
    icon: Wrench,
    title: "PERAWATAN MESIN RUTIN",
    desc: "Memiliki tim teknisi dan sparepart mandiri untuk menjaga kebersihan serta performa mesin.",
  },
  {
    icon: Building2,
    title: "PENGALAMAN 15+ TAHUN",
    desc: "Sudah berpengalaman lebih dari 15 tahun dalam memberikan kualitas layanan laundry yang terjaga.",
  },
];

const testimonials = [
  {
    name: "Siti Rahmawati",
    role: "Pelanggan Setia",
    content:
      "Laundry 24 jam dengan hasil cucian yang sangat bersih dan wangi. Mesin cuci industri yang digunakan membuat pakaian tidak gampang rusak. Sangat recommended!",
    rating: 5,
  },
  {
    name: "Dewi Kartika",
    role: "Pelanggan Setia",
    content:
      "Saya sudah mencuci di SHO-SHA hampir 3 tahun dan selalu puas dengan hasilnya. Pembayaran pakai QRIS sangat praktis, tempatnya bersih dan nyaman.",
    rating: 5,
  },
  {
    name: "Rina Sari",
    role: "Pelanggan Drop-Off",
    content:
      "Layanan Drop-Off di SHO-SHA sangat membantu di saat sibuk. Pakaian selalu bersih, lipatannya rapi, wanginya tahan lama, dan selesai tepat waktu.",
    rating: 5,
  },
];

/* ═══════════════════════════════════════════
   HELPER COMPONENTS
   ═══════════════════════════════════════════ */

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
  const spring = useSpring(motionVal, { damping: 40, stiffness: 120 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) motionVal.set(value);
  }, [isInView, motionVal, value]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent =
          prefix + Math.round(v).toLocaleString("id-ID") + suffix;
      }
    });
    return unsub;
  }, [spring, suffix, prefix]);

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

/* ═══════════════════════════════════════════
   MAIN HOME PAGE
   ═══════════════════════════════════════════ */

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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
            alt="Mesin Laundry"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#0A192F]/80 z-0" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full h-full min-h-[calc(100vh-6rem)]">
          <div className="grid lg:grid-cols-2 gap-12 h-full min-h-[calc(100vh-6rem)]">
            {/* Left Content */}
            <div className="text-center lg:text-left flex flex-col justify-center pb-12">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6"
              >
                Solusi Laundry <br />
                <span className="text-[#FFD400]">Tanpa Drama.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-gray-300 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Nikmati layanan laundry nonstop 24 jam dengan teknologi modern.
                Hasil bersih maksimal, higienis, dan praktis untuk kebutuhan
                pakaian harian Anda.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="rounded-sm bg-[#FFD400] text-[#0A192F] hover:bg-[#FFB703] font-bold h-14 px-8 text-base shadow-none"
                  asChild
                >
                  <Link href="/linkbranch">
                    Lokasi Cabang
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-sm border border-white/20 !bg-transparent text-white hover:!bg-white hover:!text-[#0A192F] h-14 px-8 text-base shadow-none"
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

            {/* Right Image & Floating Badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:flex items-end justify-center relative h-full"
            >
              <Image
                src="/hero/hero2.webp"
                alt="Brand Ambassador"
                width={640}
                height={800}
                priority
                sizes="(min-width: 1024px) 50vw, 1px"
                className="h-[90%] max-h-[90vh] w-auto object-contain object-bottom scale-[1.25] origin-bottom drop-shadow-[0_20px_60px_rgba(255,212,0,0.12)] z-10 pointer-events-none"
              />

              <div className="absolute top-1/4 left-0 xl:-left-8 flex flex-col gap-4 z-20">
                <div className="bg-[#0A192F]/95 border border-[#FFD400]/20 p-4 rounded-sm text-white shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 className="w-4 h-4 text-[#FFD400]" />
                    <span className="text-xs text-gray-400 font-medium">
                      Outlet Aktif
                    </span>
                  </div>
                  <div className="text-2xl font-black">10+ Cabang</div>
                </div>
              </div>

              <div className="absolute top-1/3 right-0 xl:-right-8 flex flex-col gap-4 z-20">
                <div className="bg-[#0A192F]/95 border border-[#FFD400]/20 p-4 rounded-sm text-white shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-[#FFD400]" />
                    <span className="text-xs text-gray-400 font-medium">
                      Pengalaman
                    </span>
                  </div>
                  <div className="text-2xl font-black">15 Tahun</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ TENTANG KAMI SECTION ═══ */}
      <section className="py-24 px-6 bg-white">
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
              <Link href="/about">Detail Tentang Kami</Link>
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

      {/* ═══ SERVICES LAUNDRY 24 JAM ═══ */}
      <section className="pt-24 pb-0 px-6 bg-gray-50 border-t border-gray-100 overflow-hidden relative">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-[1fr_1fr_1.2fr] gap-12 items-center relative z-10 pb-24">
          <FadeIn className="text-center lg:text-left">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Services Laundry24Jam
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0A192F] mb-6 leading-tight">
              Solusi Cepat, Praktis, dan Terpercaya
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Kami menawarkan berbagai layanan laundry yang disesuaikan dengan
              kebutuhan Anda, dari cuci mandiri hingga layanan prioritas
              eksklusif.
            </p>
            <Button
              size="lg"
              className="rounded-sm bg-[#0A192F] text-white hover:bg-[#112240] font-bold h-14 px-8 text-base shadow-none"
              asChild
            >
              <Link href="/linkbranch">
                Lihat Cabang
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </FadeIn>

          <div className="hidden lg:block" />

          <div className="space-y-4">
            <FadeIn
              delay={0.15}
              className="lg:hidden flex justify-center -mb-4 -mt-4 overflow-hidden"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[440px] h-[420px] sm:h-[480px]">
                <Image
                  src="/hero/image1.webp"
                  alt="SHO SHA Services"
                  fill
                  sizes="(max-width: 1024px) 440px, 1px"
                  loading="lazy"
                  className="object-contain object-bottom scale-[1.2] origin-bottom"
                />
              </div>
            </FadeIn>

            {services.map((service, idx) => {
              const Icon = service.icon;
              const isFeatured = idx === 0;
              return (
                <FadeIn key={service.title} delay={0.1 * idx}>
                  <div
                    className={`relative z-10 p-6 md:p-8 rounded-sm border transition-all duration-300 shadow-sm hover:shadow-md flex items-start gap-5 ${isFeatured
                      ? "bg-[#0A192F] border-transparent text-white"
                      : "bg-white border-gray-200 hover:border-[#FFD400]/50"
                      }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-sm flex items-center justify-center shrink-0 ${isFeatured
                        ? "bg-[#FFD400] text-[#0A192F]"
                        : "bg-[#0A192F] text-[#FFD400]"
                        }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4
                        className={`text-xl font-bold mb-2 ${isFeatured ? "text-white" : "text-[#0A192F]"
                          }`}
                      >
                        {service.title}
                      </h4>
                      <p
                        className={`text-sm leading-relaxed ${isFeatured ? "text-gray-300" : "text-gray-600"
                          }`}
                      >
                        {service.desc}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        <FadeIn
          delay={0.2}
          className="hidden lg:block absolute bottom-0 left-[48%] -translate-x-1/2 w-[450px] h-[95%] z-0 pointer-events-none"
        >
          <Image
            src="/hero/image1.webp"
            alt="SHO SHA Services"
            fill
            sizes="450px"
            loading="lazy"
            className="object-contain object-bottom scale-[1.1] origin-bottom"
          />
        </FadeIn>
      </section>

      {/* ═══ 8 KEUNGGULAN LAYANAN SHO-SHA ═══ */}
      <section className="py-24 px-6 bg-white">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Standar Kualitas
            </h2>
            <h3 className="text-3xl md:text-4xl font-black text-[#0A192F] mb-6">
              8 KEUNGGULAN LAYANAN{" "}
              <span className="font-extrabold text-[#FF7A00] italic leading-tight">
                SHO-SHA
              </span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Layanan laundry modern dengan standar operasional yang telah
              teruji selama lebih dari 15 tahun untuk kenyamanan Anda.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keunggulanList.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={0.1 * idx}>
                  <div className="group relative overflow-hidden bg-gray-50 border border-gray-200 p-6 rounded-sm shadow-sm hover:shadow-md transition-all duration-500 h-full flex flex-col items-center text-center">
                    <div className="absolute inset-0 bg-[#FFD400] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
                    <div className="relative z-10 w-14 h-14 bg-white border border-gray-200 text-[#0A192F] rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:border-[#0A192F] transition-colors duration-500">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="relative z-10 text-sm font-black text-[#0A192F] mb-3 leading-tight">
                      {item.title}
                    </h4>
                    <p className="relative z-10 text-gray-600 group-hover:text-[#0A192F] transition-colors duration-500 leading-relaxed text-xs font-medium">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS SECTION ═══ */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#FFD400] mb-3">
              Testimoni
            </h2>
            <h3 className="text-3xl md:text-4xl font-black text-[#0A192F]">
              Apa Kata Mereka Tentang{" "}
              <span className="font-extrabold text-[#FF7A00] italic leading-tight">
                SHO-SHA
              </span>
              ?
            </h3>
            <p className="mt-4 text-gray-600">
              Bukti nyata dari pelayanan terbaik dan standar kebersihan di
              seluruh jaringan outlet kami.
            </p>
          </FadeIn>

          {/* Mobile Testimonial Slider */}
          <div className="md:hidden">
            <FadeIn className="h-full" key={activeTestimonial}>
              <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm h-full flex flex-col relative group">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-200 group-hover:text-[#FFD400]/20 transition-colors" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map(
                    (_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#FFD400] text-[#FFD400]"
                      />
                    )
                  )}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 flex-1 italic text-sm">
                  &ldquo;{testimonials[activeTestimonial].content}&rdquo;
                </p>
                <div className="flex items-center gap-3.5">
                  <Image
                    src="/assets/user.webp"
                    alt={testimonials[activeTestimonial].name}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="w-11 h-11 rounded-full object-cover shrink-0 bg-gray-200"
                  />
                  <div>
                    <h4 className="font-bold text-[#0A192F]">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <div className="flex justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={() =>
                  setActiveTestimonial(
                    (prev) =>
                      (prev - 1 + testimonials.length) % testimonials.length
                  )
                }
                className="p-3 rounded-full border border-gray-200 hover:bg-[#FFD400] hover:border-[#FFD400] hover:text-[#0A192F] text-gray-400 transition-all"
                aria-label="Testimoni sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTestimonial(
                    (prev) => (prev + 1) % testimonials.length
                  )
                }
                className="p-3 rounded-full border border-gray-200 hover:bg-[#FFD400] hover:border-[#FFD400] hover:text-[#0A192F] text-gray-400 transition-all"
                aria-label="Testimoni selanjutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Desktop Testimonials Grid */}
          <div className="hidden md:grid md:grid-cols-3 md:gap-8">
            {testimonials.map((t, idx) => (
              <div key={t.name} className="h-full">
                <FadeIn delay={0.1 * idx} className="h-full">
                  <div className="bg-gray-50 border border-gray-200 p-8 rounded-sm hover:border-[#FFD400]/50 transition-colors h-full flex flex-col relative group">
                    <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-200 group-hover:text-[#FFD400]/20 transition-colors" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#FFD400] text-[#FFD400]"
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-6 flex-1 italic text-sm">
                      &ldquo;{t.content}&rdquo;
                    </p>
                    <div className="flex items-center gap-3.5">
                      <Image
                        src="/assets/user.webp"
                        alt={t.name}
                        width={44}
                        height={44}
                        loading="lazy"
                        className="w-11 h-11 rounded-full object-cover shrink-0 bg-gray-200"
                      />
                      <div>
                        <h4 className="font-bold text-[#0A192F]">{t.name}</h4>
                        <p className="text-xs text-gray-500 font-medium">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA & GALLERY ═══ */}
      <Cta />
      <Gallery />
    </div>
  );
}
