---
title: 1,113 transfers in four days, and the two-person rule didn't stop them
date: 2026-12-26T16:00:00Z
tag: BANK FRAUD
summary: Attackers moved about ₹92 crore out of Bank of Maharashtra accounts, including one linked to India's cricket board. Police say they went after the system that decides who approves payments.
subject: Banking fraud
status: Incident
video_label: "1,113 TRANSFERS."
youtube: ZYLB-ycEyPE
steps:
  - Two-person approval only works if the system that assigns those two people is protected too. Lock down and monitor who can change user roles.
  - Alert on role changes, not just on payments. A new "checker" appearing out of nowhere is a warning sign.
  - Watch for unusual volume. Hundreds of transfers to dozens of new banks over a few days should trigger a hold.
  - Confirm very large payments through a second channel outside the banking system, such as a call to a known number.
  - Individuals and small businesses: turn on transaction alerts so you see every debit as it happens, and report anything unexpected to your bank immediately.
sources:
  - Business Standard, "BCCI, state scheme accounts hit in ₹92 cr Bank of Maharashtra cyber fraud" (Dec 19, 2026) | https://www.business-standard.com/industry/banking/bcci-state-scheme-accounts-hit-in-92-cr-bank-of-maharashtra-cyber-fraud-126121900978_1.html
  - Gujarat Samachar, "1,113 Transactions, 57 Banks" (Dec 2026) | https://english.gujaratsamachar.com/news/mumbai/1113-transactions-57-banks-how-cybercriminals-siphoned-off-rs-9254-crore-from-bank-of-maharashtra-76472850491
  - Dawn, "BCCI reports 'no financial loss'" (Dec 20, 2026) | https://www.dawn.com/news/2052568
---
Between December 14 and 17, 2026, money started leaving accounts at Bank of Maharashtra. By the time it stopped, there had been 1,113 transfers to accounts at 57 different banks, worth about ₹92 crore, or roughly 10 million US dollars.

One of the accounts hit was linked to the BCCI, India's cricket board.

## The rule that should have stopped it

Banks protect big payments with a rule called maker-checker. One person, the maker, creates a payment. A second person, the checker, has to approve it before it goes anywhere. On top of that, there is usually a one-time code.

The idea is simple: no single person can move a large amount of money alone.

## What the attackers went after

According to Pune police, the attackers didn't trick the people doing the approving. They tampered with the bank's maker and checker roles, the part of the system that decides who those two people are, and manipulated the one-time code process to reach corporate customers' accounts.

If that is what happened, the two-person rule was never really tested. The system was simply told that the attackers were the people allowed to approve.

Exactly how the one-time code process was manipulated has not been made public, and no one has been publicly identified as responsible. The investigation is ongoing.

## Where the money came from

- **About ₹88 crore** came from an account for a Maharashtra government rural roads scheme.
- **About ₹3.5 to ₹3.9 crore** (reports differ) came from a BCCI-linked account. The BCCI says the full amount was reversed and that the breach did not come from any gap in its own controls.
- Police say they have frozen about **₹17.5 crore** so far.

These figures come from early reporting and differ slightly between outlets.

## Why this matters

Two-person approval is one of the oldest and most trusted controls in banking. It works well against a single dishonest employee. It works much less well when the system that assigns the roles is itself compromised.

That is a useful lesson well beyond banking. Any approval process is only as strong as the place where the approvers are defined.

If the system itself is fooled, does two-person approval still protect anyone?
