# Homepage OTAK TURBO

Buka `index.html` untuk koleksi animasi atau `matematika.html` untuk Matematika Kilat. Halaman, gambar, video, dan bundle React memakai jalur relatif sehingga folder ini bisa dibuka secara lokal atau disalin ke hosting statis.

## Pengembangan

Gunakan Node.js 22.12+ pada seri 22, atau Node.js 24+. Jalankan dari folder `creator-homepage`.

```sh
npm ci
npm run dev
```

Vite menampilkan alamat pratinjau lokal. Untuk memeriksa tipe dan membangun versi yang bisa dibagikan, jalankan `npm run build`.

## Mengubah konten

- Edit `src/catalog.ts` untuk judul episode, sinopsis, pembahasan video, dan jalur media. Simpan media di `assets/`.
- Simpan bank soal di [src/data/kuis/](src/data/kuis/), satu file JSON per episode. Contoh siap edit ada di [episode-01.json](src/data/kuis/episode-01.json). Urutan `questions` menentukan urutan tayang. Isi `text` dengan pertanyaan, `choices` dengan pilihan unik, `answer` dengan teks persis salah satu pilihan, dan `explanation` dengan langkah penyelesaian.
- Untuk episode baru, salin file contoh, ganti nomor `episode` sesuai nomor di katalog, lalu impor dan tambahkan bank baru ke daftar `quizzes` di `src/catalog.ts`. Jalankan `npm run build` setelah mengubah data. Tautan bio untuk Episode 1 adalah [Coba kuis Episode 01](https://otakturbo.ai.id/#kuis-episode-01).
- Edit `src/Home.tsx` dan `src/StoryDialog.tsx` untuk beranda dan interaksi. Header serta footer bersama ada di `src/Layout.tsx`.
- Edit `src/Guide.tsx` untuk panduan desain. Gaya visual ada di `style.css` dan `panduan.css`.
- Matematika Kilat memiliki halaman sendiri. Edit materi di `src/MathPage.tsx` dan simpan soal matematikanya di `src/data/matematika/`. Kuis di halaman itu memakai komponen latihan yang sama dengan kuis episode.

Build menghasilkan `index.html`, `matematika.html`, `panduan.html`, dan `build/studio.js`. Tiap halaman sudah berisi HTML saat dibuka. React mengaktifkan pemutar, filter serta kuis di beranda dan Matematika Kilat.

Untuk membagikan hasil build, sertakan ketiga HTML, kedua CSS, folder `build/`, dan folder `assets/`.
