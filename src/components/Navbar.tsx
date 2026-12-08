"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/paths";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Program", href: "/#program" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Nilai Kami", href: "/#nilai" },
  { label: "Founder", href: "/founder" },
  { label: "Daftar Biaya", href: "/biaya", badge: "Soon" },
  { label: "Pendaftaran", href: "/pendaftaran", badge: "Soon" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none sticky top-3 z-50 w-full px-3 sm:top-4 sm:px-6 lg:px-8">
      {/* Main Floating Navbar */}
      <nav
        aria-label="Navigasi Utama"
        className="pointer-events-auto relative mx-auto max-w-7xl rounded-lg border border-slate-200/90 bg-white/92 shadow-lg shadow-[#081C44]/8 backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E3B82] rounded-md"
            aria-label="Beranda Bimbel ULTRON Ultra Proton"
          >
            <Image
              src={assetPath("/images/logo-ultron.png")}
              alt="Logo Bimbingan Belajar ULTRON Ultra Proton"
              width={184}
              height={54}
              priority
              className="h-10 w-auto sm:h-11 object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC] hover:text-[#0E3B82]"
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-md bg-[#FFB703]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#B45309]">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/pendaftaran"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-ultron-gold px-5 py-2.5 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E3B82]"
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-[#081C44] transition-colors hover:bg-[#F5F8FC] active:scale-95 lg:hidden"
            >
              <span className="relative h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ease-out will-change-transform ${
                    mobileOpen ? "translate-y-[7px] rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded-full bg-current transition-[transform,opacity] duration-150 ease-out ${
                    mobileOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ease-out will-change-transform ${
                    mobileOpen ? "-translate-y-[7px] -rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* GPU-Composited Floating Mobile Drawer (Zero Layout Reflow) */}
        <div
          aria-hidden={!mobileOpen}
          className={`absolute left-0 right-0 top-full mt-2 origin-top rounded-lg border border-slate-200/90 bg-white px-4 pb-5 pt-3 shadow-xl shadow-[#081C44]/12 transition-[transform,opacity] duration-200 ease-out will-change-[transform,opacity] lg:hidden ${
            mobileOpen
              ? "pointer-events-auto translate-y-0 scale-y-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-y-95 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC]"
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-md bg-[#FFB703]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#B45309]">
                    Coming Soon
                  </span>
                )}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <Link
              href="/pendaftaran"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-ultron-gold px-5 py-3 text-sm font-bold text-[#081C44] shadow-sm transition-transform active:scale-[0.99]"
            >
              <span>Daftar Sekarang (Coming Soon)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
