"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { BrandName } from "@/components/ui/brand-name";
import { CONTACT_CONFIG, buildWaUrl } from "@/lib/constants";

type NavLink = {
  label: string;
  href: string;
};

interface FooterProps {
  navLinks: NavLink[];
}

export default function Footer({ navLinks }: FooterProps) {
  const pathname = usePathname();

  const socialLinks = [
    {
      icon: Instagram,
      href: CONTACT_CONFIG.INSTAGRAM_URL,
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: CONTACT_CONFIG.FACEBOOK_URL,
      label: "Facebook",
    },
    {
      icon: MessageCircle,
      href: buildWaUrl(CONTACT_CONFIG.WA_ADMIN),
      label: "WhatsApp",
    },
  ];

  return (
    <footer className="border-t border-accent-foreground/10 bg-accent px-6 py-20 text-accent-foreground">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-4">
          {/* BRANDING */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/assets/ic_logo.webp"
                alt="SHO SHA Logo"
                width={38}
                height={38}
                className="h-9 w-9 object-contain shrink-0"
              />
              <span className="flex flex-col items-center leading-none">
                <span className="text-lg font-black italic tracking-tight text-[#FF7A00]">
                  SHO-SHA
                </span>
                <span className="text-[7px] font-extrabold tracking-[0.42em] pl-[0.42em] uppercase mt-0.5 text-white/80">
                  LAUNDRY
                </span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-accent-foreground/50">
              Memberikan kenyamanan laundry terbaik dengan mesin berstandar
              industri dan pelayanan profesional 24 jam di Indonesia.
            </p>
            <div className="mt-8 flex gap-3">
              {socialLinks.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-foreground/5 text-accent-foreground/40 transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* NAVIGATION & SERVICES */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary">
                Navigasi
              </h4>
              <ul className="mt-6 space-y-4 text-sm text-accent-foreground/50">
                {navLinks
                  .filter((link) => link.href !== pathname)
                  .map((link) => (
                    <li
                      key={link.label}
                      className="transition-colors hover:text-primary"
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                <li className="transition-colors hover:text-primary">
                  <Link href="/linkbranch">Lokasi Cabang</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-primary">
                Layanan
              </h4>
              <ul className="mt-6 space-y-4 text-sm text-accent-foreground/50">
                <li className="transition-colors hover:text-primary cursor-pointer">
                  Self-Service
                </li>
                <li className="transition-colors hover:text-primary cursor-pointer">
                  Drop-Off Laundry
                </li>
                <li className="transition-colors hover:text-primary cursor-pointer">
                  Membership TORU
                </li>
                <li className="transition-colors hover:text-primary cursor-pointer">
                  Premium Care
                </li>
              </ul>
            </div>
          </div>

          {/* HEAD OFFICE */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">
              Kantor Pusat
            </h4>
            <p className="mt-6 text-sm text-accent-foreground/50 leading-relaxed">
              Jl. Pahlawan No.34, RT.10/RW.4, Sukabumi Selatan
              <br />
              Kec. Kebon Jeruk, Kota Jakarta Barat
              <br />
              Daerah Khusus Ibukota Jakarta 11560, Indonesia
            </p>
            <p className="mt-4 text-lg font-bold">08:00 - 20:00</p>
            <p className="mt-1 text-xs text-accent-foreground/30">
              Setiap hari buka
            </p>
          </div>
        </div>

        <div className="my-16 h-px w-full bg-accent-foreground/10" />

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-[10px] font-medium uppercase tracking-widest text-accent-foreground/30 flex items-center gap-1">
            &copy; {new Date().getFullYear()} |{" "}
            <BrandName sizeClassName="text-[10px]" showBr={false} /> | ALL RIGHTS
            RESERVED.
          </p>

          <div className="flex gap-8 text-[10px] font-medium uppercase tracking-widest text-accent-foreground/30">
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
