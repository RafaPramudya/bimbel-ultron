export interface ProgramItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: string;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconName: "shield" | "award" | "lightbulb" | "heart" | "users";
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export const ULTRON_BRAND = {
  fullName: "Bimbingan Belajar ULTRON Ultra Proton",
  shortName: "ULTRON",
  subName: "Ultra Proton",
  slogan: "Learn • Practice • Excel",
  tagline: "Belajar Lebih Mudah, Prestasi Lebih Tinggi",
  quote: "Bersama ULTRON, Raih Prestasi Setinggi Langit!",
  serviceField: "Pendidikan nonformal dan bimbingan belajar",
  targetAudience: "SD, SMP, SMA/SMK & Umum",
  serviceForms: "Bimbingan kelompok, privat, pendampingan tugas, dan persiapan ujian",
  location: "Bekasi, Jawa Barat",
  addressPlaceholder: "[Alamat Lengkap Bimbel ULTRON, Bekasi]",
  whatsappPlaceholder: "[Nomor WhatsApp ULTRON]",
  emailPlaceholder: "[Email ULTRON]",
  hoursPlaceholder: "Senin – Sabtu, 09.00 – 20.00 WIB",
  closingStatement:
    "ULTRON Ultra Proton berkomitmen menjadi mitra belajar yang mendampingi setiap peserta didik untuk mengenali potensi, mengembangkan kemampuan, dan meraih masa depan yang lebih baik.",
} as const;

export const HERO_HIGHLIGHTS = [
  { label: "Metode Interaktif", iconName: "sparkles" as const },
  { label: "Pendampingan Personal", iconName: "userCheck" as const },
  { label: "Persiapan Ujian", iconName: "target" as const },
  { label: "Berbasis Teknologi", iconName: "laptop" as const },
];

export const STATS_ITEMS = [
  {
    target: 4,
    suffix: " Jenjang",
    value: "4 Jenjang",
    label: "SD, SMP, SMA/SMK & Umum",
    iconName: "graduationCap" as const,
  },
  {
    target: 5,
    suffix: " Program",
    value: "5 Program",
    label: "Layanan Bimbingan Terstruktur",
    iconName: "bookOpen" as const,
  },
  {
    target: 5,
    suffix: "+ Mapel",
    value: "5+ Mapel",
    label: "Matematika, IPA, IPS & Bahasa",
    iconName: "layers" as const,
  },
  {
    target: 100,
    suffix: "%",
    value: "100%",
    label: "Pendampingan Sesuai Potensi",
    iconName: "rocket" as const,
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "reguler",
    title: "Bimbingan Reguler",
    subtitle: "SD • SMP • SMA/SMK",
    description:
      "Pendampingan materi pelajaran sesuai jenjang dan kebutuhan peserta didik secara konsisten.",
    image: "/images/gallery/hero-kelas.jpg",
    imageAlt: "Suasana kelas Bimbingan Reguler ULTRON bersama tutor di papan tulis",
    badge: "Kelompok Terarah",
  },
  {
    id: "privat",
    title: "Kelas Privat",
    subtitle: "Jadwal & Fokus Fleksibel",
    description:
      "Pembelajaran individual dengan jadwal dan fokus materi yang disepakati bersama siswa dan orang tua.",
    image: "/images/gallery/latihan-papan.jpg",
    imageAlt: "Pendampingan belajar individual bersama tutor ULTRON",
    badge: "1-on-1 Fokus",
  },
  {
    id: "pengayaan",
    title: "Kelas Pengayaan",
    subtitle: "Pendalaman Konsep & Soal",
    description:
      "Pendalaman materi, latihan soal bertahap, dan pengembangan kemampuan akademik lebih lanjut.",
    image: "/images/gallery/pembahasan-soal.jpg",
    imageAlt: "Siswa berlatih mengerjakan soal pengayaan di papan tulis",
    badge: "Penguatan Materi",
  },
  {
    id: "ujian",
    title: "Persiapan Ujian",
    subtitle: "Asesmen, Seleksi & Kompetisi",
    description:
      "Program latihan intensif dan pembahasan soal terarah untuk menghadapi ujian sekolah, asesmen, maupun seleksi.",
    image: "/images/gallery/diskusi-kelas.jpg",
    imageAlt: "Sesi persiapan ujian dan diskusi pembahasan soal di kelas",
    badge: "Siap Asesmen",
  },
  {
    id: "konsultasi",
    title: "Konsultasi Belajar",
    subtitle: "Strategi & Evaluasi Berkala",
    description:
      "Pendampingan strategi belajar efektif, pengelolaan waktu, dan evaluasi perkembangan akademik siswa.",
    image: "/images/gallery/konsultasi-kelas.jpg",
    imageAlt: "Pendampingan siswa menyelesaikan soal di papan tulis bersama tutor",
    badge: "Arah & Evaluasi",
  },
];

export const SUBJECTS = [
  "Matematika",
  "IPA (Fisika, Kimia, Biologi)",
  "IPS",
  "Bahasa Inggris",
  "Bahasa Indonesia",
  "Pendampingan Tugas",
] as const;

export const ABOUT_CONTENT = {
  eyebrow: "TENTANG ULTRON",
  headline: "Semangat Belajar yang Kuat & Terus Melesat",
  meaningSummary:
    "ULTRON Ultra Proton merepresentasikan semangat belajar yang kuat, bergerak maju, dan terus berkembang. Kata “Ultra” menggambarkan kualitas dan daya juang untuk mencapai hasil terbaik, sedangkan “Proton” melambangkan energi dasar yang menjadi penggerak perubahan dan kemajuan.",
  vision:
    "Menjadi lembaga bimbingan belajar yang unggul, inovatif, dan terpercaya dalam mencetak generasi pembelajar yang cerdas, berkarakter, mandiri, serta berprestasi.",
  missions: [
    "Menyelenggarakan bimbingan belajar berkualitas dengan metode pembelajaran yang inovatif, interaktif, dan menyenangkan.",
    "Membantu peserta didik memahami materi secara mendalam serta meningkatkan hasil dan prestasi belajar.",
    "Mengembangkan kemampuan berpikir kritis, kreatif, komunikatif, dan kolaboratif.",
    "Menanamkan nilai disiplin, kejujuran, percaya diri, tanggung jawab, dan semangat pantang menyerah.",
    "Memberikan pendampingan belajar sesuai kebutuhan, kemampuan, dan potensi setiap peserta didik.",
    "Memanfaatkan teknologi dan media pembelajaran secara tepat untuk mendukung proses belajar.",
  ],
  goals: [
    "Meningkatkan pemahaman konsep dan kemampuan akademik peserta didik.",
    "Membantu peserta didik mencapai target nilai dan prestasi yang optimal.",
    "Membangun kebiasaan belajar yang teratur, efektif, dan mandiri.",
    "Mempersiapkan peserta didik menghadapi asesmen, ujian sekolah, seleksi, dan kompetisi akademik.",
    "Mendorong tumbuhnya karakter positif dan motivasi untuk meraih cita-cita.",
  ],
};

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: "integritas",
    title: "Integritas",
    description: "Jujur, bertanggung jawab, dan dapat dipercaya dalam setiap proses pendampingan.",
    iconName: "shield",
  },
  {
    id: "keunggulan",
    title: "Keunggulan",
    description: "Berusaha memberikan layanan bimbingan dan hasil belajar terbaik bagi siswa.",
    iconName: "award",
  },
  {
    id: "inovasi",
    title: "Inovasi",
    description: "Terbuka terhadap metode dan teknologi pembelajaran baru yang relevan.",
    iconName: "lightbulb",
  },
  {
    id: "kepedulian",
    title: "Kepedulian",
    description: "Menghargai perbedaan kemampuan, ritme, dan kebutuhan setiap peserta didik.",
    iconName: "heart",
  },
  {
    id: "kolaborasi",
    title: "Kolaborasi",
    description: "Membangun kerja sama erat antara tutor, peserta didik, dan orang tua.",
    iconName: "users",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: "/images/gallery/latihan-papan.jpg",
    alt: "Siswa mengerjakan soal kimia di papan tulis didampingi tutor",
    caption: "Latihan Aktif di Papan Tulis",
  },
  {
    src: "/images/gallery/pembahasan-soal.jpg",
    alt: "Siswa membahas lembar soal bersama tutor di kelas",
    caption: "Pembahasan Soal Terarah",
  },
  {
    src: "/images/gallery/diskusi-kelas.jpg",
    alt: "Diskusi kelas kecil antara tutor dan siswa",
    caption: "Kelas Kecil & Interaktif",
  },
  {
    src: "/images/gallery/praktik-kimia.jpg",
    alt: "Siswa mempraktikkan penyelesaian soal stoikiometri di papan tulis",
    caption: "Praktik Penyelesaian Soal",
  },
];

export const REGISTRATION_PREVIEW_STEPS = [
  {
    title: "A. Data Peserta Didik",
    items: [
      "Nama lengkap, tempat & tanggal lahir, jenis kelamin",
      "Alamat lengkap dan nomor HP/WhatsApp siswa",
      "Asal sekolah dan kelas saat ini",
    ],
  },
  {
    title: "B. Data Orang Tua / Wali",
    items: [
      "Nama ayah, ibu, atau wali",
      "Nomor HP/WhatsApp aktif orang tua/wali",
      "Alamat orang tua/wali",
    ],
  },
  {
    title: "C. Pilihan Program & Mapel",
    items: [
      "Jenjang: SD, SMP, atau SMA/SMK",
      "Program: Reguler, Intensif, atau Privat",
      "Mata pelajaran: Matematika, IPA, IPS, Bahasa Inggris, Bahasa Indonesia",
    ],
  },
  {
    title: "D. Dokumen Persyaratan",
    items: [
      "Fotokopi kartu pelajar / identitas siswa (jika tersedia)",
      "Fotokopi kartu keluarga (jika diperlukan)",
      "Pas foto siswa (jika diperlukan)",
    ],
  },
];
