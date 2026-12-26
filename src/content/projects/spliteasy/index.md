---
title: SplitEasy
summary: Shared expenses for groups of 2 to 6, with clear who-pays-whom suggestions.
tier: station
order: 1
line: green
stack:
  - React
  - Express
  - MongoDB
# TODO: Add liveUrl and codeUrl when ready
demoNote: The first request may take 30 to 40 seconds while the server wakes.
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
