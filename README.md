# Homepage OTAK TURBO

Buka `index.html` untuk melihat situs. Kedua halaman, gambar, video, dan bundle React memakai jalur relatif sehingga folder ini bisa dibuka secara lokal atau disalin ke hosting statis.

## Pengembangan

Gunakan Node.js 22.12+ pada seri 22, atau Node.js 24+. Jalankan dari folder `creator-homepage`.

```sh
npm ci
npm run dev
```

Vite menampilkan alamat pratinjau lokal. Untuk memeriksa tipe dan membangun versi yang bisa dibagikan, jalankan `npm run build`.

## Mengubah konten

- Edit `src/catalog.ts` untuk judul, soal, jawaban, dan jalur media. Simpan media di `assets/`.
- Edit `src/Home.tsx` dan `src/StoryDialog.tsx` untuk beranda dan interaksi. Header serta footer bersama ada di `src/Layout.tsx`.
- Edit `src/Guide.tsx` untuk panduan desain. Gaya visual ada di `style.css` dan `panduan.css`.

Build menghasilkan `index.html`, `panduan.html`, dan `build/studio.js`. Kedua halaman sudah berisi HTML saat dibuka. React mengaktifkan pemutar, filter, dan kuis di beranda. Panduan desain dapat dibaca langsung sebagai HTML.

Untuk membagikan hasil build, sertakan kedua HTML, kedua CSS, folder `build/`, dan folder `assets/`.
