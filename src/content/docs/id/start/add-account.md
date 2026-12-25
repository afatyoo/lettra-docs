---
title: "Tambah akun"
description: "Masuk dengan JMAP, IMAP, POP3, atau Exchange, dan menambah akun kedua."
sidebar:
  order: 3
---

Layar pertama meminta alamat email. Langkah berikutnya tergantung server Anda.

![Layar masuk](../../../../assets/screens/id/login.webp)

## JMAP

1. Ketik alamat email, lalu klik **Masuk**.
2. Browser membuka halaman login server Anda. Masuk di sana dan izinkan aksesnya.
3. Kembali ke Lettra. Kotak Masuk akan muncul.

Kalau Lettra tidak menemukan servernya, klik **Isi alamat server sendiri** dan ketik alamatnya, misalnya `https://mail.contoh.co.id`.

Anda yang mengelola servernya? Lihat [Menyiapkan server JMAP](/id/server/jmap-server/).

## IMAP dan POP3

1. Klik **IMAP** atau **POP3** di bawah form masuk.
2. Isi alamat email dan password, lalu klik **Cari pengaturan server**.
3. Periksa pengaturan yang ditemukan. Kalau tertulis itu tebakan, cocokkan dengan pengaturan dari penyedia email Anda.
4. Klik **Tes koneksi**.
5. Setelah kedua server menampilkan "berhasil masuk", klik **Tambah akun**.

Port yang umum: 993 untuk IMAP, 995 untuk POP3, dan 465 atau 587 untuk mengirim.

**Password ditolak?** Gmail dan beberapa penyedia lain tidak menerima password biasa di sini. Buat sandi aplikasi di pengaturan keamanan akun Anda, lalu pakai sandi itu.

**Sertifikat tidak dipercaya?** Ini biasa terjadi di server dengan sertifikat buatan sendiri. Klik **Periksa sertifikat server ini**, cocokkan sidik jarinya dengan admin server, baru klik **Percayai sertifikat ini**.

POP3 hanya mengambil Kotak Masuk. Tanda baca, bintang, tugas, dan catatan tetap di komputer ini.

## Exchange

1. Klik **Exchange**.
2. Isi alamat email dan password.
3. Klik **Cari alamat EWS otomatis (Autodiscover)**, atau ketik sendiri nama servernya.
4. Tes koneksinya, lalu tambahkan akunnya.

Microsoft 365 tidak didukung.

## Tambah akun lain

Klik alamat email Anda di atas sidebar, lalu pilih **Tambah akun…**. Semua akun disinkronkan di latar belakang. Lihat [Beberapa akun](/id/guide/read-and-organize/#beberapa-akun).
