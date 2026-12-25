---
title: "Instal Lettra"
description: "Memasang Lettra di macOS, Windows, atau Linux, dan melewati peringatan pertama."
sidebar:
  order: 2
---

Unduh berkas untuk sistem Anda dari [halaman rilis](https://github.com/afatyoo/Lettra/releases/latest). Unduh Lettra hanya dari sana atau dari lettra.afatyo.web.id.

| Sistem | Berkas |
|---|---|
| macOS 11 ke atas, Apple Silicon dan Intel | `.dmg` |
| Windows 10 dan 11 | `x64-setup.exe` |
| Debian, Ubuntu, Mint | `.deb` |
| Fedora, openSUSE | `.rpm` |
| Distribusi Linux lain | `.AppImage` |

## macOS

1. Buka berkas `.dmg`, lalu seret Lettra ke Applications.
2. Buka Lettra. macOS bilang pengembangnya tidak bisa diverifikasi. Klik **Done**.
3. Buka **System Settings > Privacy & Security**, gulir ke bagian Security, lalu klik **Open Anyway**.
4. Konfirmasi dengan kata sandi atau Touch ID.
5. macOS bertanya apakah Lettra boleh mengirim notifikasi. Jawab sebelum menutup Lettra, karena macOS menganggap tidak dijawab sebagai penolakan.

Di macOS 14 atau yang lebih lama, klik kanan Lettra di Applications, pilih **Open**, lalu **Open** sekali lagi.

## Windows

1. Jalankan berkas setup.
2. Kalau muncul "Windows protected your PC", klik **More info**, lalu **Run anyway**.
3. Ikuti langkah instalasinya.

## Linux

Lettra butuh komputer Intel atau AMD 64 bit dan WebKitGTK 4.1, yang sudah ada di Ubuntu 22.04, Debian 12, Fedora 38, dan versi sesudahnya.

```bash
# Debian, Ubuntu, Mint
sudo apt install ./lettra_*_amd64.deb

# Fedora
sudo dnf install ./lettra-*.x86_64.rpm

# openSUSE
sudo zypper install ./lettra-*.x86_64.rpm
```

Untuk `.AppImage`, beri izin jalan dengan `chmod +x`, lalu jalankan. Simpan di folder yang bisa Anda tulis supaya pembaruan bisa menggantinya.

Password disimpan di GNOME Keyring atau KWallet, jadi salah satunya harus terpasang dan terbuka. Di GNOME, ikon tray butuh ekstensi AppIndicator.

Supaya tautan email dibuka dengan Lettra:

```bash
xdg-mime default lettra.desktop x-scheme-handler/mailto
```

## Kenapa peringatannya muncul

Untuk menghilangkannya perlu sertifikat berbayar dari Apple dan untuk Windows. Lettra belum punya. Setiap pembaruan tetap ditandatangani dengan kunci Lettra sendiri, dan aplikasi memeriksanya sebelum memasang apa pun.

Berikutnya: [tambah akun](/id/start/add-account/).
