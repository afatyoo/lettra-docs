---
title: "Mengatasi masalah"
description: "Solusi untuk masalah login, sinkronisasi, pengiriman, dan notifikasi."
sidebar:
  order: 1
---

## Tidak bisa masuk

- **Password ditolak (IMAP, POP3, Exchange).** Penyedia Anda mungkin butuh sandi aplikasi. Buat di pengaturan keamanannya.
- **Sertifikat tidak dipercaya.** Lihat [Sertifikat tidak dipercaya](/id/start/add-account/#imap-dan-pop3). Tanya admin dulu sebelum memercayai sertifikat.
- **Browser menampilkan error (JMAP).** Kemungkinan server belum mengenal Lettra. Kirim [halaman ini](/id/server/jmap-server/) ke admin Anda.
- **Microsoft 365 atau Outlook.com.** Keduanya butuh cara login yang belum didukung Lettra.

## Email baru tidak masuk

1. Klik **Sinkronkan** di atas daftar.
2. Lihat apakah ada pesan soal koneksi atau sesi di bagian atas jendela. Kalau sesinya berakhir, masuk lagi.
3. Periksa apakah ada [aturan](/id/guide/rules/) yang memindahkannya, dan lihat folder Junk.
4. Periksa **Pengaturan > Umum > Sinkronisasi**. Dengan **Manual saja**, Lettra tidak memeriksa secara berkala.

## Email tidak terkirim

Lihat Kotak Keluar di sidebar. Di sana ada email yang menunggu beserta alasannya. Email terjadwal hanya berangkat selama Lettra terbuka.

## Notifikasi tidak muncul

Lihat [Notifikasi](/id/guide/settings-and-notifications/#notifikasi).

## Kontak atau kalender tidak ada

Di JMAP, admin harus mengizinkan scope contacts dan calendars. Setelah itu keluar, lalu masuk lagi. Di IMAP, [atur server CalDAV dan CardDAV](/id/guide/calendar/#akun-imap).

## Email terenkripsi tidak terbuka

Emailnya dienkripsi untuk kunci yang tidak ada di komputer ini. Impor cadangan Anda di **Pengaturan > Enkripsi**.

## macOS terus meminta Keychain

Lettra menyimpan password di Keychain macOS. Setelah pembaruan, macOS bisa bertanya lagi karena aplikasinya belum ditandatangani Apple. Pilih **Always Allow**.

## Linux: password tidak tersimpan

Pasang dan buka GNOME Keyring atau KWallet, lalu tambahkan akunnya lagi.

## Masih belum beres?

Buka [issue di GitHub](https://github.com/afatyoo/Lettra/issues). Sebutkan sistem Anda, versi Lettra dari **Pengaturan > Tentang**, jenis akun, dan langkahnya. Jangan pernah menulis password atau isi email pribadi di sana.

Untuk masalah keamanan, ikuti [kebijakan keamanan](https://github.com/afatyoo/Lettra/blob/main/SECURITY.md).
