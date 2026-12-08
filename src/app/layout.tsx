import type { Metadata } from "next";
import { Caveat, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ULTRON Ultra Proton — Bimbingan Belajar",
  description:
    "Bimbingan Belajar ULTRON Ultra Proton (Learn • Practice • Excel). Pendampingan belajar SD, SMP, SMA/SMK, serta umum — Belajar Lebih Mudah, Prestasi Lebih Tinggi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${montserrat.variable} ${plusJakartaSans.variable} ${caveat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#081C44] selection:bg-[#FFB703]/30 selection:text-[#081C44]">
        {children}
      </body>
    </html>
  );
}
