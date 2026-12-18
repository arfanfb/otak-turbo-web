import { cleanPageLink, pagePaths } from './document';
import { useEffect, useRef, useState } from 'react';

interface Answer { choice: number | null; flagged: boolean }
interface Question { section: string; text: string; choices: string[] }
interface SectionScore { section: string; score: number; max: number }
interface WeeklyPack {
  id: string;
  title: string;
  questionCount: number;
  durationSeconds: number;
  startsAtMs?: number;
  endsAtMs?: number;
  sections?: { section: string; questionCount: number }[];
  modules?: { id: string; title: string; href: string; section: string }[];
}
interface WeeklyState {
  pack: WeeklyPack | null;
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

const wibDate = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta',
});
const sectionNames: Record<string, string> = {
  TWK: 'Tes Wawasan Kebangsaan',
  TIU: 'Tes Intelegensia Umum',
  TKP: 'Tes Karakteristik Pribadi',
};

function Preparation({ pack, busy, message, start }: {
  pack: WeeklyPack; busy: boolean; message: string; start: () => void;
}) {
  const [details, setDetails] = useState(false);
  const confirmation = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  function navigate(showDetails: boolean) {
    setDetails(showDetails);
    requestAnimationFrame(() => heading.current?.focus());
  }
  return <section className="weekly-card weekly-intro" aria-labelledby="weekly-preparation-heading">
    <h2 id="weekly-preparation-heading" ref={heading} tabIndex={-1}>
      {details ? 'Detail simulasi' : 'Daftar simulasi'}
    </h2>
    <p className={details ? undefined : 'weekly-pack-title'}>{pack.title}</p>
    <dl className="weekly-pack-facts">
      <div><dt>Jumlah soal</dt><dd>{pack.questionCount}</dd></div>
      <div><dt>Durasi</dt><dd>{Math.ceil(pack.durationSeconds / 60)} menit</dd></div>
      <div><dt>Percobaan</dt><dd>1 per paket</dd></div>
    </dl>
    {pack.startsAtMs !== undefined && pack.endsAtMs !== undefined && <p className="weekly-muted">
      Tersedia {wibDate.format(pack.startsAtMs)} sampai {wibDate.format(pack.endsAtMs)} WIB.
    </p>}
    {!details ? <button className="weekly-primary weekly-detail-action" type="button"
      onClick={() => navigate(true)}>Lihat detail ujian</button> : <>
      {!!pack.modules?.length && <section className="weekly-materials" aria-labelledby="weekly-materials-title">
        <h3 id="weekly-materials-title">Cakupan minggu ini</h3>
        <p className="weekly-muted">Soal diacak dari materi berikut. Buka latihan untuk mengulang sebelum mulai.</p>
        <ul>{pack.modules.map(module => <li key={module.id}>
          <span>{module.title} <small className="weekly-muted">· {module.section}</small></span>
          <a href={cleanPageLink(module.href)} aria-label={'Ulangi materi ' + module.title}>Buka latihan</a>
        </li>)}</ul>
      </section>}
      {!pack.modules?.length && pack.sections && <section className="weekly-materials" aria-labelledby="weekly-materials-title">
        <h3 id="weekly-materials-title">Materi ujian</h3>
        <ul>{pack.sections.filter(section => section.questionCount > 0).map(section => <li key={section.section}>
          <span>{sectionNames[section.section] ?? section.section} ({section.section})</span>
          <strong>{section.questionCount} soal</strong>
        </li>)}</ul>
      </section>}
      <section className="weekly-materials" aria-labelledby="weekly-instructions-title">
        <h3 id="weekly-instructions-title">Petunjuk pengerjaan</h3>
        <ol className="weekly-instructions">
          <li>Pilih jawaban, lalu klik <strong>Simpan dan lanjutkan</strong>. Peta soal menampilkan pilihan yang tersimpan.</li>
          <li>Gunakan <strong>Lewatkan soal</strong> atau peta soal untuk berpindah.</li>
          <li>Saat waktu habis, sistem mengakhiri ujian dan menghitung nilai dari jawaban yang tersimpan.</li>
        </ol>
      </section>
      <div className="weekly-actions weekly-detail-action">
        <button type="button" onClick={() => navigate(false)}>Kembali ke daftar</button>
        <button type="button" className="weekly-primary" onClick={() => confirmation.current?.showModal()}>
          Mulai ujian
        </button>
      </div>
      <dialog ref={confirmation} className="weekly-card weekly-confirm" aria-labelledby="weekly-start-title"
        onCancel={event => { if (busy) event.preventDefault(); }}>
        <h2 id="weekly-start-title">Konfirmasi mulai ujian</h2>
        <p>Timer mulai setelah Anda mengonfirmasi. Paket ini tersedia untuk satu percobaan per akun.</p>
        {message && <p className="weekly-notice" role="alert">{message}</p>}
        <div className="weekly-actions">
          <button type="button" disabled={busy} onClick={() => confirmation.current?.close()}>Batal</button>
          <button type="button" className="weekly-primary" disabled={busy} onClick={start}>
            {busy ? 'Memulai…' : 'Ya, mulai ujian'}
          </button>
        </div>
      </dialog>
    </>}
  </section>;
}

function Exam({ data, busy, seconds, message, update, finish }: {
  data: WeeklyState; busy: boolean; seconds?: number; message: string;
  update: (index: number, answer: Answer) => Promise<boolean>; finish: () => void;
}) {
  const questions = data.questions!;
  const answers = data.attempt!.answers;
  const [index, setIndex] = useState(0);
  const [drafts, setDrafts] = useState<Partial<Record<number, { choice: number | null }>>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const confirmation = useRef<HTMLDialogElement>(null);
  const moved = useRef(false);
  const question = questions[index];
  const answer = answers[index];
  const draft = drafts[index];
  const choice = draft ? draft.choice : answer.choice;
  const answered = answers.filter(item => item.choice !== null).length;
  const flagged = answers.filter(item => item.flagged).length;
  const disabled = busy || seconds === 0;
  function clearDraft() {
    setDrafts(previous => {
      const next = { ...previous };
      delete next[index];
      return next;
    });
  }
  function choose(choice: number | null) {
    if (choice === answer.choice) clearDraft();
    else setDrafts(previous => ({ ...previous, [index]: { choice } }));
  }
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
  function advance() {
    if (index < questions.length - 1) navigate(index + 1);
    else confirmation.current?.showModal();
  }
  async function saveAndAdvance() {
    if (draft && !await update(index, { ...answer, choice })) return;
    clearDraft();
    advance();
  }
  return <>
    <div className="weekly-bar">
      <div><span>Sesi ujian</span><strong>{data.pack!.title}</strong></div>
      <div className="weekly-timer" aria-label="Sisa waktu" role="timer"><span>Sisa waktu</span>{clockLabel(seconds)}</div>
    </div>
    <div className="weekly-grid">
      <section className="weekly-card weekly-question" aria-labelledby="weekly-question">
        <div className="weekly-question-meta">
          <p className="weekly-kicker">Soal {index + 1} dari {questions.length}</p>
          <span>{question.section}</span>
        </div>
        <h2 id="weekly-question" ref={heading} tabIndex={-1}>{question.text}</h2>
        <fieldset disabled={disabled}>
          <legend className="weekly-sr">Pilihan untuk soal {index + 1}</legend>
          {question.choices.map((option, number) => <label key={number} className={choice === number ? 'weekly-selected' : ''}>
            <input type="radio" name={'weekly-answer-' + index} checked={choice === number}
              onChange={() => choose(number)} />
            <b>{String.fromCharCode(65 + number)}</b><span>{option}</span>
          </label>)}
        </fieldset>
        <p className="weekly-save-state" role="status">{draft ? 'Perubahan belum disimpan.' :
          answer.choice !== null ? 'Jawaban tersimpan.' : 'Pilih opsi, lalu simpan untuk menghitung jawaban.'}</p>
        <div className="weekly-actions">
          <button type="button" disabled={disabled} aria-pressed={answer.flagged}
            onClick={() => void update(index, { ...answer, flagged: !answer.flagged })}>
            {answer.flagged ? 'Hapus tanda ragu' : 'Tandai ragu'}
          </button>
          {choice !== null && <button type="button" disabled={disabled}
            onClick={() => choose(null)}>Kosongkan pilihan</button>}
        </div>
        <div className="weekly-actions weekly-step">
          <button type="button" disabled={busy || index === 0} onClick={() => navigate(index - 1)}>← Sebelumnya</button>
          <button type="button" disabled={disabled} onClick={() => { clearDraft(); advance(); }}>Lewatkan soal</button>
          <button type="button" className="weekly-primary" disabled={disabled || (!draft && choice === null)}
            onClick={() => void saveAndAdvance()}>Simpan dan lanjutkan →</button>
        </div>
      </section>
      <aside className="weekly-card weekly-overview" aria-label="Peta soal">
        <h2>Peta soal</h2>
        <dl className="weekly-counts">
          <div><dt>Terjawab</dt><dd>{answered}</dd></div>
          <div><dt>Kosong</dt><dd>{questions.length - answered}</dd></div>
          <div><dt>Ragu</dt><dd>{flagged}</dd></div>
        </dl>
        <div className="weekly-number-grid">{answers.map((item, i) => {
          const status = item.flagged ? 'ragu' : item.choice !== null ? 'terjawab' : 'kosong';
          return <button key={i} type="button" className={'weekly-number weekly-' + status}
            aria-current={index === i ? 'step' : undefined} aria-label={`Soal ${i + 1}, ${status}`}
            disabled={busy} onClick={() => navigate(i)}>
            <span>{i + 1}</span>{item.choice !== null && <small aria-hidden="true">{String.fromCharCode(65 + item.choice)}</small>}
          </button>;
        })}</div>
        <div className="weekly-legend"><span>◻ Kosong</span><span>● Terjawab</span><span>◆ Ragu</span></div>
        <button type="button" disabled={disabled} onClick={() => confirmation.current?.showModal()}>Selesai ujian</button>
      </aside>
    </div>
    <dialog ref={confirmation} className="weekly-card weekly-confirm" aria-labelledby="weekly-finish-title"
      onCancel={event => { if (busy) event.preventDefault(); }}>
      <h2 id="weekly-finish-title">Kumpulkan jawaban?</h2>
      <p>{answered} dari {questions.length} jawaban tersimpan · {questions.length - answered} soal kosong.</p>
      {Object.keys(drafts).length > 0 && <p>Masih ada perubahan yang belum disimpan. Hanya jawaban tersimpan yang dinilai.</p>}
      {message && <p className="weekly-notice" role="alert">{message}</p>}
      <div className="weekly-actions">
        <button type="button" disabled={busy} onClick={() => confirmation.current?.close()}>Kembali ke soal</button>
        <button type="button" className="weekly-primary" disabled={busy} onClick={finish}>Kumpulkan</button>
      </div>
    </dialog>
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
    if (pending.current) return false;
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
      return true;
    } catch (err) {
      showError(err as Error);
      return false;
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
    <a className="weekly-skip" href="#pilihan">Lewati ke tes</a>
    <header className="weekly-header">
      <div className="weekly-container">
        <div><span>Tes Mingguan</span><h1>Simulasi SKD</h1></div>
        {session ? <button type="button" disabled={busy} onClick={() => void mutate('logout')}>Keluar akun</button> :
          <a href={pagePaths.home}>Kembali ke beranda</a>}
      </div>
    </header>
    <main className="weekly-container weekly-page" id="pilihan">
      {message && <p className="weekly-notice" role="alert">{message} {session !== false &&
        <button type="button" onClick={() => { setMessage(''); setRetry(value => value + 1); }}>Coba lagi</button>}</p>}
      {session === undefined && !message && <p role="status">Memuat tes…</p>}
      {session === false && <section className="weekly-card weekly-intro">
        <h2>Masuk ke Tes Mingguan</h2>
        <p>Uji pemahaman dari modul roadshow yang sudah dipelajari. Masuk dengan Google untuk melihat cakupan minggu ini.</p>
        <SignIn onSignedIn={signedIn.current} />
        <p className="weekly-muted">Simulasi latihan mandiri.</p>
      </section>}
      {session && !data && !message && <p role="status">Memuat paket…</p>}
      {session && data && !data.pack && <section className="weekly-card"><h2>Paket minggu ini belum tersedia</h2>
        <p>Coba latihan yang sudah tersedia di koleksi.</p><a href="/#koleksi">Buka koleksi latihan</a></section>}
      {session && data?.pack && !data.attempt &&
        <Preparation pack={data.pack} busy={busy} message={message} start={() => void mutate('start')} />}
      {session && data?.attempt && !data.attempt.finished && data.questions &&
        <Exam data={data} busy={busy} seconds={seconds} message={message} finish={() => void mutate('submit')}
          update={(index, answer) => mutate('answer', { index, answer })} />}
      {session && data?.attempt?.finished && data.result && <section className="weekly-card">
        <p className="weekly-kicker">{data.pack!.title}</p>
        <h2>Hasil latihan</h2>
        <p>{data.attempt.answers.filter(a => a.choice !== null).length} dari {data.pack!.questionCount} soal terjawab.</p>
        <div className="weekly-scores">{data.result.sections.map(result => <div key={result.section}>
          <span>{result.section}</span><strong>{result.score} / {result.max}</strong>
        </div>)}</div>
        <a href="/#koleksi">Lanjut latihan soal →</a>
      </section>}
    </main>
  </>;
}
