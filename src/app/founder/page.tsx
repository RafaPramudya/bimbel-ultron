import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  GraduationCap,
  Mail,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { CtaBackdrop, ProgramsBackdrop } from "@/components/NeoBackgrounds";
import { FOUNDER_PROFILE, ULTRON_BRAND } from "@/data/ultron";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Founder — ULTRON Ultra Proton",
  description: `Profil pendiri Bimbingan Belajar ULTRON Ultra Proton: ${FOUNDER_PROFILE.name}.`,
};

export default function FounderPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-[#F5F8FC] py-12 sm:py-16 lg:py-20">
        <ProgramsBackdrop />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal delayMs={0}>
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
              {/* Top Navy Header Banner */}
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
                      <GraduationCap className="h-3.5 w-3.5" />
                      Profil Founder
                    </span>
                  </div>
                  <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Pendiri Bimbingan Belajar ULTRON Ultra Proton
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                    Kepemimpinan akademik yang berdedikasi mencetak generasi pembelajar yang
                    cerdas, berkarakter, mandiri, dan berprestasi.
                  </p>
                </div>
              </div>

              {/* Profile Body */}
              <div className="p-6 sm:p-10">
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                  {/* Left Portrait */}
                  <div className="md:col-span-5">
                    <ScrollReveal direction="left" delayMs={80}>
                      <div className="relative mx-auto max-w-xs md:max-w-none">
                        <div
                          aria-hidden="true"
                          className="bg-neo-stripes absolute -right-3 -top-3 hidden h-20 w-20 rounded-lg sm:block"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-xl border-2 border-dashed border-[#FFB703]/75 sm:block"
                        />
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#F5F8FC] shadow-md">
                          <Image
                            src={assetPath(FOUNDER_PROFILE.image)}
                            alt={`Foto Founder ${FOUNDER_PROFILE.name}`}
                            fill
                            priority
                            sizes="(max-width: 768px) 80vw, 35vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Right Details */}
                  <div className="md:col-span-7">
                    <ScrollReveal delayMs={120}>
                      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
                        {FOUNDER_PROFILE.role}
                      </p>
                      <h2 className="mt-2 text-2xl font-extrabold leading-snug text-[#081C44] sm:text-3xl">
                        {FOUNDER_PROFILE.name}
                      </h2>

                      {/* Credentials Chips */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {FOUNDER_PROFILE.credentials.map((cred) => (
                          <span
                            key={cred}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-[#F5F8FC] px-3 py-1.5 text-xs font-bold text-[#081C44]"
                          >
                            <Award className="h-3.5 w-3.5 text-[#D97706]" />
                            {cred}
                          </span>
                        ))}
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {FOUNDER_PROFILE.bio}
                      </p>

                      {/* Highlighted Quote */}
                      <div className="mt-6 rounded-lg border border-slate-200/80 border-l-4 border-l-[#FFB703] bg-[#F5F8FC] p-4">
                        <p className="font-handwriting text-2xl font-bold text-[#081C44]">
                          “{FOUNDER_PROFILE.quote}”
                        </p>
                      </div>

                      {/* Direct Contact Actions */}
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                          href={ULTRON_BRAND.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#15803D]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>WhatsApp ({ULTRON_BRAND.phoneDisplay})</span>
                        </a>
                        <a
                          href={`mailto:${ULTRON_BRAND.email}`}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC]"
                        >
                          <Mail className="h-4 w-4 text-[#0E3B82]" />
                          <span>{ULTRON_BRAND.email}</span>
                        </a>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>

                {/* Footer Action Row */}
                <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Lokasi: <strong className="text-[#081C44]">{ULTRON_BRAND.address}</strong>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#081C44] transition-colors hover:bg-[#F5F8FC]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Beranda</span>
                    </Link>
                    <Link
                      href="/pendaftaran"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-ultron-gold px-6 py-2.5 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <span>Info Pendaftaran</span>
                      <ArrowRight className="h-4 w-4" />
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
