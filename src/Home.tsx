import { pagePaths } from './document';
import { useRef, useState } from 'react';
import { collection, episodes, quizzes } from './catalog';
import type { Episode, Story } from './catalog';
import { Header, Footer } from './Layout';
import { StoryDialog } from './StoryDialog';
import { EpisodeQuiz } from './EpisodeQuiz';

type OpenStory = (story: Episode) => void;
const filters = [
  { value: 'semua', label: 'Semua' }, { value: 'episode', label: 'Episode' }, { value: 'kuis', label: 'Kuis' }
] as const;

function Featured({ onOpen }: { onOpen: OpenStory }) {
  const [index, setIndex] = useState(0);
  const episode = episodes[index];
  const quiz = quizzes.find(item => item.episode === episode.number);
  const step = (delta: number) => setIndex(current => (current + delta + episodes.length) % episodes.length);
  return (
    <section className={`hero ${episode.coverClass}-feature`} id="pilihan" aria-label="Episode pilihan">
      <div className="wrap hero-inner">
        <div className="hero-copy" aria-live="polite">
          <div className="eyebrow featured"><i /> Episode pilihan <b> / </b><span id="hero-number">{episode.number}</span></div>
          <h1 id="hero-title">{episode.headline[0]}<br /><em>{episode.headline[1]}</em></h1>
          <p id="hero-desc">{episode.question}</p>
          <div className="hero-cta">
            <button className="primary" id="watch-feature" onClick={() => onOpen(episode)}><span className="play" /> Tonton episode</button>
            {quiz && <a className="hero-quiz" href={'#' + quiz.id}>Coba kuisnya ↓</a>}
            <span className="time"><i className="clock" /> {episode.duration} detik</span>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="serial"><span className="tiny-bars" aria-hidden="true">▮▮▮</span> SERI TIU CPNS</div>
          <div className="switch">
            <span id="position">{episode.number} <b>/ {String(episodes.length).padStart(2, '0')}</b></span>
            <button id="prev" aria-label="Episode pilihan sebelumnya" onClick={() => step(-1)}>←</button>
            <button id="next" aria-label="Episode pilihan berikutnya" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function durationLabel(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

const cardsPerPage = 16;

function Collection({ onOpen }: { onOpen: OpenStory }) {
  const [filter, setFilter] = useState<Story['kind'] | 'semua'>('semua');
  const [page, setPage] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const filtered = collection.filter(story => filter === 'semua' || story.kind === filter);
  const pageCount = Math.ceil(filtered.length / cardsPerPage);
  const start = (page - 1) * cardsPerPage;
  const visible = filtered.slice(start, start + cardsPerPage);

  function changePage(next: number) {
    setPage(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start' });
  }
  return (
    <section className="wrap collection" id="koleksi">
      <div className="eyebrow section-kicker"><i /> Studio animasi edukasi</div>
      <div className="section-row">
        <h2 ref={heading} tabIndex={-1}>Koleksi cerita<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter koleksi">
          {filters.map(option => <button key={option.value} aria-pressed={filter === option.value}
            data-filter={option.value} onClick={() => {
              setFilter(option.value);
              setPage(1);
            }}>{option.label}</button>)}
        </div>
      </div>
      <div className="cards">
        {visible.map(story => {
          const contents = <>
            <span className={'cover ' + story.coverClass}>
              <img src={story.cover} alt={story.alt} />
              <small>{story.kind === 'episode' ? durationLabel(story.duration) : 'KUIS'}</small>
            </span>
            <span className="card-info">
              <span className="eyebrow">{story.label} <b>/</b> TIU CPNS</span>
              <strong>{story.title}</strong><span>{story.topic}</span>
            </span>
          </>;
          return story.kind === 'kuis'
            ? <a className="card" key={story.id} data-kind={story.kind} href={'#' + story.id}>{contents}</a>
            : <button className="card" key={story.id} data-kind={story.kind} data-open={story.id} onClick={() => onOpen(story)}>{contents}</button>;
        })}
      </div>
      {pageCount > 1 && <nav className="collection-pager" aria-label="Halaman koleksi cerita">
        <button disabled={page === 1} onClick={() => changePage(page - 1)}>Sebelumnya</button>
        <span role="status">Halaman {page} dari {pageCount}</span>
        <button disabled={page === pageCount} onClick={() => changePage(page + 1)}>Berikutnya</button>
      </nav>}
    </section>
  );
}

function About() {
  return (
    <section className="studio" id="studio">
      <div className="wrap studio-inner">
        <div><div className="eyebrow section-kicker"><i /> Tentang studio</div><h2>Dari cerita<br />ke <em>cara berpikir.</em></h2></div>
        <div>
          <p>OTAK TURBO bikin latihan soal lewat animasi pendek untuk YouTube Shorts dan Instagram Reels. Kamu diajak ikut mikir bareng mandor di proyek atau kru yang mengejar jam siaran, lalu cek alasan di balik jawabannya.</p>
          <p>Seri perdana membahas TIU untuk latihan CPNS/SKD. TOEFL ITP disiapkan sebagai seri sepanjang tahun. Tiap soal kami susun sendiri dan kami periksa kuncinya.</p>
          <a className="textlink" href={pagePaths.guide}>Lihat identitas studio ↗</a>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const [story, setStory] = useState<Episode | null>(null);
  return <>
    <a className="skip" href="#koleksi">Lewati ke koleksi</a>
    <Header />
    <main><Featured onOpen={setStory} /><Collection onOpen={setStory} />
      {quizzes.map(quiz => <EpisodeQuiz key={quiz.id} quiz={quiz} />)}
      <About /></main>
    <Footer />
    {story && <StoryDialog story={story} onDismiss={() => setStory(null)} />}
  </>;
}
