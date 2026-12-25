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

## Exchange keys

To send someone encrypted email, you need their public key, and they need yours.

- **Give yours:** click **Share** next to your key and send them the file.
- **Get theirs:** when an email includes the sender's key, click **Save the sender's key**. You can also import a file under **Other people's keys**.

Compare the fingerprint with the other person over the phone or in person. Lettra does not look up keys online.

## Send

In the compose window, turn on **Sign** or **Encrypted**. If a recipient has no key, Lettra tells you and does not send the email. It only goes out unencrypted if you turn encryption off yourself.

To sign everything, tick **Sign every new email from this account** in the Encryption settings.

## Read

Lettra opens encrypted email by itself when it has your key. A line above the email says who signed it. Take a warning that the signature does not match seriously: the email may have been changed on the way.
