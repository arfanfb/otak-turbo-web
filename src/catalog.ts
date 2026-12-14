import episode01Quiz from './data/kuis/episode-01.json';
import episode02Quiz from './data/kuis/episode-02.json';
import episode03Quiz from './data/kuis/episode-03.json';
import episode04Quiz from './data/kuis/episode-04.json';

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
  episode: string;
  questions: { text: string; choices: string[]; answer: string; explanation: string }[];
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
  },
  {
    id: '2', kind: 'episode', number: '03', label: 'Episode 03', title: 'Keburu penuh?',
    topic: 'Laju gabungan', cover: 'assets/ayu-bak.webp', coverClass: 'ayu',
    alt: 'Ayu melihat isi bak di bawah dua keran di kebun bibit',
    headline: ['Dua keran dibuka.', 'Keburu penuh?'],
    question: 'Ayu punya lima menit. Keran merah sendiri butuh 6 menit untuk mengisi bak kosong, keran biru 12 menit. Bagaimana kalau keduanya dibuka?',
    solution: 'Dalam semenit, keran merah mengisi ⅙ bak dan keran biru mengisi ¹⁄₁₂ bak. Bersama-sama keduanya mengisi ¼ bak per menit. Bak penuh dalam 4 menit, jadi Ayu masih punya sisa satu menit.',
    file: 'assets/episode-03.mp4', poster: 'assets/ayu-bak.webp', duration: 40
  },
  {
    id: '3', kind: 'episode', number: '04', label: 'Episode 04', title: 'Kapan nomor 18 dipanggil?',
    topic: 'Urutan dan waktu tunggu', cover: 'assets/nia-loket.webp', coverClass: 'nia',
    alt: 'Nia membawa tiket antrean di depan petugas loket',
    headline: ['Kapan nomor 18', 'dipanggil?'],
    question: 'Nomor 14 baru selesai di satu loket. Tiap orang dilayani 3 menit tanpa jeda. Kapan Nia yang memegang nomor 18 mulai dilayani?',
    solution: 'Nomor 15, 16, dan 17 dilayani lebih dulu. Nia menunggu 3 × 3 = 9 menit sampai dipanggil. Tambahkan 3 menit untuk layanannya sendiri, jadi Nia selesai pada menit ke-12.',
    file: 'assets/episode-04.mp4', poster: 'assets/nia-loket.webp', duration: 40
  }
];

export const quizzes: Quiz[] = [episode01Quiz, episode02Quiz, episode03Quiz, episode04Quiz].map(bank => {
  const episode = episodes.find(item => item.number === bank.episode);
  if (!episode || !bank.questions.length) throw new Error('Bank kuis tidak memiliki episode atau soal: ' + bank.episode);
  for (const question of bank.questions) {
    if (question.choices.length < 2 || new Set(question.choices).size !== question.choices.length || !question.choices.includes(question.answer)) {
      throw new Error('Periksa pilihan dan kunci kuis: ' + question.text);
    }
  }
  return { ...episode, ...bank, id: 'kuis-episode-' + bank.episode, kind: 'kuis',
    label: 'Kuis Episode ' + bank.episode, topic: bank.questions.length + ' soal · ' + episode.topic };
});

export const collection = episodes.flatMap<Story>(episode => [
  episode,
  ...quizzes.filter(quiz => quiz.episode === episode.number)
]);
