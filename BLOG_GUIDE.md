# Menambahkan artikel blog

Setiap artikel dibuat sebagai file Markdown baru di folder `content/blog/`.

Contoh nama file: `2026-12-04-belajar-laravel.md`

Isi file:

```md
---
title: "Belajar Laravel dari Dasar"
date: "2026-12-04"
category: "Programming"
excerpt: "Catatan singkat tentang proses belajar Laravel."
---

## Awal tulisan

Tulis isi artikel di sini menggunakan Markdown.

Kamu bisa memakai **teks tebal**, *teks miring*, daftar, tautan, gambar, dan heading.
```

Setelah file disimpan dan di-push ke GitHub, GitHub Actions akan membangun ulang website. Artikel akan otomatis muncul di bagian Blog. Tidak perlu mengubah `src/App.jsx` setiap kali menambah artikel.

Tanggal memakai format `YYYY-MM-DD`. Jika `excerpt` tidak diisi, ringkasan akan diambil dari paragraf awal artikel.
