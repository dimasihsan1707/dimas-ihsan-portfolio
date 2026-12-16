-- Jalankan SATU KALI setelah deploy untuk memperbarui konten awal di Supabase.
-- Hanya mengosongkan daftar project bawaan dan memperbarui label navigasi/section.
update public.portfolio_site_content
set content = jsonb_set(
  jsonb_set(
    jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            jsonb_set(content, '{projects,items}', '[]'::jsonb, true),
            '{projects,label}', '"04 / PROJECT PILIHAN"'::jsonb, true),
          '{projects,heading}', '"Project yang"'::jsonb, true),
        '{projects,emphasis}', '"akan saya bagikan."'::jsonb, true),
      '{projects,description}', '"Bagian ini akan diisi dengan project dan hasil pekerjaan yang siap dibagikan."'::jsonb, true),
    '{navigation}', '{"about":"Tentang Saya","experience":"Pengalaman","expertise":"Keahlian","projects":"Project","activities":"Aktivitas","contact":"Kontak"}'::jsonb, true),
  '{about,label}', '"01 / TENTANG SAYA"'::jsonb, true)
where content_key = 'main';
