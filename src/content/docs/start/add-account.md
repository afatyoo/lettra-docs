---
title: "Add your account"
description: "Sign in with JMAP, IMAP, POP3 or Exchange, and add a second account."
sidebar:
  order: 3
---

The first screen asks for your email address. What happens next depends on your server.

![The sign in screen](../../../assets/screens/en/login.webp)

## JMAP

1. Type your email address and click **Sign in**.
2. Your browser opens your server's sign in page. Sign in there and allow access.
3. Go back to Lettra. Your inbox appears.

If Lettra cannot find the server, click **Enter a server address yourself** and type its address, for example `https://mail.example.com`.

Running the server yourself? See [Set up a JMAP server](/server/jmap-server/).

## IMAP and POP3

1. Click **IMAP** or **POP3** below the sign in form.
2. Enter your email address and password, then click **Find server settings**.
3. Check the settings that Lettra found. When it says they are a guess, compare them with the settings from your provider.
4. Click **Test connection**.
5. When both servers say "signed in", click **Add account**.

Typical ports are 993 for IMAP, 995 for POP3, and 465 or 587 for sending.

**Password refused?** Gmail and some other providers do not accept your normal password here. Create an app password in your provider's security settings and use that.

**Certificate not trusted?** This is common on servers with a self signed certificate. Click **Check this server's certificate**, compare the fingerprint with your server admin, and only then click **Trust this certificate**.

POP3 only fetches the inbox. Read marks, stars, tasks and notes stay on this computer.

## Exchange

1. Click **Exchange**.
2. Enter your email address and password.
3. Click **Find the EWS address automatically (Autodiscover)**, or type the server name yourself.
4. Test the connection and add the account.

Microsoft 365 is not supported.

## Add another account

Click your email address at the top of the sidebar and choose **Add account…**. All accounts sync in the background. See [Several accounts](/guide/read-and-organize/#several-accounts).
