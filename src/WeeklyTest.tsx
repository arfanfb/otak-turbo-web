import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from './Layout';

interface Answer { choice: number | null; flagged: boolean }
interface Question { section: string; text: string; choices: string[] }
interface SectionScore { section: string; score: number; max: number }
interface WeeklyState {
  pack: { id: string; title: string; questionCount: number; durationSeconds: number } | null;
  serverTimeMs?: number;
  attempt?: { deadlineMs: number; answers: Answer[]; finished: boolean };
  questions?: Question[];
  result?: { sections: SectionScore[] };
}
interface GoogleIdentity {
  initialize(config: { client_id: string; nonce: string; callback: (response: { credential: string }) => void }): void;
  renderButton(element: HTMLElement, config: { theme: string; size: string; text: string }): void;
  disableAutoSelect(): void;
}
const googleIdentity = () =>
  (window as Window & { google?: { accounts: { id: GoogleIdentity } } }).google?.accounts.id;

let googleScript: Promise<void> | undefined;
function loadGoogle() {
  if (googleIdentity()) return Promise.resolve();
  return googleScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      googleScript = undefined;
      script.remove();
      reject(new Error('Tombol Google gagal dimuat.'));
    };
    document.head.appendChild(script);
  });
}

class RequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

async function request<T>(path: string, body?: object): Promise<T> {
  const response = await fetch('/api/tes-mingguan/' + path, body === undefined ? undefined : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload) {
    throw new RequestError(payload?.error ?? 'Layanan tes belum bisa diakses.', response.status);
  }
  return payload;
}

function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const button = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    const target = button.current!;
    Promise.all([loadGoogle(), request<{ clientId: string; nonce: string }>('challenge', {})])
      .then(([, config]) => {
        if (!active) return;
        const google = googleIdentity();
        if (!google) throw new Error('Tombol Google gagal dimuat.');
        google.initialize({
          client_id: config.clientId, nonce: config.nonce,
          callback: ({ credential }) => {
            if (!active) return;
            setMessage('Memeriksa akun Google…');
            request('login', { credential }).then(() => {
              if (active) onSignedIn();
            }).catch(err => {
              if (active) setMessage(err.message);
            });
          }
        });
        google.renderButton(target, { theme: 'outline', size: 'large', text: 'continue_with' });
      }).catch(err => { if (active) setMessage(err.message); });
    return () => { active = false; target.replaceChildren(); };
  }, [onSignedIn, retry]);
  return <div className="weekly-signin">
    <div ref={button} />
    {message && <p role="status">{message}</p>}
    {message && message !== 'Memeriksa akun Google…' && <button type="button" onClick={() => {
      setMessage(''); setRetry(count => count + 1);
    }}>Muat ulang login</button>}
  </div>;
}

function useSeconds(deadline: number | undefined, serverOffset: number) {
  const [clock, setClock] = useState(0);
  useEffect(() => {
    if (deadline === undefined) return;
    const tick = () => setClock(Date.now() + serverOffset);
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [deadline, serverOffset]);
  return deadline === undefined || clock === 0 ? undefined : Math.max(0, Math.ceil((deadline - clock) / 1000));
}

function clockLabel(seconds: number | undefined) {
  if (seconds === undefined) return '—';
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
}

function Exam({ data, busy, seconds, update, finish }: {
  data: WeeklyState; busy: boolean; seconds?: number;
  update: (index: number, answer: Answer) => void; finish: () => void;
}) {
  const questions = data.questions!;
  const answers = data.attempt!.answers;
  const [index, setIndex] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const question = questions[index];
  const answer = answers[index];
  const answered = answers.filter(item => item.choice !== null).length;
  const flagged = answers.filter(item => item.flagged).length;
  const disabled = busy || seconds === 0;
  function navigate(next: number) {
    if (next === index) return;
    moved.current = true;
    setIndex(next);
  }
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'nearest' });
  }, [index]);
  return <>
    <div className="weekly-bar">
      <div><strong>{data.pack!.title}</strong><span>{answered}/{questions.length} terjawab · {flagged} ragu</span></div>
      <div className="weekly-timer" aria-label="Sisa waktu" role="timer"><span>Sisa waktu</span>{clockLabel(seconds)}</div>
    </div>
    <div className="weekly-grid">
      <section className="weekly-card weekly-question" aria-labelledby="weekly-question">
        <p className="weekly-kicker">{question.section} · Soal {index + 1} dari {questions.length}</p>
        <h2 id="weekly-question" ref={heading} tabIndex={-1}>{question.text}</h2>
        <fieldset disabled={disabled}>
          <legend className="weekly-sr">Pilihan untuk soal {index + 1}</legend>
          {question.choices.map((choice, number) => <label key={number} className={answer.choice === number ? 'weekly-selected' : ''}>
            <input type="radio" name={'weekly-answer-' + index} checked={answer.choice === number}
              onChange={() => update(index, { ...answer, choice: number })} />
            <b>{String.fromCharCode(65 + number)}</b><span>{choice}</span>
          </label>)}
        </fieldset>
        <div className="weekly-actions">
          <button type="button" disabled={disabled} aria-pressed={answer.flagged}
            onClick={() => update(index, { ...answer, flagged: !answer.flagged })}>
            {answer.flagged ? 'Hapus tanda ragu' : 'Tandai ragu'}
          </button>
          {answer.choice !== null && <button type="button" disabled={disabled}
            onClick={() => update(index, { ...answer, choice: null })}>Hapus jawaban</button>}
        </div>
        <div className="weekly-actions weekly-step">
          <button type="button" disabled={busy || index === 0} onClick={() => navigate(index - 1)}>← Sebelumnya</button>
          <button type="button" className="weekly-primary" disabled={busy} onClick={() => {
            if (index < questions.length - 1) navigate(index + 1); else setConfirm(true);
          }}>{index < questions.length - 1 ? 'Soal berikutnya →' : 'Tinjau pengumpulan'}</button>
        </div>
      </section>
      <aside className="weekly-card weekly-overview" aria-label="Peta soal">
        <h2>Peta soal</h2>
        <div className="weekly-number-grid">{answers.map((item, i) => {
          const status = item.flagged ? 'ragu' : item.choice !== null ? 'terjawab' : 'kosong';
          return <button key={i} type="button" className={'weekly-number weekly-' + status}
            aria-current={index === i ? 'step' : undefined} aria-label={`Soal ${i + 1}, ${status}`}
            disabled={busy} onClick={() => navigate(i)}>{i + 1}</button>;
        })}</div>
        <div className="weekly-legend"><span>◻ Kosong</span><span>● Terjawab</span><span>◆ Ragu</span></div>
        {confirm ? <div className="weekly-confirm" role="group" aria-label="Konfirmasi pengumpulan">
          <p>{questions.length - answered} soal kosong. Kumpulkan sekarang?</p>
          <div className="weekly-actions">
            <button type="button" disabled={busy} onClick={() => setConfirm(false)}>Kembali</button>
            <button type="button" className="weekly-primary" disabled={busy} onClick={finish}>Kumpulkan</button>
          </div>
        </div> : <button type="button" disabled={disabled} onClick={() => setConfirm(true)}>Akhiri tes</button>}
      </aside>
    </div>
  </>;
}

export function WeeklyTest() {
  const [session, setSession] = useState<boolean | undefined>();
  const [data, setData] = useState<WeeklyState>();
  const [serverOffset, setServerOffset] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [retry, setRetry] = useState(0);
  const [expiryChecked, setExpiryChecked] = useState<number>();
  const pending = useRef(false);
  const deadline = data?.attempt?.finished ? undefined : data?.attempt?.deadlineMs;
  const seconds = useSeconds(deadline, serverOffset);
  const signedIn = useRef(() => { setMessage(''); setData(undefined); setSession(true); });

  const receive = (next: WeeklyState) => {
    setData(next);
    if (next.serverTimeMs !== undefined) setServerOffset(next.serverTimeMs - Date.now());
  };
  const showError = (err: Error) => {
    if (err instanceof RequestError && err.status === 401) {
      setSession(false);
      setData(undefined);
    }
    setMessage(err.message);
  };
  useEffect(() => {
    let active = true;
    request<{ signedIn: boolean }>('session').then(result => {
      if (active) setSession(result.signedIn);
    }).catch(err => { if (active) setMessage(err.message); });
    return () => { active = false; };
  }, [retry]);
  useEffect(() => {
    if (!session) return;
    let active = true;
    request<WeeklyState>('weekly').then(next => {
      if (active) receive(next);
    }).catch(err => { if (active) showError(err); });
    return () => { active = false; };
  }, [session, retry]);

  async function mutate(path: string, body: object = {}) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setMessage('');
    try {
      if (path === 'logout') {
        await request('logout', body);
        googleIdentity()?.disableAutoSelect();
        setSession(false);
        setData(undefined);
      } else receive(await request<WeeklyState>(path, body));
    } catch (err) {
      showError(err as Error);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    if (seconds === 0 && deadline !== undefined && expiryChecked !== deadline && !busy) {
      setExpiryChecked(deadline);
      void mutate('submit');
    }
  }, [seconds, deadline, expiryChecked, busy]);

  return <>
    <a className="skip" href="#pilihan">Lewati ke tes</a>
    <Header weekly />
    <main className="wrap weekly-page" id="pilihan">
      <div className="weekly-heading">
        <div><p className="weekly-kicker">Latihan SKD CPNS</p><h1>Tes Mingguan</h1></div>
        {session && <button type="button" disabled={busy} onClick={() => void mutate('logout')}>Keluar akun</button>}
      </div>
      {message && <p className="weekly-notice" role="alert">{message} {session !== false &&
        <button type="button" onClick={() => { setMessage(''); setRetry(value => value + 1); }}>Coba lagi</button>}</p>}
      {session === undefined && !message && <p role="status">Memuat tes…</p>}
      {session === false && <section className="weekly-card weekly-intro">
        <h2>Siap mulai?</h2>
        <p>Latihan soal TWK, TIU, dan TKP dengan waktu terbatas. Masuk dengan Google agar jawaban tersimpan ke akun lo.</p>
        <SignIn onSignedIn={signedIn.current} />
        <p className="weekly-muted">Latihan mandiri Otak Turbo. Tes resmi diselenggarakan oleh BKN.</p>
      </section>}
      {session && !data && !message && <p role="status">Memuat paket…</p>}
      {session && data && !data.pack && <section className="weekly-card"><h2>Paket minggu ini belum tersedia</h2>
        <p>Coba latihan yang sudah tersedia di koleksi.</p><a href="index.html#koleksi">Buka koleksi latihan</a></section>}
      {session && data?.pack && !data.attempt && <section className="weekly-card weekly-intro">
        <h2>{data.pack.title}</h2>
        <p>{data.pack.questionCount} soal · {Math.ceil(data.pack.durationSeconds / 60)} menit · 1 percobaan</p>
        <p>Timer berjalan setelah tes dimulai. Jawaban otomatis tersimpan saat lo memilih opsi. Saat waktu habis, server menutup percobaan dengan jawaban terakhir yang tersimpan.</p>
        <button type="button" className="weekly-primary" disabled={busy} onClick={() => void mutate('start')}>Mulai tes</button>
      </section>}
      {session && data?.attempt && !data.attempt.finished && data.questions &&
        <Exam data={data} busy={busy} seconds={seconds} finish={() => void mutate('submit')}
          update={(index, answer) => void mutate('answer', { index, answer })} />}
      {session && data?.attempt?.finished && data.result && <section className="weekly-card">
        <p className="weekly-kicker">{data.pack!.title}</p>
        <h2>Hasil latihan</h2>
        <p>{data.attempt.answers.filter(a => a.choice !== null).length} dari {data.pack!.questionCount} soal terjawab.</p>
        <div className="weekly-scores">{data.result.sections.map(result => <div key={result.section}>
          <span>{result.section}</span><strong>{result.score} / {result.max}</strong>
        </div>)}</div>
        <a href="index.html#koleksi">Lanjut latihan soal →</a>
      </section>}
    </main>
    <Footer />
  </>;
}
