# Jundan Arya Pratama Portfolio

Portfolio statis dengan form kontak yang menyimpan pesan ke Supabase melalui Vercel Serverless Function.

## Deploy ke Vercel

1. Import repository GitHub ini ke Vercel.
2. Framework preset: Other.
3. Tambahkan environment variables berikut di Vercel:
   - SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY
   - EDIT_PIN (opsional, default: 122708)
4. Deploy ulang setelah environment variables tersimpan.

SUPABASE_SERVICE_ROLE_KEY dan EDIT_PIN hanya digunakan di serverless function dan tidak boleh dimasukkan ke HTML, CSS, atau JavaScript browser.

## Siapkan Supabase

1. Buka SQL Editor di project Supabase.
2. Jalankan isi file supabase/schema.sql.
3. Pesan dari form kontak akan masuk ke tabel public.contact_messages.

## Preview lokal

Halaman dapat dibuka langsung sebagai file statis. Pada mode file://, form hanya menampilkan notifikasi preview karena endpoint /api/contact tersedia setelah dijalankan melalui Vercel.
