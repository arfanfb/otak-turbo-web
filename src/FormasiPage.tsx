import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Footer, Header } from './Layout';

const SSCASN = 'https://sscasn.bkn.go.id/daftar-formasi/';
const number = new Intl.NumberFormat('id-ID');
const empty = { instansi: '', jabatan: '', lokasi: '', jenis: '', pendidikan: '' };
type Filter = typeof empty;
type Options = { event: string; snapshot: string; instansi: string[]; jenis: string[]; pendidikan: string[] };
type Item = {
  id: string; instansi: string; jabatan: string; lokasi: string | null; jenis: string; pendidikan: string[];
  kuota: number; usiaMin: number | null; usiaMax: number | null;
  gajiMin: number | null; gajiMax: number | null; deskripsi: string | null;
};
type Result = { items: Item[]; total: number; kuota: number; page: number; pages: number };
type Detail = { formasi: Item; persyaratan: { nama: string; wajib: boolean }[] };

async function load<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch('/api/formasi/' + path, { signal });
  if (!response.ok) throw new Error('Katalog belum bisa dimuat.');
  return response.json();
}

function range(min: number | null, max: number | null, format: (n: number) => string) {
  if (min !== null && max !== null && min !== max) return format(min) + ' – ' + format(max);
  const value = min ?? max;
  return value === null ? '—' : format(value);
}

export function FormasiPage() {
  const [options, setOptions] = useState<Options | null>(null);
  const [draft, setDraft] = useState<Filter>(empty);
  const [search, setSearch] = useState({ filter: empty, page: 1 });
  const [result, setResult] = useState<Result | null>(null);
  const [selected, setSelected] = useState<Item | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [listError, setListError] = useState(false);
  const [detailError, setDetailError] = useState(false);
  const detailPanel = useRef<HTMLElement>(null);
  const resultsPanel = useRef<HTMLElement>(null);
  const selectedCard = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    load<Options>('filter', controller.signal).then(setOptions).catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ ...search.filter, page: String(search.page) });
    load<Result>('daftar?' + params, controller.signal).then(setResult).catch(() => {
      if (!controller.signal.aborted) setListError(true);
    });
    return () => controller.abort();
  }, [search]);

  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    load<Detail>('detail/' + encodeURIComponent(selected.id), controller.signal).then(setDetail).catch(() => {
      if (!controller.signal.aborted) setDetailError(true);
    });
    return () => controller.abort();
  }, [selected]);

  function change(name: keyof Filter, value: string) {
    setDraft(prev => ({ ...prev, [name]: value }));
  }

  function show(filter: Filter, page: number) {
    setListError(false);
    setResult(null);
    setSelected(null);
    setDetail(null);
    setDetailError(false);
    setSearch({ filter, page });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    show(draft, 1);
  }

  function goToPage(page: number) {
    show(search.filter, page);
    resultsPanel.current?.scrollIntoView({ block: 'start' });
  }

  function open(item: Item) {
    if (item.id === selected?.id && !detailError) return;
    setSelected({ ...item });
    setDetail(null);
    setDetailError(false);
    if (detailPanel.current) detailPanel.current.scrollTop = 0;
    if (window.matchMedia('(max-width: 850px)').matches) {
      detailPanel.current?.scrollIntoView({ block: 'start' });
    }
    detailPanel.current?.focus({ preventScroll: true });
  }

  const item = detail?.formasi ?? selected;
  const snapshot = options ? new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long', timeZone: 'Asia/Jakarta',
  }).format(new Date(options.snapshot)) : null;

  return <>
    <a className="skip" href="#pilihan">Lewati ke cari formasi</a>
    <Header formasi />
    <main className="formasi-page" id="pilihan">
      <div className="wrap">
        <header className="formasi-intro">
          <p className="eyebrow featured"><i />{options?.event ?? 'Seleksi CASN Nasional 2026'}</p>
          <h1>Cari <em>formasi.</em></h1>
          <p>Temukan jabatan sesuai pendidikan dan lokasi, lalu cek kuota dan persyaratannya.</p>
          <p className="formasi-source">{snapshot ? 'Snapshot ' + snapshot + ' · ' : ''}<a href={SSCASN}>Verifikasi terbaru di SSCASN BKN ↗</a></p>
        </header>
        <form className="formasi-filters" onSubmit={submit}>
          <label>Instansi
            <select value={draft.instansi} onChange={e => change('instansi', e.target.value)}>
              <option value="">Semua instansi</option>
              {options?.instansi.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label>Nama jabatan<input value={draft.jabatan} onChange={e => change('jabatan', e.target.value)} maxLength={160} placeholder="Contoh: Analis Keimigrasian" /></label>
          <label>Lokasi formasi<input value={draft.lokasi} onChange={e => change('lokasi', e.target.value)} maxLength={160} placeholder="Contoh: Unit Pusat" /></label>
          <label>Jenis formasi
            <select value={draft.jenis} onChange={e => change('jenis', e.target.value)}>
              <option value="">Semua jenis</option>
              {options?.jenis.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label>Kualifikasi pendidikan
            <input value={draft.pendidikan} onChange={e => change('pendidikan', e.target.value)} maxLength={160} list="opsi-pendidikan" placeholder="Contoh: S-1 Teknik Informatika" />
            <datalist id="opsi-pendidikan">{options?.pendidikan.map(value => <option key={value} value={value} />)}</datalist>
          </label>
          <div className="formasi-actions">
            <button type="button" onClick={() => { setDraft(empty); show(empty, 1); }}>Reset</button>
            <button type="submit" className="primary">Cari formasi</button>
          </div>
        </form>
        <div className="formasi-results">
          <section aria-labelledby="formasi-results-title" className="formasi-list" ref={resultsPanel}>
            <h2 id="formasi-results-title">Daftar formasi</h2>
            <p className="formasi-count" role="status">{listError ? 'Katalog belum bisa dimuat.' : result
              ? number.format(result.total) + ' formasi · ' + number.format(result.kuota) + ' kebutuhan'
              : 'Memuat formasi…'}</p>
            {listError && <button className="formasi-button" type="button" onClick={() => show(search.filter, search.page)}>Coba lagi</button>}
            {result?.total === 0 && <p>Tidak ada formasi yang cocok. Coba ubah filter.</p>}
            {result && <ul className="formasi-items">{result.items.map(row => <li key={row.id}>
              <button className="formasi-card" type="button" aria-pressed={selected?.id === row.id} onClick={e => {
                selectedCard.current = e.currentTarget;
                open(row);
              }}>
                <span>{row.instansi}</span>
                <strong>{row.jabatan}</strong>
                {row.lokasi && <span>{row.lokasi}</span>}
                <span className="formasi-card-meta"><b>{row.jenis}</b>{number.format(row.kuota)} kebutuhan</span>
              </button>
            </li>)}</ul>}
            {result && result.pages > 1 && <nav className="formasi-pagination" aria-label="Halaman formasi">
              <button type="button" disabled={result.page <= 1} onClick={() => goToPage(result.page - 1)}>Sebelumnya</button>
              <span>{number.format(result.page)} / {number.format(result.pages)}</span>
              <button type="button" disabled={result.page >= result.pages} onClick={() => goToPage(result.page + 1)}>Berikutnya</button>
            </nav>}
          </section>
          <section className="formasi-detail" ref={detailPanel} tabIndex={-1} aria-label="Detail formasi" aria-live="polite">
            {item ? <>
              <button className="formasi-button formasi-back" type="button" onClick={() => selectedCard.current?.focus()}>
                ← Kembali ke hasil
              </button>
              <p className="formasi-instansi">{item.instansi}</p>
              <h2>{item.jabatan}</h2>
              <dl className="formasi-summary">
                <div><dt>Kebutuhan</dt><dd>{number.format(item.kuota)} orang</dd></div>
                <div><dt>Jenis formasi</dt><dd>{item.jenis}</dd></div>
                <div><dt>Usia</dt><dd>{range(item.usiaMin, item.usiaMax, n => n + ' tahun')}</dd></div>
                <div><dt>Estimasi gaji</dt><dd>{range(item.gajiMin, item.gajiMax, n => 'Rp' + number.format(n))}</dd></div>
              </dl>
              {item.lokasi && <><h3>Lokasi penempatan</h3><p>{item.lokasi}</p></>}
              {item.pendidikan.length > 0 && <><h3>Kualifikasi pendidikan</h3><ul className="formasi-qualifications">{item.pendidikan.map(value => <li key={value}>{value}</li>)}</ul></>}
              {item.deskripsi && <><h3>Deskripsi pekerjaan</h3><p>{item.deskripsi}</p></>}
              <h3>Persyaratan administrasi</h3>
              {detail ? detail.persyaratan.length > 0
                ? <ol className="formasi-docs">{detail.persyaratan.map((doc, i) => <li key={i}>
                  <span>{doc.nama}</span><small>{doc.wajib ? 'Wajib' : 'Opsional'}</small>
                </li>)}</ol>
                : <p>Belum tercantum di snapshot.</p>
                : detailError ? <button className="formasi-button" type="button" onClick={() => selected && open(selected)}>Coba muat detail lagi</button> : <p>Memuat persyaratan…</p>}
              <a className="primary formasi-official" href={SSCASN}>Buka SSCASN resmi ↗</a>
            </> : <><h2>Pilih formasi</h2><p>Buka salah satu hasil untuk melihat usia, estimasi gaji, kualifikasi, dan persyaratan.</p></>}
          </section>
        </div>
      </div>
    </main>
    <Footer />
  </>;
}
