---
title: "Encrypt and sign email"
description: "Use OpenPGP or S/MIME to encrypt and sign email, and back up your key."
sidebar:
  order: 5
---

Signing proves that an email is from you. Encrypting makes its text and attachments readable only by the recipients. Both work on every account type, with OpenPGP or S/MIME.

:::caution
The encryption has not been reviewed by an outside expert. Do not rely on it for anything that must stay secret. The subject, addresses and time of an email are never encrypted.
:::

![Encryption settings](../../../assets/screens/en/encryption.webp)

## Set up your key

1. Open **Settings > Encryption**.
2. Click **Create an OpenPGP key**. If you already have a key or an S/MIME certificate (`.p12`), click **Import from a file**.
3. Click **Back up**, choose a password, and store the file somewhere safe.

:::danger[Do not skip the backup]
If you lose your key, email encrypted for it can never be opened again. Nobody can recover it for you.
:::

## Post-quantum protection

Large quantum computers do not exist yet, but someone could store your encrypted email now and try to open it later. When you create an OpenPGP key, tick **Add post-quantum protection** to guard against that. Lettra then adds an ML-KEM-768 with X25519 key (RFC 9980) next to the usual one.

- It works only when you and every recipient have a key like this. The compose window tells you when it applies.
- Someone whose app does not support it can still send to your key, with the usual encryption.
- Signatures still use Ed25519, and S/MIME has no post-quantum option.
- Thunderbird can use the key you share, but cannot import the backup of your private key yet. GnuPG imports the backup, but cannot open email that has post-quantum protection.

A key you already have does not change. Create a new one, share it again, and keep the old one so you can still open older email.

## Exchange keys

To send someone encrypted email, you need their public key, and they need yours.

- **Give yours:** click **Share** next to your key and send them the file.
- **Get theirs:** when an email includes the sender's key, click **Save the sender's key**. You can also import a file under **Other people's keys**.

Compare the fingerprint with the other person over the phone or in person.

### Look up keys at the email domain

From version 0.2.0, Lettra can ask the recipient's email domain for their OpenPGP key (Web Key Directory). Turn on **Look up recipients' OpenPGP keys at their email domain** in **Settings > Encryption**. It is off by default, because that domain then knows which address you looked for and your IP address.

When you encrypt an email to someone whose key you do not have, Lettra shows the key it found and its fingerprint. It is only used after you click **Save and use**.

## Send

In the compose window, turn on **Sign** or **Encrypted**. If a recipient has no key, Lettra tells you and does not send the email. It only goes out unencrypted if you turn encryption off yourself.

To sign everything, tick **Sign every new email from this account** in the Encryption settings.

## Read

Lettra opens encrypted email by itself when it has your key. A line above the email says who signed it. Take a warning that the signature does not match seriously: the email may have been changed on the way.
