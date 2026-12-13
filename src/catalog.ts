interface Card {
  id: string;
  title: string;
  label: string;
  topic: string;
  cover: string;
  coverClass: string;
  alt: string;
}

export interface Episode extends Card {
  kind: 'episode';
  number: string;
  headline: [string, string];
  question: string;
  solution: string;
  file: string;
  poster: string;
  duration: number;
}

export interface Quiz extends Card {
  kind: 'kuis';
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
  hint: string;
}

export type Story = Episode | Quiz;

export const episodes: Episode[] = [
  {
    id: '0', kind: 'episode', number: '01', label: 'Episode 01', title: 'Berapa hari?',
    topic: 'Perbandingan berbalik nilai', cover: 'assets/pekerja.webp', coverClass: 'pekerja',
    alt: 'Pekerja memasang bata di lokasi pembangunan',
    headline: ['Berapa hari', 'rumah ini jadi?'],
    question: '12 pekerja bisa membangun satu rumah dalam 15 hari. Kalau dari awal ada 20 pekerja yang sama cepat?',
    solution: 'Rumah yang sama membutuhkan 12 × 15 = 180 orang-hari. Kalau tiap orang bekerja sama cepat, 20 pekerja butuh 180 ÷ 20 = 9 hari. Lebih cepat 6 hari.',
    file: 'assets/episode-01.mp4', poster: 'assets/pekerja.webp', duration: 40
  },
  {
    id: '1', kind: 'episode', number: '02', label: 'Episode 02', title: 'Keburu sampai sebelum siaran?',
    topic: 'Konversi satuan waktu', cover: 'assets/radio-panorama.webp', coverClass: 'radio',
    alt: 'Penyiar memakai headphone di studio radio',
    headline: ['Keburu sampai', 'sebelum siaran?'],
    question: 'Kru radio berangkat pukul 08.10. Perjalanan ke studio butuh 1,25 jam. Keburu siaran pukul 09.30?',
    solution: 'Seperempat jam itu ¼ × 60 = 15 menit. Tambahkan 1 jam 15 menit ke pukul 08.10. Kru tiba pukul 09.25, masih ada 5 menit sebelum siaran.',
    file: 'assets/episode-02.mp4', poster: 'assets/radio.webp', duration: 40
  }
];

const quiz: Quiz = {
  id: 'quiz', kind: 'kuis', title: 'Dua keran, satu bak.', label: 'Kuis singkat',
  topic: 'Coba satu soal debit air', cover: 'assets/keran.webp', coverClass: 'keran',
  alt: 'Dua keran mengalir ke satu bak',
  question: 'Keran A mengisi bak kosong dalam 6 menit. Kalau keran B ikut dibuka sejak awal dan debit A tetap, kapan bak yang sama penuh?',
  answers: ['A · Kurang dari 6 menit', 'B · Tepat 6 menit', 'C · Lebih dari 6 menit'],
  correct: 0,
  explanation: 'Betul! Bak penuh dalam kurang dari 6 menit karena keran B menambah air yang masuk tiap menit.',
  hint: 'Coba pikir lagi. Keran A tetap mengalir seperti semula, dan keran B menambah air di bak yang sama.'
};

export const collection: Story[] = [...episodes, quiz];
