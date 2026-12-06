"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

const QUICK_TEMPLATES = [
  "Halo SHO-SHA Laundry, saya ingin tanya layanan Self-Service 24 Jam.",
  "Halo SHO-SHA Laundry, saya ingin tanya harga layanan Drop-Off.",
  "Halo SHO-SHA Laundry, saya ingin menanyakan lokasi cabang terdekat.",
];

function WhatsAppLogo({ className = "h-7 w-7" }: { className?: string }) {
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

export default function FloatingWa() {
  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [message, setMessage] = useState(
    "Halo Customer Service SHO-SHA Laundry, saya ingin bertanya mengenai layanan laundry."
  );

  const handleSendWhatsApp = (textToSend?: string) => {
    const finalMessage = (textToSend ?? message).trim();
    if (!finalMessage) return;
    const url = buildWaUrl(CONTACT_CONFIG.WA_CS, finalMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[330px] sm:w-[360px] rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#FFD400] px-5 py-4 text-[#0A192F] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0">
                  <div className="h-full w-full rounded-full bg-white overflow-hidden">
                    <Image
                      src="/assets/cs.webp"
                      alt="CS SHO-SHA Laundry"
                      width={40}
                      height={40}
                      className="h-full w-full object-cover rounded-full"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 z-10 h-3 w-3 rounded-full bg-green-500 ring-2 ring-[#FFD400]" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-[#0A192F] leading-tight">
                    CS SHO-SHA Laundry
                  </h4>
                  <p className="text-[11px] font-medium text-[#0A192F]/75">
                    Online • Siap melayani Anda
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#0A192F]/70 hover:text-[#0A192F] p-1 rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup jendela chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="bg-[#F4F5F7] p-4 space-y-3 max-h-[300px] overflow-y-auto">
              {/* Incoming Greeting Bubble */}
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-xs shadow-xs text-xs text-gray-700 leading-relaxed border border-gray-100">
                <p className="font-bold text-[#0A192F] mb-1">
                  Admin SHO-SHA 👋
                </p>
                Halo! Ada yang bisa kami bantu seputar layanan laundry 24 jam,
                drop-off, atau informasi cabang? Silakan pilih pesan cepat atau
                tulis pesan Anda di bawah ini:
              </div>

              {/* Quick Template Pills */}
              <div className="space-y-1.5 pt-1">
                <p className="text-[11px] font-semibold text-gray-500 px-1">
                  Template Pesan Cepat:
                </p>
                {QUICK_TEMPLATES.map((tpl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMessage(tpl)}
                    className="w-full text-left text-xs px-3 py-2 rounded-xl bg-white hover:bg-[#FFF9DB] text-gray-700 hover:text-[#0A192F] border border-gray-200 transition-colors"
                  >
                    {tpl}
                  </button>
                ))}
              </div>
            </div>

            {/* Input & Send Footer */}
            <div className="p-3 bg-white border-t border-gray-100 flex flex-col gap-2">
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ketik pesan WhatsApp..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#0A192F] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => handleSendWhatsApp()}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs py-2.5 px-4 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Kirim ke WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble Button + Greeting Tooltip */}
      <div className="flex items-center gap-3">
        <AnimatePresence>
          {!isOpen && showGreeting && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="relative flex items-center gap-2 bg-white text-[#0A192F] px-4 py-2.5 rounded-full shadow-lg border border-gray-200 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="text-left cursor-pointer"
              >
                Halo! Ada yang bisa kami bantu? 👋
              </button>
              <button
                type="button"
                onClick={() => setShowGreeting(false)}
                className="text-gray-400 hover:text-gray-600 ml-1"
                aria-label="Sembunyikan sapaan"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Hubungi Customer Service via WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <WhatsAppLogo className="h-7 w-7" />
          )}
        </button>
      </div>
    </div>
  );
}
