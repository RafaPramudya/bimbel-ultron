import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ClipboardList, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { CtaBackdrop, ProgramsBackdrop } from "@/components/NeoBackgrounds";
import { REGISTRATION_PREVIEW_STEPS, ULTRON_BRAND } from "@/data/ultron";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Pendaftaran Online (Coming Soon) — ULTRON Ultra Proton",
  description:
    "Halaman pendaftaran online Bimbingan Belajar ULTRON Ultra Proton sedang dipersiapkan.",
};

export default function PendaftaranComingSoonPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <ProgramsBackdrop />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Status Card */}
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
                  Pendaftaran Online Segera Hadir
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Formulir pendaftaran peserta didik baru{" "}
                  <strong className="text-white">{ULTRON_BRAND.fullName}</strong>{" "}
                  secara daring sedang dalam tahap persiapan. Sambil menunggu fitur ini
                  aktif, Anda dapat melihat ringkasan data yang perlu disiapkan di bawah ini.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-2.5 text-[#081C44]">
                <ClipboardList className="h-5 w-5 text-[#D97706]" />
                <h2 className="text-lg font-extrabold">
                  Ringkasan Data Formulir Pendaftaran
                </h2>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {REGISTRATION_PREVIEW_STEPS.map((step, idx) => (
                  <ScrollReveal key={step.title} delayMs={80 + idx * 75} className="h-full">
                    <div className="h-full rounded-lg border border-slate-200/80 bg-[#F5F8FC] p-5">
                      <h3 className="text-sm font-extrabold text-[#081C44]">
                        {step.title}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {step.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Direct WhatsApp Contact Box */}
              <div className="mt-7 flex flex-col justify-between gap-4 rounded-lg border border-emerald-200 bg-emerald-50/75 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
                    Pendaftaran &amp; Konsultasi Langsung
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#081C44]">
                    Hubungi Narahubung Bimbel ULTRON ({ULTRON_BRAND.phoneDisplay})
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                    <span>{ULTRON_BRAND.address}</span>
                  </p>
                </div>
                <a
                  href={ULTRON_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${ULTRON_BRAND.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#0E3B82] sm:text-sm"
                >
                  <Mail className="h-4 w-4 text-[#D97706]" />
                  <span>{ULTRON_BRAND.email}</span>
                </a>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/biaya"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC]"
                  >
                    Lihat Daftar Biaya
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
