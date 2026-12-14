# Dimas Ihsan Pangestu — Portfolio

Website portfolio bilingual (English headings, Indonesian descriptions) dengan tema Executive Ivory, Midnight Navy, Champagne Gold.

## Isi
- `index.html`: public portfolio (read-only)
- `admin.html`: login admin dan pengelolaan foto, CV, project
- `assets/`: foto profil berlatar cream dan dokumentasi aktivitas
- `supabase-config.js`: konfigurasi Supabase (isi sendiri)
- `SETUP-SUPABASE.sql`: tabel, bucket, dan kebijakan akses RLS

## Jalankan lokal
Buka folder menggunakan VS Code dan jalankan dengan Live Server.

## Hubungkan Supabase
1. Buat project di Supabase.
2. Buka Authentication > Providers > Email, aktifkan Email/Password.
3. Nonaktifkan sign-up publik. Buat satu user owner melalui Authentication > Users > Add user.
4. Buka SQL Editor dan jalankan isi `SETUP-SUPABASE.sql`.
5. Salin UUID user owner, lalu jalankan query INSERT admin di bagian paling bawah SQL dengan UUID tersebut.
6. Buka Project Settings > API. Salin Project URL dan anon/public key.
7. Isi `supabase-config.js` dengan Project URL dan anon/public key. Jangan pernah memasukkan `service_role` key ke frontend.
8. Deploy folder ini ke GitHub dan hubungkan repo ke Vercel.

## Admin
- Buka `/admin.html`, login dengan email/password user owner.
- Upload foto profil, CV PDF, dan tambahkan project.
- Public visitors hanya dapat membaca konten yang dipublikasikan.
- Akses tulis dibatasi melalui Row Level Security dan daftar UUID admin di tabel `portfolio_admins`.

## Catatan keamanan & publikasi
- Jangan unggah screenshot dashboard BNI yang masih memperlihatkan data internal, nama nasabah, target, pipeline, atau informasi nonpublik. Dashboard project saat ini ditampilkan sebagai visual konsep generik; screenshot asli belum dipasang.
- Pastikan izin publikasi foto rekan kerja dan dokumentasi acara sudah diperoleh.
- CV dan foto yang diunggah melalui admin akan menjadi publik setelah dipublikasikan.
- File `supabase-config.js` hanya boleh berisi Project URL dan anon/public key. Jangan pernah menyimpan password atau service_role key di repositori.


## Mengaktifkan Gallery Management
1. Setelah mengunggah versi website terbaru ke GitHub, buka Supabase SQL Editor.
2. Jalankan seluruh isi `GALLERY-SETUP.sql` satu kali.
3. Buka `/admin.html`, login dengan akun owner.
4. Di bagian **Professional Activities Gallery**, tambahkan dokumentasi: judul, deskripsi, foto, dan urutan tampil.
5. Foto akan muncul di website publik setelah tersimpan dan berstatus Published.
6. Gunakan tombol Edit, Unpublish/Publish, dan Delete untuk mengelola dokumentasi.

Gallery memakai bucket `portfolio-media` yang sudah ada. Tidak perlu membuat bucket baru.
