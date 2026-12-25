---
title: "Import from Outlook"
description: "Bring email, contacts, events, tasks and notes over from a .pst file."
sidebar:
  order: 9
---

Lettra reads Outlook data files (`.pst`), including files from Outlook 97 to 2002.

## Get the file

In Outlook, open **File > Open & Export > Import/Export**, choose **Export to a file**, then **Outlook Data File (.pst)**. If you already have a `.pst` file, use that.

## Import it

1. Close Outlook, so it is not using the file.
2. In Lettra, open **Settings > Import** and click **Choose .pst file**.
3. Tick the folders you want.
4. Choose where they go: a new folder, which Lettra names for you, or an existing one.
5. Start the import and keep Lettra open until it is done.

Your Outlook folders keep their layout. If you import the same file again, emails that are already there are skipped.

## What comes along

| Item | Where |
|---|---|
| Email with attachments | JMAP, IMAP and Exchange accounts |
| Tasks and notes | Every account type |
| Contacts and events | JMAP and Exchange accounts, and IMAP accounts with a CardDAV and CalDAV server |

Journal entries are not imported.
