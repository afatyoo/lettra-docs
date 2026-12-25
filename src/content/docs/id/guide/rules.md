---
title: "Aturan dan balasan otomatis"
description: "Merapikan email masuk secara otomatis, memblokir pengirim, dan membalas saat Anda tidak ada."
sidebar:
  order: 4
---

## Buat aturan

1. Buka **Pengaturan > Aturan**, lalu klik **Tambah aturan**.
2. Beri nama aturannya.
3. Di **Syarat**, tentukan email mana yang kena, misalnya Dari mengandung `newsletter`.
4. Di **Tindakan**, tentukan yang terjadi, misalnya pindah ke folder, beri label, atau beri bintang.
5. Simpan aturannya, lalu klik **Simpan aturan**.

Aturan dijalankan dari atas ke bawah. Centang **Berhenti memproses aturan lain** kalau aturan berikutnya tidak boleh ikut memproses email itu.

## Di mana aturan berjalan

| Akun | Aturan berjalan |
|---|---|
| JMAP | Di server, terus menerus |
| IMAP dengan ManageSieve | Di server, terus menerus |
| IMAP lain, POP3, Exchange | Di Lettra, hanya selama Lettra terbuka |

Kalau server Anda sudah punya skrip filter dari aplikasi lain, Lettra menampilkannya tapi tidak mengubahnya. **Ganti dengan aturan Lettra** menonaktifkan skrip itu.

## Blokir pengirim

Buka email dari pengirim itu, lalu pilih **Opsi lainnya > Blokir pengirim**. Email berikutnya dari dia masuk ke Junk. Akun POP3 tidak punya folder Junk, jadi di sana emailnya dihapus. Untuk membuka blokir, hapus aturannya di **Pengaturan > Aturan**.

## Balasan otomatis

Buka **Pengaturan > Balasan otomatis**, aktifkan, pilih tanggalnya, lalu tulis pesannya. Ini jalan di JMAP, Exchange, dan server IMAP dengan ManageSieve. Kalau bagian ini tidak ada, server Anda tidak menyediakannya.
