# Homepage OTAK TURBO

Buka `/` untuk koleksi animasi, `/matematika/` untuk Matematika Kilat, `/tes-mingguan/` untuk latihan SKD, atau `/panduan/` untuk panduan desain. Tes Mingguan memakai [API Rust di repo otak-turbo-be](https://github.com/arfanfb/otak-turbo-be).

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

Build menghasilkan `index.html` di root dan di folder `matematika/`, `tes-mingguan/`, `panduan/`, serta `formasi/`. Tiap halaman sudah berisi HTML saat dibuka. React memakai `build/studio.js` untuk mengaktifkan pemutar, filter, kuis, dan halaman tes. Tautan lama seperti `/matematika.html#persen` diteruskan ke `/matematika/#persen`.

Untuk deploy di root domain, salin halaman dan folder hasil build, semua CSS, `build/`, serta `assets/`. Sertakan file `.html` lama di root bersama halaman baru agar tautan yang sudah dibagikan tetap berfungsi. Hosting statis perlu menyajikan `index.html` pada permintaan halaman folder. Vite meneruskan `/api/tes-mingguan/` dan `/api/formasi/` ke port lokal 8787. Untuk hosting, sambungkan kedua endpoint melalui reverse proxy sesuai panduan API.

[Cari Formasi](https://otakturbo.ai.id/formasi/) memakai snapshot SQLite Seleksi CASN Nasional 2026. Backend perlu variabel `FORMASI_DB` yang mengarah ke file snapshot. Filter pendidikan mencocokkan satu kualifikasi utuh, misalnya `S-1 Teknik Informatika`. Pengunjung membuka detail tanpa Google Sign-In. Seluruh pendaftaran dilakukan melalui SSCASN.
