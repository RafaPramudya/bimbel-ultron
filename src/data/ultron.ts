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
  location: "Bekasi Utara, Kota Bekasi",
  address:
    "Jl. Perwira Jaya No. 28, RT 03 / RW 12, Kel. Perwira, Kec. Bekasi Utara, Kota Bekasi",
  phoneDisplay: "+62 859-7310-2970",
  whatsappUrl:
    "https://wa.me/6285973102970?text=Halo%20Bimbel%20ULTRON%20Ultra%20Proton%2C%20saya%20ingin%20bertanya%20mengenai%20pendaftaran%20siswa%20baru.",
  email: "teguhbambangcpns2@gmail.com",
  hours: "Senin – Sabtu, 09.00 – 20.00 WIB",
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
    image: "/images/gallery/program-reguler.jpg",
    imageAlt: "Kelompok siswa SD belajar bersama tutor di kelas Bimbingan Reguler ULTRON",
    badge: "Kelompok Terarah",
  },
  {
    id: "privat",
    title: "Kelas Privat",
    subtitle: "Jadwal & Fokus Fleksibel",
    description:
      "Pembelajaran individual dengan jadwal dan fokus materi yang disepakati bersama siswa dan orang tua.",
    image: "/images/gallery/program-privat.jpg",
    imageAlt: "Pendampingan belajar intensif bersama tutor di ruang kelas ULTRON",
    badge: "1-on-1 Fokus",
  },
  {
    id: "pengayaan",
    title: "Kelas Pengayaan",
    subtitle: "Pendalaman Konsep & Soal",
    description:
      "Pendalaman materi, latihan soal bertahap, dan pengembangan kemampuan akademik lebih lanjut.",
    image: "/images/gallery/program-pengayaan.jpg",
    imageAlt: "Siswa SMA fokus mengerjakan latihan soal pengayaan di kelas",
    badge: "Penguatan Materi",
  },
  {
    id: "ujian",
    title: "Persiapan Ujian",
    subtitle: "Asesmen, Seleksi & Kompetisi",
    description:
      "Program latihan intensif dan pembahasan soal terarah untuk menghadapi ujian sekolah, asesmen, maupun seleksi.",
    image: "/images/gallery/program-ujian.jpg",
    imageAlt: "Sesi kelas persiapan ujian dan pembinaan interaktif berbasis teknologi",
    badge: "Siap Asesmen",
  },
  {
    id: "konsultasi",
    title: "Konsultasi Belajar",
    subtitle: "Strategi & Evaluasi Berkala",
    description:
      "Pendampingan strategi belajar efektif, pengelolaan waktu, dan evaluasi perkembangan akademik siswa.",
    image: "/images/gallery/program-konsultasi.jpg",
    imageAlt: "Pendampingan diskusi strategi belajar siswa bersama tutor",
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
    src: "/images/gallery/galeri-kelas-sd.jpg",
    alt: "Suasana belajar interaktif siswa jenjang SD bersama tutor ULTRON",
    caption: "Belajar Interaktif Jenjang SD",
  },
  {
    src: "/images/gallery/galeri-latihan-sd.jpg",
    alt: "Siswa fokus mengerjakan latihan soal Matematika secara mandiri",
    caption: "Latihan Soal Mandiri",
  },
  {
    src: "/images/gallery/program-pengayaan.jpg",
    alt: "Aktivitas belajar siswa jenjang SMA di ruang kelas",
    caption: "Kelas Jenjang SMA",
  },
  {
    src: "/images/gallery/program-ujian.jpg",
    alt: "Pembelajaran daring berbasis teknologi melalui Google Meet bersama pengajar ULTRON",
    caption: "Kelas Online Berbasis Teknologi",
  },
];

export const FOUNDER_PROFILE = {
  name: "R. Teguh Bambang Setyo Wibowo, S.Si., S.Pd., Gr., M.Pd.",
  role: "Founder & Pembina Akademik",
  image: "/images/founder-ultron.jpg",
  credentials: [
    "S.Si. (Sarjana Sains)",
    "S.Pd. (Sarjana Pendidikan)",
    "Gr. (Guru Profesional)",
    "M.Pd. (Magister Pendidikan)",
  ],
  bio: "Berbekal latar belakang keilmuan sains murni dan pendidikan profesional hingga jenjang Magister Pendidikan, beliau mendirikan Bimbingan Belajar ULTRON Ultra Proton sebagai mitra belajar yang memadukan pendalaman konsep secara sistematis, penguatan karakter, serta pemanfaatan teknologi pembelajaran baik secara tatap muka maupun daring.",
  quote: "Bersama ULTRON, Raih Prestasi Setinggi Langit!",
} as const;

export const REGISTRATION_FEE = {
  amount: "Rp 100.000",
  note: "Sekali bayar untuk pendaftaran peserta didik baru",
  headline: "Langkah Awal Kecil untuk Prestasi Besar Ananda",
  persuasiveCopy:
    "Investasi terbaik orang tua adalah mendampingi anak sejak awal dengan metode yang tepat. Hanya dengan biaya pendaftaran Rp 100.000 (sekali bayar), ananda sudah resmi bergabung bersama ULTRON Ultra Proton—mendapatkan pemetaan kemampuan awal, arahan pemilihan program terbaik, dan bimbingan penuh dari tutor berpengalaman.",
  benefits: [
    "Pemetaan awal kemampuan & target belajar peserta didik",
    "Konsultasi pemilihan program (Reguler, Privat, Pengayaan, atau Persiapan Ujian)",
    "Jadwal belajar fleksibel dengan dukungan tatap muka maupun daring",
  ],
} as const;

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
