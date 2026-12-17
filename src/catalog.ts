import episode01Quiz from './data/kuis/episode-01.json';
import episode02Quiz from './data/kuis/episode-02.json';
import episode03Quiz from './data/kuis/episode-03.json';
import episode04Quiz from './data/kuis/episode-04.json';
import episode05Quiz from './data/kuis/episode-05.json';
import episode06Quiz from './data/kuis/episode-06.json';
import episode07Quiz from './data/kuis/episode-07.json';
import episode08Quiz from './data/kuis/episode-08.json';
import episode10Quiz from './data/kuis/episode-10.json';
import episode11Quiz from './data/kuis/episode-11.json';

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

export interface QuizQuestion {
  text: string;
  choices: string[];
  answer: string;
  explanation: string;
}

export interface Quiz extends Card {
  kind: 'kuis';
  episode: string;
  questions: QuizQuestion[];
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
  },
  {
    id: '4', kind: 'episode', number: '05', label: 'Episode 05', title: 'Kembalian di Pasar Pagi',
    topic: 'Aritmetika belanja', cover: 'assets/mira-pasar.webp', coverClass: 'mira',
    alt: 'Mira membeli salak dari pedagang di pasar pagi',
    headline: ['Kembaliannya cukup', 'buat ongkos pulang?'],
    question: 'Mira membayar 1,5 kg salak seharga Rp16.000 per kilo dengan Rp50.000. Cukupkah kembaliannya untuk ongkos Rp25.000?',
    solution: 'Harga salak 1,5 × Rp16.000 = Rp24.000. Mira menerima Rp26.000 dan masih punya Rp1.000 setelah membayar ongkos. Kalau ongkosnya Rp28.000, Mira kurang Rp2.000.',
    file: 'assets/episode-05.mp4', poster: 'assets/mira-pasar.webp', duration: 40
  },
  {
    id: '5', kind: 'episode', number: '06', label: 'Episode 06', title: 'Bangku Mana yang Kosong?',
    topic: 'Penalaran posisi', cover: 'assets/bangku-sanggar.webp', coverClass: 'sanggar',
    alt: 'Tiga orang duduk di sanggar dengan satu kursi kosong di antara Joko dan Sari',
    headline: ['Tia kebagian', 'kursi nomor berapa?'],
    question: 'Empat kursi berderet. Dari kiri layar, Rani duduk paling kiri, Joko persis di kanannya, dan Sari paling kanan. Kursi mana yang tersisa untuk Tia?',
    solution: 'Dari kiri, kursi 1 ditempati Rani, kursi 2 Joko, dan kursi 4 Sari. Tia mendapat kursi 3. Jika dihitung dari kanan, Sari urutan pertama dan Tia urutan kedua.',
    file: 'assets/episode-06.mp4', poster: 'assets/bangku-sanggar.webp', duration: 40
  },
  {
    id: '6', kind: 'episode', number: '07', label: 'Episode 07', title: 'Berapa Lama Menunggu?',
    topic: 'Median waktu tunggu', cover: 'assets/bima-klinik.webp', coverClass: 'klinik',
    alt: 'Bima memegang karcis di depan Maya di loket klinik',
    headline: ['Median waktu tunggunya', 'enam atau dua belas menit?'],
    question: 'Lima pasien sebelum Bima menunggu 8, 3, 12, 6, dan 4 menit. Berapa mediannya?',
    solution: 'Urutkan menjadi 3, 4, 6, 8, dan 12 menit. Angka di posisi ketiga adalah 6 menit. Kalau 12 berubah menjadi 20, angka di tengah tetap 6.',
    file: 'assets/episode-07.mp4', poster: 'assets/bima-klinik.webp', duration: 40
  },
  {
    id: '7', kind: 'episode', number: '08', label: 'Episode 08', title: 'Rute Sepeda di Peta Saku',
    topic: 'Skala peta', cover: 'assets/raka-peta.webp', coverClass: 'peta',
    alt: 'Raka menunjuk peta di atas meja di samping sepeda',
    headline: ['Enam senti di peta,', 'berapa kilometer?'],
    question: 'Rute Raka sepanjang 6 cm di peta berskala 1:50.000. Berapa jarak sebenarnya, 3 km atau 30 km?',
    solution: 'Pada skala ini, 1 cm mewakili 50.000 cm atau 500 meter. Jadi 6 × 500 = 3.000 meter atau 3 km. Rute 4 cm pada skala yang sama berarti 2 km.',
    file: 'assets/episode-08.mp4', poster: 'assets/raka-peta.webp', duration: 40
  },
  {
    id: '8', kind: 'episode', number: '10', label: 'Episode 10', title: 'Label Harga yang Luntur',
    topic: 'Persentase terbalik', cover: 'assets/nisa-label.webp', coverClass: 'label-harga',
    alt: 'Nisa memeriksa label harga tas di kios',
    headline: ['Labelnya luntur.', 'Berapa harga awalnya?'],
    question: 'Tas kuning menjadi Rp80.000 setelah diskon 20%. Berapa harga sebelum diskon?',
    solution: 'Rp80.000 adalah 80% dari harga awal, jadi bagi dengan 0,8 dan dapat Rp100.000. Tas cokelat yang menjadi Rp120.000 dengan diskon yang sama semula berharga Rp150.000.',
    file: 'assets/episode-10.mp4', poster: 'assets/nisa-label.webp', duration: 40
  },
  {
    id: '9', kind: 'episode', number: '11', label: 'Episode 11', title: 'Dua Stiker Diskon',
    topic: 'Diskon bertingkat', cover: 'assets/bima-sepatu.webp', coverClass: 'sepatu',
    alt: 'Bima melihat sepatu di toko dengan dua stiker diskon',
    headline: ['Sepatunya diskon dua kali.', 'Uang Bima cukup?'],
    question: 'Sepatu Rp200.000 didiskon 20% lalu 10%. Bima membawa Rp140.000. Apakah uangnya cukup?',
    solution: 'Diskon pertama menurunkan harga ke Rp160.000. Diskon 10% berikutnya dihitung dari Rp160.000, jadi harga akhir Rp144.000. Bima kurang Rp4.000.',
    file: 'assets/episode-11.mp4', poster: 'assets/bima-sepatu.webp', duration: 40
  }
];

export function validateQuestions(questions: QuizQuestion[]) {
  if (!questions.length) throw new Error('Bank kuis kosong.');
  for (const question of questions) {
    if (question.choices.length < 2 || new Set(question.choices).size !== question.choices.length || !question.choices.includes(question.answer)) {
      throw new Error('Periksa pilihan dan kunci kuis: ' + question.text);
    }
  }
  return questions;
}

export const quizzes: Quiz[] = [
  episode01Quiz, episode02Quiz, episode03Quiz, episode04Quiz, episode05Quiz, episode06Quiz,
  episode07Quiz, episode08Quiz, episode10Quiz, episode11Quiz
].map(bank => {
  const episode = episodes.find(item => item.number === bank.episode);
  if (!episode) throw new Error('Bank kuis tidak memiliki episode: ' + bank.episode);
  validateQuestions(bank.questions);
  return { ...episode, ...bank, id: 'kuis-episode-' + bank.episode, kind: 'kuis',
    label: 'Kuis Episode ' + bank.episode, topic: bank.questions.length + ' soal · ' + episode.topic };
});

export const collection = episodes.flatMap<Story>(episode => [
  episode,
  ...quizzes.filter(quiz => quiz.episode === episode.number)
]);
