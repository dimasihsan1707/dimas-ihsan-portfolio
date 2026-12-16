# Dimas Ihsan Pangestu — Portfolio CMS

Portfolio publik dengan tema Executive Ivory, Midnight Navy, dan Champagne Gold. Seluruh copy dan data halaman utama dibaca dari Supabase `portfolio_site_content` dan dikelola melalui `/admin.html`.

## Deploy
1. Ekstrak ZIP dan upload seluruh isi folder ke root repository GitHub (replace versi lama).
2. Commit ke branch `main`; Vercel akan deploy otomatis.
3. Di Supabase SQL Editor, jalankan `FULL-CMS-SETUP.sql` satu kali.
4. Jangan jalankan ulang setup lama kecuali memang diperlukan untuk memperbaiki tabel gallery/storage.
5. Buka `/admin.html` dan login menggunakan akun owner Supabase Auth yang sudah terdaftar di `portfolio_admins`.

## Mengedit konten
- Login di `/admin.html`.
- Setiap bagian memiliki editor JSON tersendiri: Profile, Intro Strip, About, Experience, Expertise, Projects, Activities heading, Education, Contact, Navigation.
- Edit nilai lalu klik tombol Simpan pada bagian tersebut.
- Daftar seperti pengalaman, skill, project, quick facts, dan credentials berupa array JSON. Pertahankan tanda kutip, kurung kurawal, koma, dan format JSON.
- Foto profil dan CV dapat diunggah langsung melalui bagian Profile Photo & CV.
- Dokumentasi kegiatan dapat ditambah, diedit, diurutkan, dipublish/unpublish, dan dihapus melalui Professional Activities Gallery.
- Refresh website publik setelah menyimpan perubahan.

## Keamanan
- `supabase-config.js` hanya memuat Project URL dan publishable/anon key. Jangan masukkan `service_role` key atau password.
- Pastikan RLS aktif dan fungsi `public.is_portfolio_admin()` serta tabel `portfolio_admins` dari setup awal tetap ada.
- Public visitor hanya dapat membaca konten yang published. Hanya user owner yang dapat mengubah CMS.
- CV, foto, dan dokumentasi yang diunggah ke bucket publik akan dapat dilihat publik.
- Jangan publikasikan data nasabah, data internal BNI, atau dashboard yang belum mendapat izin publikasi.


## Update deploy Desember 2026
- Daftar project bawaan dikosongkan; project dapat ditambahkan melalui Admin Portal.
- Label navigasi dan judul section menggunakan Bahasa Indonesia yang lebih mudah dipahami.
- Scroll reveal aktif saat section dan kartu masuk ke layar.
- Jika database Supabase sudah berisi konten lama, jalankan `UPDATE-CONTENT-DEFAULTS.sql` satu kali agar project bawaan di database ikut kosong. Jangan jalankan ulang setelah kamu mulai mengisi project sendiri.
