---
title: "Rules and automatic replies"
description: "Sort incoming email automatically, block senders and reply while you are away."
sidebar:
  order: 4
---

## Make a rule

1. Open **Settings > Rules** and click **Add rule**.
2. Give the rule a name.
3. Under **Conditions**, say which emails it applies to, for example From contains `newsletter`.
4. Under **Actions**, say what happens, for example move to a folder, add a label or star it.
5. Save the rule, then click **Save rules**.

Rules run from top to bottom. Tick **Stop processing other rules** when no later rule should touch the email.

## Where rules run

| Account | Rules run |
|---|---|
| JMAP | On the server, always |
| IMAP with ManageSieve | On the server, always |
| Other IMAP servers, POP3, Exchange | In Lettra, only while it is open |

If your server already has a filter script made in another app, Lettra shows it but does not change it. **Replace with Lettra rules** turns that script off.

## Block a sender

Open an email from that sender, then choose **More options > Block sender**. New email from them goes to Junk. POP3 accounts have no Junk folder, so there the email is deleted. To unblock, remove the rule in **Settings > Rules**.

## Automatic reply

Open **Settings > Auto-reply**, turn it on, choose the dates and write your message. This works on JMAP, on Exchange, and on IMAP servers with ManageSieve. If you do not see this section, your server does not offer it.
