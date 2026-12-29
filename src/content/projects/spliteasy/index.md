---
title: SplitEasy
summary: Shared expenses for groups of 2 to 6, with clear who-pays-whom suggestions.
order: 1
tint: split
stack:
  - React
  - Express
  - MongoDB
liveUrl: https://frontend-one-tau-83.vercel.app
codeUrl: https://github.com/aadi-devx97/splitease-aadi
demoNote: The first request may take 30 to 40 seconds while the server wakes.
cover:
  src: ./cover.png
  alt: SplitEasy group management workspace
screenshots:
  - src: ./expenses.png
    alt: SplitEasy expense workspace
    caption: Record an expense and review the expense history.
  - src: ./groups.png
    alt: SplitEasy settle-up screen with balances and suggested payments
    caption: Settle-up shows each balance and who should pay whom.
draft: false
---

## Problem

When several people pay for different things, working out who owes whom by hand is slow and error-prone.

## What I built

Accounts with hashed passwords and token login, private groups, adding, editing and deleting expenses, and a settlement view. Built with React, Express and MongoDB.

## How it works

- Money is calculated in whole paise, which avoids decimal rounding errors.
- Leftover paise are shared out one at a time, so the shares add up to the total.
- Payments are matched greedily, largest debtor with largest creditor.
- Each group has an owner, so users see only their own groups.

## Testing, limits and next

- **Testing:** 6 automated settlement tests.
- **Limits:** equal splits only; members are names, not accounts.
- **Next:** unequal splits and login rate limiting.
