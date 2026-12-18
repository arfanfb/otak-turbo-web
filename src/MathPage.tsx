import { Footer, Header } from './Layout';
import { QuizPanel } from './EpisodeQuiz';
import { validateQuestions } from './catalog';
import percent from './data/matematika/persen.json';
import squares from './data/matematika/kuadrat.json';

const lessons = [
  {
    id: 'persen',
    title: '12,5% tanpa kalkulator',
    intro: 'Ubah persen jadi pecahan supaya hitungannya lebih singkat.',
    formula: '12,5% = ⅛',
    example: 'Satu bagian dari delapan bagian yang sama besarnya adalah 12,5%. Jadi 12,5% dari 240 bisa dihitung dengan 240 ÷ 8 = 30.',
    video: '/assets/matematika-09.mp4',
    poster: '/assets/matematika-09.webp',
    questions: validateQuestions(percent)
  },
  {
    id: 'kuadrat',
    title: 'Kuadrat dekat 50',
    intro: 'Mulai dari 50² dan hitung perubahan luasnya.',
    formula: '49² = 2.500 − 50 − 50 + 1',
    example: 'Bayangkan persegi 50 × 50. Kurangi strip seluas 50 dari sisi kanan dan bawah. Sudut 1 × 1 terkurangi dua kali, jadi tambahkan 1 kembali. Luas akhirnya 2.401.',
    video: '/assets/matematika-12.mp4',
    poster: '/assets/matematika-12.webp',
    questions: validateQuestions(squares)
  }
];

export function MathPage() {
  return <>
    <a className="skip" href="#materi">Lewati ke materi</a>
    <Header math />
    <main id="pilihan">
      <section className="math-hero">
        <div className="wrap">
          <div className="eyebrow featured"><i /> TIU CPNS</div>
          <h1>Matematika <em>Kilat.</em></h1>
          <p>Pelajari satu cara hitung, lalu pakai di soal baru.</p>
          <div className="hero-cta">
            <a className="primary" href="#materi">Buka materi ↓</a>
            <a className="hero-quiz" href="#latihan">Pilih kuis ↓</a>
          </div>
        </div>
      </section>
      <section className="wrap math-section" id="materi" aria-labelledby="math-lessons-title">
        <h2 id="math-lessons-title">Materi</h2>
        <div className="math-lessons">
          {lessons.map(lesson => <article key={lesson.id} id={lesson.id} className="math-lesson">
            <h3>{lesson.title}</h3>
            <p>{lesson.intro}</p>
            <p className="math-formula">{lesson.formula}</p>
            <p>{lesson.example}</p>
            {lesson.video && <details>
              <summary>Tonton pembahasan singkat</summary>
              <video controls playsInline preload="none" src={lesson.video} poster={lesson.poster}
                aria-label={'Pembahasan ' + lesson.title} />
            </details>}
            <a className="textlink" href={'#kuis-' + lesson.id}>Latihan {lesson.id} →</a>
          </article>)}
        </div>
      </section>
      <section aria-labelledby="math-practice-title" id="latihan">
        <div className="wrap math-practice-heading"><h2 id="math-practice-title">Kuis matematika</h2></div>
        {lessons.map(lesson => <QuizPanel key={lesson.id} label="Matematika Kilat / TIU CPNS"
          quiz={{ id: 'kuis-' + lesson.id, title: lesson.title, topic: lesson.questions.length + ' soal latihan', questions: lesson.questions }} />)}
      </section>
    </main>
    <Footer />
  </>;
}
