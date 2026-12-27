---
title: HackathonHub
summary: A hackathon website with email-verified accounts and team registration.
order: 2
tint: hackathon
stack:
  - React
  - Tailwind CSS
  - Express
  - MongoDB
  - Zod
  - Gmail API
liveUrl: https://hackathon-registration-portal-six.vercel.app
codeUrl: https://github.com/aadi-devx97/hackathon-registration-portal
demoNote: The first request may take 30 to 40 seconds while the server wakes.
cover:
  src: ./cover.png
  alt: HackathonHub landing page
screenshots:
  - src: ./registration.png
    alt: HackathonHub landing page call to action and footer
    caption: The landing page closes with links to register or log in.
  - src: ./submission.png
    alt: HackathonHub registration form with project and team fields
    caption: The registration form collects project details and team size.
draft: false
---

## Problem

Organisers need verified participants and complete team details in one place.

## What I built

Landing page, sign-up with a one-time code sent by email via the Gmail API, login, a four-part registration form (personal, academic, project, team) and a view of the submitted entry. Built with React, Tailwind, Express and MongoDB.

## How it works

- Passwords and one-time codes are stored hashed; a code expires after 10 minutes.
- Login and code attempts are rate limited.
- Zod schemas check incoming data on the server.
- If the email fails to send, the user is told and can request the code again.

## Limits and next

- **Limits:** no automated tests yet.
- **Next:** tests for sign-up and registration.
