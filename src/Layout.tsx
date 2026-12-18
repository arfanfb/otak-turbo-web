import { pagePaths } from './document';

function Logo() {
  return <img className="logo" src="/assets/logo-otak-turbo.svg" alt="OTAK TURBO" />;
}

export function Header({ guide = false, math = false, formasi = false }: { guide?: boolean; math?: boolean; formasi?: boolean }) {
  return (
    <header className="top">
      <div className="wrap nav">
        <a href={pagePaths.home} aria-label="Beranda OTAK TURBO"><Logo /></a>
        <nav aria-label="Utama">
          {guide ? <a href={pagePaths.home}>← Kembali ke beranda</a> : <>
            <a href="/#koleksi">Animasi</a>
            <a href={pagePaths.math} aria-current={math ? 'page' : undefined}>Matematika</a>
            <a href={pagePaths.weekly}>Tes Mingguan</a>
            <a href={pagePaths.formasi} aria-current={formasi ? 'page' : undefined}>Formasi</a>
            <a href="/#studio">Tentang</a>
            <a className="nav-guide" href={pagePaths.guide}>Panduan desain <span aria-hidden="true">↗</span></a>
          </>}
        </nav>
      </div>
    </header>
  );
}

export function Footer({ guide = false }: { guide?: boolean }) {
  return (
    <footer className="wrap foot">
      <Logo />
      {guide ? <a href={pagePaths.home}>Kembali ke beranda ↗</a> : <>
        <span>Studio animasi edukasi Indonesia</span>
        <a href="#pilihan">Ke atas ↑</a>
      </>}
    </footer>
  );
}
