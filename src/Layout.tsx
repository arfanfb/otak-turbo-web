function Logo() {
  return <img className="logo" src="assets/logo-otak-turbo.svg" alt="OTAK TURBO" />;
}

export function Header({ guide = false, math = false, weekly = false }: { guide?: boolean; math?: boolean; weekly?: boolean }) {
  return (
    <header className="top">
      <div className="wrap nav">
        <a href="index.html" aria-label="Beranda OTAK TURBO"><Logo /></a>
        <nav aria-label="Utama">
          {guide ? <a href="index.html">← Kembali ke beranda</a> : <>
            <a href={math || weekly ? 'index.html#koleksi' : '#koleksi'}>Animasi</a>
            <a href="matematika.html" aria-current={math ? 'page' : undefined}>Matematika</a>
            <a href="tes-mingguan.html" aria-current={weekly ? 'page' : undefined}>Tes Mingguan</a>
            <a href={math || weekly ? 'index.html#studio' : '#studio'}>Tentang</a>
            <a className="nav-guide" href="panduan.html">Panduan desain <span aria-hidden="true">↗</span></a>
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
      {guide ? <a href="index.html">Kembali ke beranda ↗</a> : <>
        <span>Studio animasi edukasi Indonesia</span>
        <a href="#pilihan">Ke atas ↑</a>
      </>}
    </footer>
  );
}
