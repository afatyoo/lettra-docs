---
title: "Compare account types"
description: "Which features work on JMAP, IMAP, POP3 and Exchange accounts."
sidebar:
  order: 1
---

| Feature | JMAP | IMAP | POP3 | Exchange |
|---|---|---|---|---|
| Folders on the server | Yes | Yes | Inbox only | Yes |
| Labels | Synced | Synced | This computer | This computer |
| Rules | On the server | On the server with ManageSieve, otherwise in Lettra | In Lettra | In Lettra |
| Automatic reply | Yes | With ManageSieve | No | Yes |
| Contacts | Yes, if the server offers them | With CardDAV | No | Yes |
| Calendar | Yes, if the server offers it | With CalDAV | No | Yes |
| Tasks and notes | Synced | Synced | This computer | Synced |
| Encryption | Yes | Yes | Yes | Yes |
| Snooze, send later, undo send | Yes | Yes | Yes | Yes |

"In Lettra" means a rule only works while Lettra is open.

Snooze times, scheduled emails, templates and signatures are always stored on the computer where you made them.

Exchange support is experimental. It has been tested with Stalwart, not with Microsoft Exchange itself.
