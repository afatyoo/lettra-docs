---
title: "Privasi dan data Anda"
description: "Yang disimpan Lettra di komputer, ke mana Lettra tersambung, dan cara menghapusnya."
sidebar:
  order: 3
---

Lettra tidak punya server sendiri, tidak perlu daftar akun, tidak ada iklan, dan tidak ada pelacakan pemakaian.

## Yang tetap di komputer Anda

- Salinan email, kontak, acara, tugas, dan catatan, supaya cepat dibuka dan bisa dipakai tanpa internet. Salinan ini tidak dienkripsi oleh Lettra. Nyalakan FileVault (macOS), BitLocker (Windows), atau LUKS (Linux) untuk melindungi disknya.
- Draft, template, tanda tangan, waktu tunda, dan pengaturan.
- Password dan token login, di Keychain (macOS), Credential Manager (Windows), atau Secret Service (Linux).

## Email terenkripsi

- Kunci pribadi Anda tetap di komputer ini, disegel dengan kunci yang disimpan di tempat penyimpanan password yang sama. Lettra tidak pernah mengunggahnya. Kalau hilang tanpa cadangan, email yang dienkripsi untuk kunci itu tidak bisa dibuka lagi.
- Email terenkripsi disimpan dalam bentuk terenkripsi dan dibuka di memori setiap kali dibaca. Isi yang sudah dibuka tidak disimpan dan tidak muncul di pencarian.
- Draft dan email yang menunggu di Kotak Keluar disimpan di komputer ini tanpa enkripsi. Mulai versi 0.2.0, yang Anda tandai untuk dienkripsi disegel dengan kunci di penyimpanan kata sandi sistem. Draft yang Anda tandai untuk dienkripsi tidak disalin ke server.
- Subjek, alamat, dan waktu email terenkripsi tidak dienkripsi. Server email bisa membacanya.
- Kalau ada penerima yang belum punya kunci, Lettra tidak mengirim emailnya, bukan mengirimnya tanpa enkripsi.
- Lettra tidak mencari kunci di internet, kecuali Anda menyalakannya (versi 0.2.0 ke atas, awalnya mati). Lettra tidak bertanya ke penerbit sertifikat apakah suatu sertifikat dicabut.

## Ke mana Lettra tersambung

| Tujuan | Kapan | Yang dikirim |
|---|---|---|
| Server email, kalender, dan kontak Anda | Selama Lettra terbuka | Yang diperlukan untuk login, sinkronisasi, dan mengirim |
| Alamat di bawah domain email Anda, dan DNS | Saat menambah akun | Alamat email atau domainnya, untuk mencari pengaturan server |
| `autoconfig.thunderbird.net` | Saat menambah akun dan domain Anda tidak mengumumkan pengaturannya | Hanya bagian domain dari alamat email |
| `github.com` | Saat memeriksa pembaruan | Permintaan unduhan biasa. GitHub melihat alamat IP Anda |
| Server gambar di dalam email | Hanya setelah Anda mengizinkan gambar untuk email atau pengirim itu | Permintaan gambar biasa. Pengirim bisa tahu Anda membukanya |
| Domain email penerima | Hanya kalau Anda menyalakan pencarian kunci, saat mengenkripsi email ke orang yang kuncinya belum ada | Alamat yang dicari. Domain itu melihat alamat IP Anda |
| Alamat berhenti berlangganan sebuah newsletter | Hanya saat Anda menekan berhenti berlangganan | Permintaan yang diminta newsletter itu |

Saat menambah akun Exchange, Lettra juga mencoba masuk ke alamat Exchange yang umum di bawah domain email Anda untuk mencari yang benar.

## Menghapus data Anda

Menghapus akun di Lettra ikut menghapus salinan lokalnya beserta password atau token loginnya. Draft yang belum selesai tetap ada di komputer ini sampai Anda membuangnya, jadi buang dulu kalau tidak mau disimpan. Kunci OpenPGP dan S/MIME dipakai bersama oleh semua akun dan juga tetap ada, sampai Anda menghapusnya di **Pengaturan > Enkripsi**. Email di server tidak terpengaruh.
