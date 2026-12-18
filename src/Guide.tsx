import { Footer, Header } from "./Layout";

export function Guide() {
  return <>
    <Header guide />
    <main className="wrap manual">
      <div className="guide-title">
        <div className="eyebrow section-kicker"><i></i> OTAK TURBO / Identitas studio</div>
        <h1>Panduan <em>desain.</em></h1>
        <p>Untuk sampul episode, kartu jawaban, dan halaman studio. Mulai dari satu kejadian yang bisa dibayangkan penonton, lalu ajak mereka menebak.</p>
      </div>
      <section>
        <h2>Logo & simbol</h2>
        <div className="logo-pair">
          <div className="specimen">
            <img src="/assets/logo-otak-turbo.svg" alt="OTAK TURBO dengan simbol otak dan kilat" />
          </div>
          <div className="avatar">
            <img src="/assets/simbol.svg" alt="Simbol avatar OTAK TURBO" />
          </div></div>
        <p>Kontur otak membungkus kilat yang menandai momen menemukan jawaban. Huruf kapital yang condong ke depan menggemakan arah kilat. Pakai logo lengkap pada header atau kredit akhir, dan simbol saja untuk avatar serta favicon.</p>
        <p>Sisakan ruang kosong minimal seperempat tinggi simbol di sekeliling logo. Lebar minimum logo lengkap 120 px dan simbol mandiri 24 px. Pertahankan proporsi asli. Pada foto yang ramai, letakkan logo di atas bidang kertas polos.</p>
        <div className="downloads"><a href="/assets/logo-otak-turbo.svg" download>Unduh logo SVG ↓</a><a href="/assets/simbol.svg" download>Unduh simbol SVG ↓</a><a href="/assets/avatar-otak-turbo.png" download>Unduh avatar PNG ↓</a>
        </div></section>
      <section>
        <h2>Warna studio</h2>
        <div className="palette">
          <div><i style={{ background: '#192b23' }}></i><b>Tinta</b><code>#192B23</code>
          </div>
          <div><i style={{ background: '#f8efdb' }}></i><b>Kertas</b><code>#F8EFDB</code>
          </div>
          <div><i style={{ background: '#9b4426' }}></i><b>Terakota</b><code>#9B4426</code>
          </div>
          <div><i style={{ background: '#ffcd74' }}></i><b>Emas</b><code>#FFCD74</code>
          </div>
          <div><i style={{ background: '#fff8e9' }}></i><b>Gading</b><code>#FFF8E9</code>
          </div></div>
        <p>Pakai tinta di atas kertas untuk soal dan satuan. Gunakan terakota untuk label topik. Saat jawaban terbuka, tampilkan angka emas di atas tinta. Gading menjaga judul tetap terbaca di bagian gelap foto.</p>
        <p>Di web, gunakan kertas muda <code>#FAF6ED</code> untuk bidang luas. Simbol memakai terakota terang <code>#A44829</code> agar detail kilat tetap menonjol di ukuran kecil.</p>
      </section>
      <section>
        <h2>Huruf & angka</h2>
        <div className="type-grid">
          <div>
            <div className="eyebrow">Judul editorial · Georgia</div>
            <div className="sample">Berapa <em>hari?</em>
            </div>
            <p>Judul web 40–88 px. Gunakan italic untuk bagian pertanyaan yang ingin ditekankan.</p>
          </div>
          <div>
            <div className="eyebrow">Kartu video · Segoe UI Bold</div>
            <div className="result">9 hari</div>
            <p>Gunakan Segoe UI untuk angka, dialog, dan tombol. Di web, teks isi 16–18 px. Consolas dipakai untuk label episode dan durasi.</p>
          </div></div>
      </section>
      <section>
        <h2>Gambar & gerak</h2>
        <img className="sample-frame" src="/assets/radio-panorama.webp" alt="Contoh cahaya hangat, material dof, dan ruang judul di sisi kiri presenter" />
        <p>Bangun suasana dengan miniatur 3D hangat, material dof, dan lingkungan Indonesia. Pemeran mengikuti cerita. Simpan frame pemeran yang terpilih sebagai acuan wajah dan kostum di klip berikutnya.</p>
        <p>Beri tokoh pekerjaan yang jelas, seperti melihat jam atau memasang headphone. Potong ketika perhatian penonton berpindah. Buat master vertikal 9:16 dan tempel angka, subtitle, serta polling di editor. Periksa keterbacaan pada ukuran ponsel sebelum ekspor.</p>
        <details><summary>Brief dua sampul panorama</summary>
          <p>Ilustrasi sampul dibuat dengan ImageGen dari frame acuan masing-masing episode. Keduanya memakai komposisi lebar 2,8:1 dengan pemeran di sepertiga kanan dan area tenang untuk judul di kiri. Adegan video tetap mengikuti alur storyboard di GPT, klip di Flow, VO ElevenLabs, lalu penyuntingan.</p>
          <p><b>Mandor.</b> Pertahankan kumis, helm gading, jaket zaitun, dan gulungan denah dari shot pembuka. Mandor melihat jam tangan di depan rumah bata yang sedang dibangun. Cahaya sore menyentuh pipi dan helm, balok kayu di kiri jatuh dalam bayangan.</p>
          <p><b>Radio.</b> Pertahankan rambut bob, overshirt zaitun, kaus krem, dan headphone dari frame studio. Penyiar menunggu aba-aba di kanan, dengan meja mixer di depan dan panel kayu hangat di belakang. Biarkan peralatan di kiri samar. Tambahkan semua tulisan sebagai lapisan web.</p>
        </details></section>
      <section>
        <h2>Suara & sampul</h2>
        <div className="editorial">
          <div>
            <h3>YouTube Shorts</h3>
            <p>Sebut topik dan tantangannya di judul agar orang yang mencari latihan langsung tahu apa yang akan dihitung.</p>
            <blockquote>Soal TIU CPNS: 12 pekerja butuh 15 hari. Kalau 20 pekerja?</blockquote>
          </div>
          <div>
            <h3>Instagram Reels</h3>
            <p>Biarkan cover memuat satu pertanyaan pendek. Pakai caption untuk kondisi soal dan ajakan memilih.</p>
            <blockquote>08.10 + 1,25 jam?<br /><small>09.25 atau 09.35? Tebak dulu.</small></blockquote>
          </div></div>
        <p>Narasi terdengar seperti teman yang ikut menebak. Buka dengan kejadian, beri jeda berpikir, lalu perlihatkan hitungan dan akibatnya. Di cerita radio, 1,25 jam berarti 1 jam 15 menit. Kru tiba pukul 09.25, lima menit sebelum siaran. Turunkan musik saat narator bicara.</p>
        <p>Labeli latihan dengan nama seri yang tepat, misalnya “TIU CPNS” atau “TOEFL ITP”. Periksa kunci setiap soal. Klaim aturan ujian perlu sumber resmi yang sesuai. Akhiri dengan ajakan mengikuti latihan selanjutnya.</p>
      </section></main>
    <Footer guide />
  </>;
}
