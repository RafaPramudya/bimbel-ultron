import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { CtaBackdrop, ProgramsBackdrop } from "@/components/NeoBackgrounds";
import { PROGRAMS, ULTRON_BRAND } from "@/data/ultron";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Daftar Biaya (Coming Soon) — ULTRON Ultra Proton",
  description:
    "Informasi rincian biaya dan paket belajar Bimbingan Belajar ULTRON Ultra Proton segera hadir.",
};

export default function BiayaComingSoonPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <ProgramsBackdrop />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal delayMs={0}>
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
              <div className="relative overflow-hidden bg-ultron-navy px-6 py-8 text-white sm:px-10 sm:py-10">
                <CtaBackdrop />
                <div className="relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white p-1 shadow-xs">
                      <Image
                        src={assetPath("/images/logo-kecil.png")}
                        alt="Emblem ULTRON"
                        width={28}
                        height={28}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFB703] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#081C44]">
                    <Clock className="h-3.5 w-3.5" />
                    Coming Soon
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Informasi Biaya &amp; Paket Belajar Segera Hadir
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Daftar rincian biaya program untuk jenjang {ULTRON_BRAND.targetAudience} di{" "}
                  <strong className="text-white">{ULTRON_BRAND.fullName}</strong> sedang
                  disiapkan agar transparan dan mudah dipilih sesuai kebutuhan belajar.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-2.5 text-[#081C44]">
                <BookOpen className="h-5 w-5 text-[#D97706]" />
                <h2 className="text-lg font-extrabold">
                  Program yang Tersedia
                </h2>
              </div>

              <div className="mt-5 divide-y divide-slate-200/80 rounded-lg border border-slate-200/80 bg-[#F5F8FC]">
                {PROGRAMS.map((program, idx) => (
                  <ScrollReveal key={program.id} delayMs={80 + idx * 75}>
                    <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                          {program.subtitle}
                        </p>
                        <h3 className="text-base font-extrabold text-[#081C44]">
                          {program.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                          {program.description}
                        </p>
                      </div>
                      <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-[#B45309]">
                        Detail biaya segera diperbarui
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500 sm:text-sm">
                  {ULTRON_BRAND.slogan} • {ULTRON_BRAND.tagline}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/pendaftaran"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC]"
                  >
                    Lihat Pendaftaran
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-ultron-gold px-6 py-2.5 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Kembali ke Beranda</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
