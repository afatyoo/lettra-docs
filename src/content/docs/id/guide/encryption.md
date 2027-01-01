---
title: "Enkripsi dan tanda tangan"
description: "Mengenkripsi dan menandatangani email dengan OpenPGP atau S/MIME, dan mencadangkan kunci."
sidebar:
  order: 5
---

Tanda tangan membuktikan email benar dari Anda. Enkripsi membuat isi dan lampirannya hanya bisa dibaca penerima. Keduanya jalan di semua jenis akun, dengan OpenPGP atau S/MIME.

:::caution[Perhatian]
Enkripsinya belum ditinjau ahli dari luar. Jangan mengandalkannya untuk hal yang benar-benar harus rahasia. Subjek, alamat, dan waktu email tidak pernah dienkripsi.
:::

![Pengaturan enkripsi](../../../../assets/screens/id/encryption.webp)

## Siapkan kunci Anda

1. Buka **Pengaturan > Enkripsi**.
2. Klik **Buat kunci OpenPGP**. Kalau sudah punya kunci atau sertifikat S/MIME (`.p12`), klik **Impor dari berkas**.
3. Klik **Cadangkan**, pilih kata sandi, lalu simpan berkasnya di tempat yang aman.

:::danger[Jangan lewatkan cadangan]
Kalau kunci Anda hilang, email yang dienkripsi untuk kunci itu tidak bisa dibuka lagi selamanya. Tidak ada yang bisa memulihkannya.
:::

## Perlindungan post-quantum

Komputer kuantum yang besar memang belum ada, tetapi orang bisa menyimpan email terenkripsi Anda sekarang lalu mencoba membukanya nanti. Untuk berjaga dari itu, centang **Tambah perlindungan post-quantum** saat membuat kunci OpenPGP. Lettra lalu menambahkan kunci ML-KEM-768 dengan X25519 (RFC 9980) di samping kunci yang biasa.

- Perlindungan ini jalan hanya kalau Anda dan semua penerima punya kunci seperti ini. Jendela tulis memberi tahu saat perlindungannya aktif.
- Orang yang aplikasinya belum mendukung tetap bisa mengirim ke kunci Anda, dengan enkripsi biasa.
- Tanda tangannya tetap Ed25519, dan S/MIME belum punya pilihan post-quantum.
- Thunderbird bisa memakai kunci yang Anda bagikan, tetapi belum bisa mengimpor cadangan kunci pribadinya. GnuPG bisa mengimpor cadangannya, tetapi tidak bisa membuka email dengan perlindungan post-quantum.

Kunci yang sudah Anda punya tidak berubah. Buat kunci baru, bagikan lagi, dan simpan kunci lama supaya email lama tetap bisa dibuka.

## Bertukar kunci

Untuk mengirim email terenkripsi, Anda butuh kunci publik penerimanya, dan dia butuh kunci publik Anda.

- **Memberi kunci Anda:** klik **Bagikan** di samping kunci Anda, lalu kirim berkasnya.
- **Mendapat kunci dia:** kalau emailnya menyertakan kunci, klik **Simpan kunci pengirim**. Berkas kunci juga bisa diimpor di **Kunci orang lain**.

Cocokkan sidik jarinya dengan orangnya lewat telepon atau langsung.

### Cari kunci di domain email

Mulai versi 0.2.0, Lettra bisa menanyakan kunci OpenPGP penerima ke domain emailnya (Web Key Directory). Nyalakan **Cari kunci OpenPGP penerima di domain emailnya** di **Pengaturan > Enkripsi**. Awalnya mati, karena domain itu jadi tahu alamat yang Anda cari dan alamat IP Anda.

Saat Anda mengenkripsi email ke orang yang kuncinya belum ada, Lettra menampilkan kunci yang ditemukan beserta sidik jarinya. Kunci itu baru dipakai setelah Anda klik **Simpan dan pakai**.

## Mengirim

Di jendela tulis, nyalakan **Tanda tangani** atau **Dienkripsi**. Kalau ada penerima yang belum punya kunci, Lettra memberi tahu dan tidak mengirim emailnya. Email hanya terkirim tanpa enkripsi kalau Anda sendiri yang mematikan enkripsinya.

Untuk menandatangani semuanya, centang **Tandatangani semua email baru dari akun ini** di pengaturan Enkripsi.

## Membaca

Lettra membuka email terenkripsi dengan sendirinya kalau kuncinya ada. Baris di atas email menunjukkan siapa yang menandatanganinya. Kalau ada peringatan tanda tangan tidak cocok, tanggapi dengan serius: isinya mungkin berubah di jalan.
