"use client";

import { useState, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { MessageCircle, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

const faqItems = [
  {
    q: "Apa saja layanan yang tersedia di SHO-SHA Laundry?",
    a: "Kami menyediakan layanan Self-Service Laundry 24 Jam (cuci & kering mandiri dengan mesin komersial), layanan Drop-Off (cuci, kering, setrika, dan lipat rapi oleh staf kami), serta pencucian satuan untuk bedcover dan pakaian khusus.",
  },
  {
    q: "Bagaimana cara melakukan pembayaran di mesin Self-Service 24 Jam?",
    a: "Seluruh outlet kami telah terintegrasi dengan sistem pembayaran QRIS otomatis dan aplikasi Membership TORU. Anda cukup memindai kode QR pada mesin menggunakan aplikasi mobile banking atau e-wallet, dan mesin akan langsung aktif.",
  },
  {
    q: "Apakah pakaian saya dicampur dengan pakaian pelanggan lain?",
    a: "Tidak pernah. Baik untuk layanan Self-Service maupun Drop-Off, kami menerapkan prinsip 1 Mesin 1 Pelanggan sehingga pakaian Anda terjamin kebersihan dan higienitasnya.",
  },
  {
    q: "Berapa lama proses mencuci dan mengeringkan pakaian?",
    a: "Untuk layanan Self-Service, proses pencucian hingga pengeringan menggunakan mesin industri kami hanya membutuhkan waktu sekitar 60–90 menit dan pakaian sudah langsung kering serta siap dipakai.",
  },
  {
    q: "Apa keuntungan bergabung menjadi Member TORU SHO-SHA?",
    a: "Dengan Membership TORU, Anda mendapatkan keuntungan cashback hingga 25% yang bisa digunakan di semua layanan baik Drop-Off maupun Self-Service, kemudahan top-up saldo digital, akumulasi poin reward setiap transaksi, serta informasi promo eksklusif.",
  },
  {
    q: "Di mana saja lokasi cabang SHO-SHA Laundry?",
    a: "Saat ini kami memiliki 10 cabang aktif yang tersebar di Jakarta (Petukangan, Radio Dalam, Radio Dalam Salim, Radio Dalam Lama, Kp. Bali, Kebon Mangga, KPBD, Cipete Utara, Cijantung, dan Assirot).",
  },
  {
    q: "Bagaimana jika saya mengalami kendala saat mencuci di outlet 24 jam?",
    a: "Tim Customer Service dan teknisi siaga kami selalu siap membantu. Anda dapat langsung menghubungi nomor WhatsApp Customer Service resmi melalui tombol chat di pojok kanan bawah website ini.",
  },
];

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

export default function Faq() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const toggleFaq = useCallback((i: number) => {
    setOpenFaq((prev) => (prev === i ? null : i));
  }, []);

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
                className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6"
              >
                Pertanyaan <br />
                <span className="text-[#FFD400]">Umum.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 mt-8 mb-10 leading-relaxed"
              >
                Segala hal yang perlu Anda ketahui tentang layanan laundry 24
                jam, pembayaran QRIS, dan cabang SHO-SHA Laundry.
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
                  <Link href="/linkbranch">Lokasi Cabang</Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-sm border border-white/20 !bg-transparent text-white hover:!bg-white hover:!text-[#0A192F] h-14 px-10 text-base shadow-none"
                  asChild
                >
                  <a
                    href={buildWaUrl(CONTACT_CONFIG.WA_CS)}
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
                src="/hero/hero3.webp"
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

      {/* ═══ FAQ ACCORDION LIST ═══ */}
      <section className="py-24 px-6 bg-white">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <FadeIn key={idx} delay={0.04 * idx}>
                  <div
                    className={`border rounded-sm transition-all duration-300 ${
                      isOpen
                        ? "border-[#0A192F] shadow-md bg-gray-50"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left outline-none focus:ring-2 focus:ring-[#FFD400]/50 rounded-sm"
                    >
                      <span
                        className={`text-base font-bold ${
                          isOpen ? "text-[#0A192F]" : "text-gray-800"
                        }`}
                      >
                        {item.q}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="shrink-0"
                      >
                        <ChevronDown
                          className={`w-5 h-5 ${
                            isOpen ? "text-[#FFD400]" : "text-gray-400"
                          }`}
                        />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 text-gray-600 leading-relaxed text-sm border-t border-gray-100 mt-2">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Bottom Contact Box */}
          <FadeIn
            delay={0.3}
            className="mt-16 bg-[#0A192F] p-10 rounded-sm text-center text-white relative overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD400]/10 rounded-full blur-3xl" />
            <h3 className="text-2xl md:text-3xl font-black mb-4 relative z-10">
              Masih Punya Pertanyaan?
            </h3>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto text-sm relative z-10 leading-relaxed">
              Tim kami siap membantu menjawab semua pertanyaan Anda mengenai
              layanan laundry dan informasi cabang terdekat.
            </p>
            <Button
              size="lg"
              className="bg-[#FFD400] text-[#0A192F] hover:bg-[#E5BE00] font-bold h-12 px-8 rounded-sm shadow-none relative z-10"
              asChild
            >
              <a
                href={buildWaUrl(CONTACT_CONFIG.WA_CS)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat via WhatsApp
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
