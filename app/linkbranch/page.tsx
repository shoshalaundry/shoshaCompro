"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Instagram,
  Facebook,
  MapPin,
  ArrowRight,
  ExternalLink,
  Share2,
  Copy,
  Check,
  X,
} from "lucide-react";
import {
  OUTLETS_DATA,
  OutletData,
  CONTACT_CONFIG,
  buildWaUrl,
} from "@/lib/constants";
import { BrandName } from "@/components/ui/brand-name";

function LinktreeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.511 5.853l4.005-4.117 2.325 2.381-4.201 4.005h5.909v3.305h-5.937l4.229 4.108-2.325 2.334-5.516-5.563-5.516 5.563-2.325-2.334 4.229-4.108H2.451V8.122h5.909L4.159 4.117l2.325-2.381 4.005 4.117V0h3.022v5.853zm-3.022 10.303h3.022V24h-3.022v-7.844z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.508 2 2.023 6.484 2.023 12.005c0 1.765.461 3.489 1.337 5.011L2 22l5.121-1.341a9.978 9.978 0 0 0 4.91 1.292h.004c5.522 0 10.006-4.484 10.006-10.006C22.041 6.484 17.556 2 12.031 2zm5.822 14.287c-.247.697-1.434 1.331-1.999 1.416-.517.078-1.171.111-1.889-.117-.436-.138-.996-.324-1.713-.634-3.016-1.302-4.985-4.337-5.136-4.539-.15-.201-1.225-1.63-1.225-3.109 0-1.479.774-2.206 1.049-2.507.275-.301.6-.376.8-.376.2 0 .4.002.575.01.184.009.431-.07.675.516.25.602.85 2.081.925 2.231.075.151.125.326.025.527-.1.201-.15.326-.3.502-.15.176-.315.392-.45.527-.15.15-.306.313-.131.614.175.301.777 1.282 1.669 2.077 1.147 1.022 2.113 1.339 2.414 1.489.3.151.475.126.65-.075.175-.201.75-.878.95-1.179.2-.301.4-.251.675-.151.275.101 1.75.828 2.05.978.3.151.5.226.575.351.075.126.075.727-.172 1.424z" />
    </svg>
  );
}

export default function LinkBranchPage() {
  const router = useRouter();
  const [shareOpen, setShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleBranchAction = (outlet: OutletData) => {
    if (outlet.hasCustomPage) {
      router.push(outlet.path);
    } else if (outlet.maps_link && outlet.maps_link !== "#") {
      window.open(outlet.maps_link, "_blank", "noopener,noreferrer");
    }
  };

  const socialIcons = [
    {
      label: "Linktree SHO-SHA Laundry",
      icon: LinktreeIcon,
      href: CONTACT_CONFIG.LINKTREE_URL,
    },
    {
      label: "Instagram SHO-SHA Laundry",
      icon: Instagram,
      href: CONTACT_CONFIG.INSTAGRAM_URL,
    },
    {
      label: "Facebook SHO-SHA Laundry",
      icon: Facebook,
      href: CONTACT_CONFIG.FACEBOOK_URL,
    },
    {
      label: "WhatsApp SHO-SHA Laundry",
      icon: WhatsAppIcon,
      href: buildWaUrl(CONTACT_CONFIG.WA_ADMIN),
    },
  ];

  const handleCopy = async (url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(label);
      setTimeout(() => setCopiedLink(null), 2000);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async (url: string, title: string) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share failed, fallback to copy
      }
    }
    handleCopy(url, title);
  };

  const currentPageUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://shosha-laundry.com/linkbranch";

  const shareItems = [
    {
      label: "Halaman Ini (SHO-SHA Laundry)",
      url: currentPageUrl,
      icon: Share2,
    },
    ...socialIcons.map((s) => ({
      label: s.label,
      url: s.href,
      icon: s.icon,
    })),
  ];

  return (
    <main className="min-h-screen bg-[#F6D32D] sm:bg-[#F5F2E8] sm:py-10 sm:px-4 flex flex-col items-center justify-start sm:justify-center font-sans text-[#0A192F]">
      {/* Mobile: full yellow tanpa card | Desktop (sm+): tall rounded card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative w-full max-w-[460px] min-h-screen sm:min-h-0 sm:rounded-[32px] bg-[#F6D32D] px-6 py-10 sm:px-8 sm:shadow-[0_20px_60px_rgba(10,25,47,0.12)] flex flex-col items-center"
      >
        {/* Share Link Icon Button: Pojok kanan atas layar saat mobile, pojok kanan atas card saat desktop */}
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          aria-label="Bagikan Tautan"
          title="Bagikan Tautan"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-[#0A192F]/10 hover:bg-[#1E3A8A] text-[#0A192F] hover:text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center mb-6 mt-2">
          <Image
            src="/assets/ic_logo.webp"
            alt="SHO-SHA Laundry Logo"
            width={112}
            height={112}
            priority
            className="w-28 h-28 object-contain mb-4"
          />

          <h1 className="mb-3">
            <BrandName
              sizeClassName="text-5xl sm:text-6xl font-black"
              subtitleClassName="text-[#0A192F] text-sm sm:text-base font-black mt-1 tracking-[0.45em]"
            />
          </h1>

          <p className="text-xs sm:text-sm font-bold text-[#0A192F] mt-1 max-w-xs leading-relaxed">
            SHO-SHA LAUNDRY 🧺 Laundry jadi lebih praktis &amp; efisien.
          </p>
        </div>

        {/* Icon-Only Social & Contact Row (Linktree, Instagram, Facebook, WhatsApp) */}
        <div className="flex items-center justify-center gap-3.5 mb-6">
          {socialIcons.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href === "#" ? undefined : "_blank"}
                rel={item.href === "#" ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                title={item.label}
                className="w-11 h-11 rounded-full bg-[#FF7A00] text-white hover:bg-[#1E3A8A] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xs"
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        {/* Button Utama: Hanya teks "COMPANY PROFILE" rata tengah tanpa ikon/subteks */}
        <div className="w-full mb-5">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="w-full flex items-center justify-center px-5 py-4 rounded-2xl bg-white hover:bg-[#1E3A8A] text-[#0A192F] hover:text-white font-extrabold text-sm uppercase tracking-wider shadow-xs transition-all duration-200 text-center cursor-pointer"
          >
            COMPANY PROFILE
          </button>
        </div>

        {/* Vertical Stack of Branches Inside the Tall Card */}
        <div className="w-full space-y-3">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#0A192F]/70 text-center mb-2">
            Pilih Lokasi Cabang
          </p>

          {OUTLETS_DATA.map((outlet) => (
            <button
              key={outlet.name}
              type="button"
              onClick={() => handleBranchAction(outlet)}
              className="group w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-white hover:bg-[#1E3A8A] text-[#0A192F] hover:text-white shadow-xs transition-all duration-200 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#FFF9DB] group-hover:bg-white/15 flex items-center justify-center shrink-0 overflow-hidden">
                  <MapPin className="w-5 h-5 text-[#FF7A00] group-hover:text-[#FF7A00] transition-colors" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-[#0A192F] group-hover:text-white truncate leading-snug transition-colors">
                    Cabang {outlet.name}
                  </h2>
                  <p className="text-[11px] text-gray-500 group-hover:text-blue-100 truncate transition-colors">
                    {outlet.address}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-gray-400 group-hover:text-[#FF7A00] transition-colors">
                {outlet.hasCustomPage ? (
                  <ArrowRight className="w-4 h-4" />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Footer inside Card */}
        <div className="mt-8 pt-4 text-center">
          <p className="text-[11px] font-bold text-[#0A192F]/70">
            &copy; {new Date().getFullYear()} SHO-SHA Laundry
          </p>
        </div>
      </motion.div>

      {/* Share Links Modal (Linktree-style Share Sheet) */}
      <AnimatePresence>
        {shareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
            onClick={() => setShareOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-t-3xl sm:rounded-3xl bg-white p-6 pb-8 sm:pb-6 shadow-2xl text-[#0A192F]"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
                <h3 className="text-base font-black text-[#0A192F]">
                  Bagikan Tautan SHO-SHA Laundry
                </h3>
                <button
                  type="button"
                  onClick={() => setShareOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#FFD400] flex items-center justify-center text-gray-600 hover:text-[#0A192F] transition-colors cursor-pointer"
                  aria-label="Tutup modal bagikan"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-[65vh] overflow-y-auto">
                {shareItems.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedLink === item.label;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-gray-200 hover:border-[#FFD400] hover:bg-[#FFF9DB]/50 bg-gray-50/70 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#0A192F] text-white flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#0A192F] truncate">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-gray-500 truncate">
                            {item.url}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(item.url, item.label)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FFD400] text-[#0A192F] hover:text-[#0A192F] border border-gray-200 hover:border-[#FFD400] text-xs font-bold transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-green-600" />
                              <span>Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleNativeShare(item.url, item.label)
                          }
                          title="Bagikan"
                          className="p-1.5 rounded-xl bg-[#0A192F] hover:bg-[#FFD400] text-white hover:text-[#0A192F] transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
