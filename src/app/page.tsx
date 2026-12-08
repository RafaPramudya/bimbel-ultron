import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Heart,
  Laptop,
  Layers,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountUpNumber from "@/components/CountUpNumber";
import ScrollReveal from "@/components/ScrollReveal";
import {
  AboutBackdrop,
  CtaBackdrop,
  HeroBackdrop,
  ProgramsBackdrop,
  StatsBackdrop,
  ValuesBackdrop,
} from "@/components/NeoBackgrounds";
import {
  ABOUT_CONTENT,
  CORE_VALUES,
  GALLERY_PHOTOS,
  HERO_HIGHLIGHTS,
  PROGRAMS,
  STATS_ITEMS,
  SUBJECTS,
  ULTRON_BRAND,
  type CoreValueItem,
} from "@/data/ultron";
import { assetPath } from "@/lib/paths";

const MARQUEE_ITEMS = [
  "LEARN • PRACTICE • EXCEL",
  "MATEMATIKA",
  "IPA & KIMIA",
  "IPS",
  "BAHASA INGGRIS",
  "BAHASA INDONESIA",
  "BIMBINGAN REGULER",
  "KELAS PRIVAT",
  "PERSIAPAN UJIAN",
  "BEKASI",
];

function HighlightIcon({ name }: { name: (typeof HERO_HIGHLIGHTS)[number]["iconName"] }) {
  const cls = "h-5 w-5 text-[#0E3B82]";
  switch (name) {
    case "sparkles":
      return <Sparkles className={cls} />;
    case "userCheck":
      return <UserCheck className={cls} />;
    case "target":
      return <Target className={cls} />;
    case "laptop":
      return <Laptop className={cls} />;
  }
}

function StatIcon({ name }: { name: (typeof STATS_ITEMS)[number]["iconName"] }) {
  const cls = "h-7 w-7 text-[#FFD000]";
  switch (name) {
    case "graduationCap":
      return <GraduationCap className={cls} />;
    case "bookOpen":
      return <BookOpen className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
  }
}

function CoreValueIcon({ name }: { name: CoreValueItem["iconName"] }) {
  const cls = "h-5 w-5 text-[#0E3B82]";
  switch (name) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "award":
      return <Award className={cls} />;
    case "lightbulb":
      return <Lightbulb className={cls} />;
    case "heart":
      return <Heart className={cls} />;
    case "users":
      return <Users className={cls} />;
  }
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-white">
          <HeroBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Column */}
              <div className="relative z-10 lg:col-span-6">
                <ScrollReveal delayMs={0}>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
                    {ULTRON_BRAND.slogan}
                  </p>

                  <h1 className="mt-3 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#081C44] sm:text-5xl lg:text-[3.35rem]">
                    Belajar Lebih Mudah,{" "}
                    <span className="relative inline-block text-ultron-gradient">
                      Prestasi Lebih Tinggi
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 180 14"
                        className="mt-1 h-3 w-full text-[#FFB703]"
                        fill="none"
                      >
                        <path
                          d="M2 10C48 3 125 2 178 9"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    Bimbingan belajar untuk peserta didik{" "}
                    <strong className="font-semibold text-[#081C44]">
                      SD, SMP, SMA/SMK, serta umum
                    </strong>{" "}
                    dengan metode pembelajaran yang inovatif, interaktif, dan menyenangkan
                    demi membangun pemahaman konsep yang mendalam.
                  </p>

                  {/* CTA Buttons */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Link
                      href="/pendaftaran"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-ultron-gold px-7 py-3.5 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <span>Daftar Sekarang</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/#program"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#081C44] transition-colors hover:border-[#0E3B82] hover:bg-[#F5F8FC]"
                    >
                      <span>Lihat Program Kami</span>
                    </Link>
                  </div>
                </ScrollReveal>

                {/* 4 Mini Highlights */}
                <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  {HERO_HIGHLIGHTS.map((item, idx) => (
                    <ScrollReveal key={item.label} delayMs={100 + idx * 80} className="h-full">
                      <div className="flex h-full flex-col items-start gap-2 rounded-md border border-slate-200/80 bg-[#F5F8FC] p-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white shadow-xs">
                          <HighlightIcon name={item.iconName} />
                        </div>
                        <span className="text-xs font-bold leading-snug text-[#081C44]">
                          {item.label}
                        </span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              {/* Right Column: Editorial Classroom Photo */}
              <div className="relative lg:col-span-6">
                <ScrollReveal direction="right" delayMs={140}>
                  <div className="relative">
                    {/* Neo-Bimbel Offset Blueprint Frames */}
                    <div
                      aria-hidden="true"
                      className="bg-neo-stripes absolute -left-3 -top-3 hidden h-24 w-24 rounded-lg sm:block"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-xl border-2 border-dashed border-[#FFB703]/75 sm:block"
                    />

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-lg sm:aspect-[16/11]">
                      <Image
                        src={assetPath("/images/gallery/hero-kelas.jpg")}
                        alt="Suasana kelas bimbingan belajar ULTRON Ultra Proton bersama tutor di papan tulis"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      {/* Soft Editorial Gradient */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-tr from-[#081C44]/40 via-transparent to-transparent"
                      />

                      {/* Top-Left Live Tag */}
                      <div className="absolute left-4 top-4 hidden items-center gap-2 rounded-md bg-[#081C44]/85 px-3 py-1.5 text-[11px] font-bold tracking-wider text-white backdrop-blur-sm sm:inline-flex">
                        <span className="h-2 w-2 rounded-full bg-[#FFD000]" />
                        <span>LEARN • PRACTICE • EXCEL</span>
                      </div>

                      {/* Handwritten Note Top Right */}
                      <div className="absolute right-4 top-4 rounded-md bg-white/92 px-3.5 py-2 shadow-sm backdrop-blur-sm">
                        <p className="font-handwriting text-lg font-bold leading-none text-[#081C44] sm:text-xl">
                          Raih Prestasi Setinggi Langit!
                        </p>
                      </div>

                      {/* Floating Badge Bottom */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-lg bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm sm:right-auto sm:max-w-sm">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] p-1 ring-1 ring-slate-200/80">
                            <Image
                              src={assetPath("/images/logo-kecil.png")}
                              alt="Emblem ULTRON"
                              width={32}
                              height={32}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                              Sasaran Peserta
                            </p>
                            <p className="text-sm font-extrabold text-[#081C44]">
                              {ULTRON_BRAND.targetAudience}
                            </p>
                          </div>
                        </div>
                        <Link
                          href="/#program"
                          aria-label="Jelajahi program ULTRON"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ultron-gold text-[#081C44] transition-transform hover:scale-105"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STATS / KEUNGGULAN BAND */}
        <section className="relative overflow-hidden bg-ultron-navy py-8 text-white sm:py-10">
          <StatsBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
              {STATS_ITEMS.map((stat, idx) => (
                <ScrollReveal key={stat.value} delayMs={idx * 90}>
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                      <StatIcon name={stat.iconName} />
                    </div>
                    <div>
                      <p className="font-display text-lg font-extrabold tracking-tight text-white sm:text-xl">
                        <CountUpNumber
                          target={stat.target}
                          suffix={stat.suffix}
                          delayMs={idx * 90}
                        />
                      </p>
                      <p className="text-xs leading-snug text-white/80 sm:text-sm">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 2B. KINETIC NEO-BIMBEL TICKER STRIP */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-slate-200/90 bg-white py-3 select-none"
        >
          <div className="animate-ultron-marquee flex items-center gap-8">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
                <span className="font-display text-xs font-extrabold tracking-[0.18em] text-[#081C44]/75 sm:text-sm">
                  {item}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 text-[#FFB703]"
                  fill="currentColor"
                >
                  <path d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* 3. PROGRAM LAYANAN */}
        <section id="program" className="relative overflow-hidden bg-[#F5F8FC] py-14 sm:py-20">
          <ProgramsBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal delayMs={0}>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
                    PROGRAM KAMI
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#081C44] sm:text-4xl">
                    Fondasi Kuat untuk Prestasi Lebih Tinggi
                  </h2>
                </div>
                <div className="flex flex-col items-start gap-3 md:items-end">
                  <p className="max-w-md text-sm leading-relaxed text-slate-600 md:text-right">
                    {ULTRON_BRAND.serviceForms} yang dirancang sesuai kebutuhan setiap peserta didik.
                  </p>
                  <Link
                    href="/pendaftaran"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E3B82] transition-colors hover:text-[#D97706]"
                  >
                    <span>Biaya Pendaftaran Hanya Rp 100.000 — Daftar Sekarang</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* 5 Program Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROGRAMS.map((program, idx) => (
                <ScrollReveal key={program.id} delayMs={idx * 85} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-md">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={assetPath(program.image)}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-white/95 px-3 py-1 text-[11px] font-bold text-[#081C44] shadow-xs">
                        {program.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                        {program.subtitle}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-[#081C44]">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {program.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}

              {/* Subject Highlight Card to balance 6-slot 3-col grid nicely */}
              <ScrollReveal delayMs={PROGRAMS.length * 85} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-lg bg-ultron-navy p-6 text-white shadow-sm">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD000]">
                      CAKUPAN MATA PELAJARAN
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold leading-snug">
                      Pilihan Mata Pelajaran Lengkap Sesuai Jenjang
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      Materi disesuaikan dengan kebutuhan kurikulum sekolah, tugas harian, serta persiapan asesmen.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {SUBJECTS.map((subj) => (
                        <span
                          key={subj}
                          className="rounded-md bg-white/12 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/15"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15">
                    <Link
                      href="/pendaftaran"
                      className="inline-flex items-center gap-2 rounded-lg bg-ultron-gold px-5 py-2.5 text-xs font-bold text-[#081C44] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Daftar Program &amp; Mapel</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 4. TENTANG KAMI: MAKNA, VISI & MISI */}
        <section id="tentang" className="relative overflow-hidden bg-white py-14 sm:py-20">
          <AboutBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Photo */}
              <div className="lg:col-span-5">
                <ScrollReveal direction="left" delayMs={0}>
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className="bg-neo-stripes absolute -right-3 -top-3 hidden h-20 w-20 rounded-lg sm:block"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-xl border-2 border-[#0E3B82]/20 sm:block"
                    />
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-md lg:aspect-[4/4.3]">
                      <Image
                        src={assetPath("/images/gallery/latihan-papan.jpg")}
                        alt="Tutor mendampingi siswa berlatih menyelesaikan soal di papan tulis"
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <div className="absolute bottom-4 left-4 rounded-lg bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
                        <p className="font-handwriting text-xl font-bold text-[#081C44]">
                          Ultra: Daya Juang • Proton: Energi Penggerak
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-7">
                <ScrollReveal delayMs={100}>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
                    {ABOUT_CONTENT.eyebrow}
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#081C44] sm:text-4xl">
                    {ABOUT_CONTENT.headline}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {ABOUT_CONTENT.meaningSummary}
                  </p>

                  {/* Highlighted Vision Box */}
                  <div className="mt-6 rounded-lg border border-slate-200/80 border-l-4 border-l-[#FFB703] bg-[#F5F8FC] p-5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E3B82]">
                      Visi ULTRON Ultra Proton
                    </p>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#081C44] sm:text-base">
                      “{ABOUT_CONTENT.vision}”
                    </p>
                  </div>
                </ScrollReveal>

                {/* 6 Missions */}
                <div className="mt-6">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#081C44]">
                    Misi &amp; Komitmen Kami
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ABOUT_CONTENT.missions.map((mission, idx) => (
                      <ScrollReveal key={mission} delayMs={idx * 65}>
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {mission}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. NILAI UTAMA & GALERI KEGIATAN */}
        <section id="nilai" className="relative overflow-hidden bg-[#F5F8FC] py-14 sm:py-20">
          <ValuesBackdrop />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Summary */}
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <ScrollReveal delayMs={0}>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D97706]">
                    NILAI-NILAI UTAMA
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#081C44] sm:text-4xl">
                    Cerdas Akademik, Kuat Berkarakter
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Selain menargetkan nilai dan pemahaman konsep, ULTRON menanamkan nilai
                    disiplin, kejujuran, rasa percaya diri, dan semangat pantang menyerah
                    dalam setiap sesi belajar.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/pendaftaran"
                      className="inline-flex items-center gap-2 rounded-lg bg-ultron-gold px-6 py-3 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <span>Gabung Bersama Kami</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right: 5 Values + Classroom Gallery */}
              <div className="space-y-8 lg:col-span-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {CORE_VALUES.map((val, idx) => (
                    <ScrollReveal key={val.id} delayMs={idx * 75} className="h-full">
                      <div className="h-full rounded-lg border border-slate-200/80 bg-white p-5 shadow-xs">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F5F8FC] ring-1 ring-slate-200/70">
                          <CoreValueIcon name={val.iconName} />
                        </div>
                        <h3 className="mt-3.5 text-base font-extrabold text-[#081C44]">
                          {val.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {val.description}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>

                {/* Gallery Grid */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#081C44]">
                      Dokumentasi Suasana Belajar
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Aktivitas Kelas ULTRON
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {GALLERY_PHOTOS.map((photo, idx) => (
                      <ScrollReveal key={photo.src} delayMs={idx * 80} className="h-full">
                        <figure className="group h-full overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-xs">
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <Image
                              src={assetPath(photo.src)}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 640px) 50vw, 25vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <figcaption className="px-3 py-2 text-[11px] font-semibold text-[#081C44]">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FINAL CTA BANNER */}
        <section className="relative overflow-hidden bg-ultron-navy py-14 text-white sm:py-16">
          <CtaBackdrop />

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <ScrollReveal delayMs={0} className="max-w-2xl">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-md">
                  <Image
                    src={assetPath("/images/logo-kecil.png")}
                    alt="Emblem ULTRON Ultra Proton"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD000]">
                  PENDAFTARAN PESERTA DIDIK BARU
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Siap Melangkah Lebih Jauh Bersama ULTRON?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {ULTRON_BRAND.closingStatement} Mulai perjalanan belajar ananda cukup dengan{" "}
                <strong className="text-[#FFD000]">biaya pendaftaran Rp 100.000</strong>{" "}
                — investasi kecil untuk pemahaman konsep yang kuat dan masa depan yang lebih cerah.
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={140} className="w-full sm:w-auto">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/pendaftaran"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-ultron-gold px-7 py-3.5 text-sm font-bold text-[#081C44] shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={ULTRON_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>Hubungi via WhatsApp</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
