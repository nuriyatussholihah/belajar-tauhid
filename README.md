# Belajar Aqidatul Awam & Tauhid

Web belajar ringan, interaktif, dan mobile-first untuk menghafal Aqidatul Awam, sifat 20 Allah, sifat Rasul, serta ringkasan Ta'lim Muta'allim untuk persiapan ujian santri / madrasah.

## Fitur Utama

- 📋 **Tabel Perbandingan 20 Sifat Wajib & Muhal**: Disertai tulisan Arab (Amiri), transliterasi Latin, dan arti bahasa Indonesia per kelompok sifat (Nafsiyyah, Salbiyyah, Ma'ani, Ma'nawiyyah).
- 🧠 **Mode Hafalan Interaktif**: Pilihan untuk menyembunyikan kolom sifat muhal, arti, atau keduanya. Cukup ketuk (tap) sel bertanda 👆 untuk membuka jawaban.
- 🎴 **Flashcard Sifat**: Kartu bolak-balik dengan animasi 3D flip (depan: wajib, belakang: muhal & arti) dengan opsi urut atau acak (shuffle).
- 🌙 **Sifat Rasul & Jaiz**: Sifat wajib (4), muhal (4), jaiz rasul, dan sifat jaiz Allah.
- 📝 **3 Mode Kuis**:
  - **Pilihan Ganda (PG)**: Soal otomatis wajib ↔ muhal dan arti dengan penjelasan langsung.
  - **Cocokkan Pasangan (Matching)**: Tarik / pilih sifat wajib di kiri dan muhal-nya di kanan.
  - **Kuis Isian**: Latihan mengetik nama sifat berdasarkan urutan nomor atau arti.
- 🔄 **Ulangi Soal yang Salah**: Menandai dan mengulang khusus sifat yang sering keliru.
- 📊 **Progres Otomatis**: Tersimpan di memori perangkat (localStorage) tanpa perlu login/akun.
- 🌙 **Mode Gelap & Ukuran Huruf Arab**: Nyaman dibaca di malam hari dan ukuran tulisan Arab dapat diatur (A- / A+).
- 📜 **Ta'lim Muta'allim**: Ringkasan 13 pasal adab menuntut ilmu dan 6 syarat mendapatkan ilmu.

## Struktur File

```text
├── index.html        # Halaman utama aplikasi
├── css/
│   └── style.css     # Styling responsif, mobile-first, & tema gelap
├── js/
│   ├── data.js       # Database konten & materi (mudah dikoreksi/diedit)
│   ├── tabel.js      # Logika tabel perbandingan, hafalan, & flashcard
│   ├── kuis.js       # Mesin generator kuis PG, pasangan, & isian
│   └── app.js        # Navigasi router, pengaturan, & local storage
└── README.md
```

## Menjalankan secara Lokal

Aplikasi ini murni statis (HTML/CSS/Vanilla JavaScript). Cukup buka file `index.html` langsung di browser, atau jalankan menggunakan server lokal sederhana:

```bash
# Python
python -m http.server 8000
```
Lalu akses `http://localhost:8000`.

## Deployment ke GitHub Pages

1. Masuk ke pengaturan repositori di GitHub (**Settings** > **Pages**).
2. Pada bagian **Build and deployment**, pilih branch `main` dan folder `/ (root)`.
3. Klik **Save**, dan situs akan otomatis aktif melalui URL `https://<username>.github.io/<repo-name>/`.
