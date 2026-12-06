"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  MapPin,
  ExternalLink,
  Building2,
} from "lucide-react";
import DropdownMenuCabang from "@/components/ui/dropdown-menu-cabang";
import { NAV_LINKS, OUTLETS_DATA } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openCabang, setOpenCabang] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 z-40 w-full transition-all duration-300",
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/assets/ic_logo.webp"
            alt="SHO SHA Logo"
            width={38}
            height={38}
            className="h-9 w-9 object-contain shrink-0"
            priority
          />
          <span className="flex flex-col items-center leading-none">
            <span className="text-lg font-black italic tracking-tight text-[#FF7A00]">
              SHO-SHA
            </span>
            <span
              className={cn(
                "text-[7px] font-extrabold tracking-[0.42em] pl-[0.42em] uppercase mt-0.5 transition-colors",
                scrolled ? "text-[#0A192F]" : "text-white/90"
              )}
            >
              LAUNDRY
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-2 ml-auto">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === "/" && pathname === "/home");
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm transition-colors",
                  isActive
                    ? "font-extrabold text-[#FFD400]"
                    : scrolled
                      ? "font-semibold text-gray-700 hover:text-[#0A192F]"
                      : "font-semibold text-white/90 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Cabang Dropdown */}
          <div className="relative group/cabang">
            <button
              type="button"
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 text-sm transition-colors",
                pathname.startsWith("/outlets") || pathname === "/linkbranch"
                  ? "font-extrabold text-[#FFD400]"
                  : scrolled
                    ? "font-semibold text-gray-700 hover:text-[#0A192F]"
                    : "font-semibold text-white/90 hover:text-white"
              )}
            >
              Cabang
              <ChevronDown className="w-4 h-4 transition-transform group-hover/cabang:rotate-180 duration-300" />
            </button>

            <div className="invisible opacity-0 group-hover/cabang:visible group-hover/cabang:opacity-100 transition-all duration-300 translate-y-2 group-hover/cabang:translate-y-0">
              <DropdownMenuCabang />
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            className={cn(
              "flex h-10 w-10 items-center justify-center",
              scrolled ? "text-gray-700" : "text-white"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-gray-100 bg-white shadow-lg"
          >
            <div className="flex flex-col px-6 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/" && pathname === "/home");
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block px-4 py-3 text-base rounded-sm transition-colors",
                      isActive
                        ? "font-extrabold text-[#FFD400]"
                        : "font-semibold text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Mobile Cabang Accordion */}
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setOpenCabang(!openCabang)}
                  className="flex w-full items-center justify-between rounded-sm px-4 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-all"
                >
                  <span>Cabang</span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 transition-transform",
                      openCabang ? "rotate-180 text-[#0A192F]" : ""
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openCabang && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mx-2 mb-2 mt-1 rounded-md bg-gray-50 p-2 border border-gray-100">
                        <Link
                          href="/linkbranch"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between rounded-sm px-3 py-2 mb-1 text-xs font-bold uppercase tracking-wider text-[#0A192F] hover:text-[#FF7A00]"
                        >
                          <span>Lihat Semua Cabang</span>
                          <MapPin className="w-3.5 h-3.5" />
                        </Link>
                        <ul className="max-h-56 flex flex-col overflow-y-auto gap-1">
                          {OUTLETS_DATA.map((outlet) => (
                            <li key={outlet.name}>
                              {outlet.hasCustomPage ? (
                                <Link
                                  href={outlet.path}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center justify-between rounded-sm px-3 py-2 text-sm font-semibold text-[#0A192F] bg-[#FFF9DB] hover:bg-[#FFD400] transition-all"
                                >
                                  <span>{outlet.name}</span>
                                  <Building2 className="w-3.5 h-3.5 shrink-0 text-[#0A192F]" />
                                </Link>
                              ) : (
                                <a
                                  href={outlet.maps_link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center justify-between rounded-sm px-3 py-2 text-sm font-medium text-gray-600 hover:text-[#0A192F] hover:bg-white transition-all"
                                >
                                  <span>{outlet.name}</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
