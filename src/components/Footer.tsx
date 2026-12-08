import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PROGRAMS, ULTRON_BRAND } from "@/data/ultron";
import { assetPath } from "@/lib/paths";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-[#F5F8FC] text-[#081C44]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#081C44] via-[#1679C8] to-[#FFB703]"
      />
      <div
        aria-hidden="true"
        className="bg-neo-dots pointer-events-none absolute inset-0 opacity-75"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src={assetPath("/images/logo-ultron.png")}
                alt="Logo Bimbingan Belajar ULTRON Ultra Proton"
                width={176}
                height={52}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-[#081C44]">
              “{ULTRON_BRAND.tagline}.”
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {ULTRON_BRAND.serviceField} untuk jenjang {ULTRON_BRAND.targetAudience}.
            </p>
            <p className="font-handwriting text-2xl font-bold text-[#D97706]">
              {ULTRON_BRAND.slogan}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#081C44]">
              Tautan Cepat
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-[#0E3B82]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/#program" className="transition-colors hover:text-[#0E3B82]">
                  Program Layanan
                </Link>
              </li>
              <li>
                <Link href="/#tentang" className="transition-colors hover:text-[#0E3B82]">
                  Tentang, Visi &amp; Misi
                </Link>
              </li>
              <li>
                <Link href="/#nilai" className="transition-colors hover:text-[#0E3B82]">
                  Nilai Utama &amp; Galeri
                </Link>
              </li>
              <li>
                <Link href="/founder" className="transition-colors hover:text-[#0E3B82]">
                  Profil Founder
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs & Coming Soon */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#081C44]">
              Program &amp; Layanan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {PROGRAMS.map((prog) => (
                <li key={prog.id}>
                  <Link href="/#program" className="transition-colors hover:text-[#0E3B82]">
                    {prog.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/biaya"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0E3B82] hover:underline"
                >
                  <span>Daftar Biaya</span>
                  <span className="rounded-md bg-[#FFB703]/25 px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                    Soon
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pendaftaran"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0E3B82] hover:underline"
                >
                  <span>Pendaftaran Online</span>
                  <span className="rounded-md bg-[#FFB703]/25 px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                    Soon
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#081C44]">
              Kontak Kami
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <span>{ULTRON_BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <a
                  href={ULTRON_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#081C44] transition-colors hover:text-[#0E3B82] hover:underline"
                >
                  {ULTRON_BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <a
                  href={`mailto:${ULTRON_BRAND.email}`}
                  className="break-all transition-colors hover:text-[#0E3B82] hover:underline"
                >
                  {ULTRON_BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <span>{ULTRON_BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/90 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {ULTRON_BRAND.fullName}. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <Link href="/biaya" className="hover:text-[#081C44]">
              Daftar Biaya
            </Link>
            <Link href="/pendaftaran" className="hover:text-[#081C44]">
              Pendaftaran
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
