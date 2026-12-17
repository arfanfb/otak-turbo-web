# Homepage OTAK TURBO

Buka `index.html` untuk koleksi animasi, `matematika.html` untuk Matematika Kilat, atau `tes-mingguan.html` untuk latihan SKD. Halaman koleksi dan matematika bisa dibuka secara lokal atau disalin ke hosting statis. Tes Mingguan memakai [API Rust di repo otak-turbo-be](https://github.com/arfanfb/otak-turbo-be).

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

Build menghasilkan empat halaman HTML dan `build/studio.js`. Tiap halaman sudah berisi HTML saat dibuka. React mengaktifkan pemutar, filter, kuis, dan halaman tes.

Untuk membagikan hasil build, sertakan keempat HTML, ketiga CSS, folder `build/`, dan folder `assets/`. Jalankan API dari repo backend. Vite meneruskan permintaan `/api/tes-mingguan/` ke port lokal 8787. Untuk hosting, sambungkan endpoint tes melalui reverse proxy sesuai panduan API.
