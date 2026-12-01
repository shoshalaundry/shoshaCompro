"use client";

import Link from "next/link";
import { ExternalLink, Building2, ArrowRight } from "lucide-react";
import { OUTLETS_DATA } from "@/lib/constants";

export default function DropdownMenuCabang() {
  return (
    <div className="absolute right-0 top-full pt-4">
      <div
        className="
        w-[min(95vw,780px)]
        max-h-[420px]
        overflow-y-auto
        rounded-xl
        border border-gray-200
        bg-white
        shadow-[0_20px_50px_rgba(10,25,47,0.12)]
        p-6
        "
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-3 border-b border-gray-100">
          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#0A192F]">
            Daftar Cabang SHO-SHA
          </h4>
          <Link
            href="/linkbranch"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A192F] hover:text-[#FF7A00] transition-colors"
          >
            Semua Link Cabang
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {OUTLETS_DATA.map((outlet) =>
            outlet.hasCustomPage ? (
              <Link
                key={outlet.name}
                href={outlet.path}
                className="
                group/item
                relative
                flex
                items-center
                justify-between
                gap-2
                rounded-lg
                px-3.5 py-2.5
                text-sm
                font-bold
                text-[#0A192F]
                bg-[#FFF9DB]
                hover:bg-[#FFD400]
                transition-all
                duration-200
                "
              >
                <span className="truncate">{outlet.name}</span>
                <Building2 className="w-3.5 h-3.5 shrink-0 text-[#0A192F]" />
              </Link>
            ) : (
              <a
                key={outlet.name}
                href={outlet.maps_link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                group/item
                relative
                flex
                items-center
                justify-between
                gap-2
                rounded-lg
                px-3.5 py-2.5
                text-sm
                font-semibold
                text-gray-600
                hover:bg-gray-50
                hover:text-[#0A192F]
                transition-all
                duration-200
                "
              >
                <span className="truncate">{outlet.name}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 text-gray-400 group-hover/item:text-[#0A192F]" />
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}
