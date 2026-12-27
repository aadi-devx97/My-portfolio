---
title: Productivity Dashboard
summary: A task workspace with progress, focus list, search, filters and themes.
order: 3
tint: dashboard
stack:
  - React
  - Vite
  - TypeScript
  - Express
  - MongoDB
  - Jest
liveUrl: https://productivity-dashboard-x.netlify.app/
codeUrl: https://github.com/aadi-devx97/productivity-dashboard
demoNote: The first request may take 30 to 40 seconds while the server wakes.
cover:
  src: ./cover.png
  alt: Productivity Dashboard overview
screenshots:
  - src: ./tasks.png
    alt: Productivity Dashboard task management view
    caption: Tasks can be reviewed and organised from one workspace.
  - src: ./theme.png
    alt: Productivity Dashboard alternate theme
    caption: Theme support keeps the workspace comfortable in different settings.
draft: false
---

## Problem

A to-do list alone does not show progress or what to do next.

## What I built

A React and Vite front end with an Express and MongoDB API, login, and task management. The front end is partly migrated to TypeScript.

## How it works

- Task queries are limited to the signed-in user.
- Front end and API are separate and deployed separately.

## Testing and next

- **Testing:** 26 backend tests with Jest and Supertest.
- **Next:** finish the TypeScript migration.
