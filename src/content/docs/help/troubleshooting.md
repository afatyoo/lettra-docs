---
title: "Troubleshooting"
description: "Fixes for sign in, sync, sending and notification problems."
sidebar:
  order: 1
---

## I cannot sign in

- **The password is refused (IMAP, POP3, Exchange).** Your provider may need an app password. Create one in its security settings.
- **The certificate is not trusted.** See [Certificate not trusted](/start/add-account/#imap-and-pop3). Ask your admin before you trust a certificate.
- **The browser shows an error (JMAP).** The server probably does not know Lettra yet. Send your admin [this page](/server/jmap-server/).
- **Microsoft 365 or Outlook.com.** These need a sign in that Lettra does not support.

## New email does not arrive

1. Click **Sync** above the list.
2. Look for a message about the connection or your session at the top of the window. If your session ended, sign in again.
3. Check whether a [rule](/guide/rules/) moved the email, and look in Junk.
4. Check the time under **Settings > General > Sync**. With **Manual only**, Lettra does not check on a schedule.

## An email was not sent

Look in the Outbox in the sidebar. It shows emails that are waiting and why. A scheduled email only leaves while Lettra is open.

## I get no notifications

See [Notifications](/guide/settings-and-notifications/#notifications).

## Contacts or calendar are missing

On JMAP, your admin has to allow the contacts and calendars scopes. Then sign out and sign in again. On IMAP, [set up a CalDAV and CardDAV server](/guide/calendar/#imap-accounts).

## An encrypted email does not open

It was encrypted for a key that is not on this computer. Import your backup in **Settings > Encryption**.

## macOS keeps asking for the Keychain

Lettra keeps your password in the macOS Keychain. After an update, macOS can ask again because the app is not signed by Apple yet. Choose **Always Allow**.

## Linux: my password is not saved

Install and unlock GNOME Keyring or KWallet, then add the account again.

## Still stuck?

Open an [issue on GitHub](https://github.com/afatyoo/Lettra/issues). Include your system, the Lettra version from **Settings > About**, the account type and the steps. Never post passwords or private email.

For a security problem, follow the [security policy](https://github.com/afatyoo/Lettra/blob/main/SECURITY.md) instead.
