// Data DUMMY untuk keperluan latihan. Nama jenjang mengikuti situs resmi Bimbel NF;
// deskripsi, mata pelajaran, jadwal, dan angka lainnya adalah contoh, bukan data resmi.

export const LEVELS = ['Semua', 'SD', 'SMP', 'SMA', 'Gap Year']

export const programs = [
  {
    id: 'sd-456',
    level: 'SD',
    name: 'Kelas 4-5-6 SD',
    grades: 'Kelas 4, 5, dan 6 SD',
    tagline: 'Fondasi literasi dan numerasi yang kokoh sejak dini.',
    description:
      'Program untuk membangun kebiasaan belajar, kemampuan membaca-berhitung, dan rasa percaya diri sebelum masuk jenjang SMP.',
    subjects: ['Matematika', 'Bahasa Indonesia', 'IPA', 'Bahasa Inggris dasar'],
    highlights: ['Kelas kecil yang suportif', 'Pendampingan tugas sekolah', 'Laporan perkembangan berkala'],
    schedule: 'Contoh: Senin & Rabu, 15.30–17.30',
    accent: 'mint',
  },
  {
    id: 'smp-789',
    level: 'SMP',
    name: 'Kelas 7-8-9 SMP',
    grades: 'Kelas 7, 8, dan 9 SMP',
    tagline: 'Pendalaman materi dan persiapan masuk SMA pilihan.',
    description:
      'Penguatan konsep mata pelajaran inti, latihan soal bertahap, dan strategi menghadapi ujian sekolah maupun seleksi SMA.',
    subjects: ['Matematika', 'IPA', 'Bahasa Indonesia', 'Bahasa Inggris'],
    highlights: ['Latihan soal bertingkat', 'Try out berkala', 'Konsultasi belajar bersama pengajar'],
    schedule: 'Contoh: Selasa & Kamis, 16.00–18.00',
    accent: 'sky',
  },
  {
    id: 'sma-1011',
    level: 'SMA',
    name: 'Kelas 10-11 SMA',
    grades: 'Kelas 10 dan 11 SMA',
    tagline: 'Memahami konsep sains dan sosial dengan cara yang runtut.',
    description:
      'Pembahasan materi peminatan, penajaman logika, serta pengenalan jurusan dan jalur masuk perguruan tinggi lebih awal.',
    subjects: ['Matematika Peminatan', 'Fisika', 'Kimia', 'Biologi', 'Ekonomi', 'Sosiologi'],
    highlights: ['Kelas peminatan', 'Modul cetak dan digital', 'Pengenalan jurusan kuliah'],
    schedule: 'Contoh: Senin, Rabu & Jumat, 16.00–18.00',
    accent: 'peach',
  },
  {
    id: 'ppls',
    level: 'SMA',
    name: 'PPLS',
    grades: 'Kelas 12 SMA',
    tagline: 'Fokus menuju seleksi PTN 2027.',
    description:
      'Program intensif untuk siswa kelas 12: pemantapan materi, simulasi ujian, dan strategi memilih jurusan sesuai peluang dan minat.',
    subjects: ['TPS dan Literasi', 'Matematika', 'Fisika / Ekonomi', 'Kimia / Sosiologi', 'Biologi / Geografi'],
    highlights: ['Prediksi dan simulasi ujian', 'Konsultasi pemilihan jurusan', 'Belajar online 24 jam'],
    schedule: 'Contoh: Senin–Jumat, 15.30–18.30',
    accent: 'navy',
  },
  {
    id: 'ronin',
    level: 'Gap Year',
    name: 'RONIN',
    grades: 'Alumni SMA / gap year',
    tagline: 'Kesempatan kedua yang dipersiapkan dengan serius.',
    description:
      'Program untuk lulusan SMA yang menyiapkan diri kembali menghadapi seleksi PTN, dengan jadwal belajar yang lebih padat dan terukur.',
    subjects: ['TPS dan Literasi', 'Matematika', 'Sains / Sosial peminatan', 'Bahasa Inggris'],
    highlights: ['Jadwal intensif harian', 'Evaluasi mingguan', 'Pendampingan strategi seleksi'],
    schedule: 'Contoh: Senin–Sabtu, 08.00–14.00',
    accent: 'mint',
  },
]

export const features = [
  { icon: 'teacher', title: 'Super Teacher', text: 'Pengajar berpengalaman yang menjelaskan konsep dengan runtut dan mudah diikuti.' },
  { icon: 'users', title: 'Kelas tatap muka', text: 'Belajar langsung bersama pengajar dan teman sebaya di kelas yang terjaga kualitasnya.' },
  { icon: 'book', title: 'Modul cetak & digital', text: 'Materi tersedia dalam bentuk cetak dan digital agar fleksibel dibawa ke mana saja.' },
  { icon: 'clock', title: 'Belajar online 24 jam', text: 'Ulangi pembahasan kapan pun dibutuhkan lewat platform belajar online.' },
  { icon: 'target', title: 'Prediksi ujian', text: 'Latihan dan simulasi untuk mengukur kesiapan sebelum ujian sesungguhnya.' },
  { icon: 'compass', title: 'Konsultasi jurusan', text: 'Bantuan memilih jurusan dan jalur masuk kuliah yang sesuai minat dan peluang.' },
]

export const steps = [
  { title: 'Isi formulir', text: 'Lengkapi data siswa dan pilih program yang diminati.' },
  { title: 'Konfirmasi tim NF', text: 'Tim kami menghubungi lewat WhatsApp untuk memastikan jadwal dan cabang.' },
  { title: 'Mulai belajar', text: 'Datang ke kelas pertama dan nikmati pendampingan belajar.' },
]

export const branches = ['Pilih cabang terdekat', 'Cabang contoh A', 'Cabang contoh B', 'Cabang contoh C']

export const getProgram = (id) => programs.find((p) => p.id === id)
