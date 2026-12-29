---
title: "Install Lettra"
description: "Install Lettra on macOS, Windows or Linux and get past the first warning."
sidebar:
  order: 2
---

Download the file for your system from the [releases page](https://github.com/afatyoo/Lettra/releases/latest). On Linux you can [add the Lettra repository](#linux) instead. Only get Lettra from there, from lettra.afatyo.web.id or from packages.lettra.afatyo.web.id.

| System | File |
|---|---|
| macOS 11 or newer, Apple Silicon and Intel | `.dmg` |
| Windows 10 and 11 | `x64-setup.exe` |
| Debian, Ubuntu, Mint | `.deb` |
| Fedora, openSUSE | `.rpm` |
| Other Linux distributions | `.AppImage` |

## macOS

1. Open the `.dmg` and drag Lettra to Applications.
2. Open Lettra. macOS says it cannot verify the developer. Click **Done**.
3. Open **System Settings > Privacy & Security**, scroll down to Security, and click **Open Anyway**.
4. Confirm with your password or Touch ID.
5. macOS asks whether Lettra may send notifications. Answer before you quit Lettra, because macOS treats no answer as a refusal.

On macOS 14 or older, right click Lettra in Applications, choose **Open**, then **Open** again.

## Windows

1. Run the setup file.
2. If "Windows protected your PC" appears, click **More info**, then **Run anyway**.
3. Follow the installer.

## Linux

Lettra needs a 64 bit Intel or AMD computer and WebKitGTK 4.1, which Ubuntu 22.04, Debian 12, Fedora 38 and newer have.

### Add the repository

Do this once. After that, new versions arrive with your other system updates.

Debian, Ubuntu and Mint:

```bash
sudo mkdir -p /etc/apt/keyrings
sudo curl -fsSLo /etc/apt/keyrings/lettra.gpg https://packages.lettra.afatyo.web.id/lettra.gpg
sudo curl -fsSLo /etc/apt/sources.list.d/lettra.sources https://packages.lettra.afatyo.web.id/lettra.sources
sudo apt update
sudo apt install lettra
```

Fedora:

```bash
sudo curl -fsSLo /etc/yum.repos.d/lettra.repo https://packages.lettra.afatyo.web.id/lettra.repo
sudo dnf install lettra
```

openSUSE:

```bash
sudo zypper addrepo https://packages.lettra.afatyo.web.id/lettra.repo
sudo zypper install lettra
```

RHEL, Rocky Linux and AlmaLinux 10 should work with the Fedora commands once you turn on EPEL, but this is not tested yet. Version 9 does not work, because it has no WebKitGTK 4.1.

dnf and zypper ask you to accept the signing key. Check that its fingerprint is:

```text
7C27 6C88 50A5 40D2 DDDE  D36B 3195 681A 7EBE 475F
```

### Or install a downloaded file

```bash
# Debian, Ubuntu, Mint
sudo apt install ./lettra_*_amd64.deb

# Fedora
sudo dnf install ./lettra-*.x86_64.rpm

# openSUSE
sudo zypper install ./lettra-*.x86_64.rpm
```

For the `.AppImage`, make it executable with `chmod +x`, then run it. Keep it in a folder you can write to, so updates can replace it.

### After installing

Your passwords are kept in GNOME Keyring or KWallet, so one of them has to be installed and unlocked. On GNOME, the tray icon needs the AppIndicator extension.

To open email links with Lettra:

```bash
xdg-mime default lettra.desktop x-scheme-handler/mailto
```

## Why the warning appears

Removing it needs paid certificates from Apple and for Windows. Lettra does not have them yet. Every update is still signed with Lettra's own key, and the app checks that signature before it installs anything.

Next: [add your account](/start/add-account/).
