import episode01Quiz from './data/kuis/episode-01.json';
import episode02Quiz from './data/kuis/episode-02.json';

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
  }
];

export const quizzes: Quiz[] = [episode01Quiz, episode02Quiz].map(bank => {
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

export const collection: Story[] = [...episodes, ...quizzes];
