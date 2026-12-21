---
title: "Starter prompts"
description: "The prompts that take you from an empty folder to a live agent, and what makes a starter prompt work."
date: 2026-12-21
order: 1
tags: [agents, mini-muse, prompting]
stepsFrom: mini-muse
---

You don't write Mini Muse by hand. You describe it to a coding agent, such as Claude Code or Cursor,
one step at a time. This page has the prompts from
[Week 1 of the course](../../../courses/mini-muse/) and what I've learned about writing them.

## Build in this order

1. **Pages first.** Get a website you can click through, even if little works yet.
2. **Put it online.** GitHub and Vercel early, so every later step is tested on the real site.
3. **Save the data.** A database, so chats and goals are still there tomorrow.
4. **Connect your accounts.** Gmail and Calendar, once there's a safe place to run them.
5. **Add your documents.** A resume gives the agent something true to work from.

Mini Muse itself took a similar path. It
[started as a single page](https://github.com/lngsa1234/mini-muse-mvp/commit/45ed23d) that kept
everything in the browser, then moved
[documents](https://github.com/lngsa1234/mini-muse-mvp/commit/57a926b),
[ideas and goals](https://github.com/lngsa1234/mini-muse-mvp/commit/5c966cc), and finally
[chat and memory](https://github.com/lngsa1234/mini-muse-mvp/commit/a1f1afd) into a database.
Adding the database early saves you that move.

## What makes a starter prompt work

- **One outcome per prompt.** "Connect a database" is one prompt. "Connect a database and Gmail" is two.
- **Say what you should see at the end.** "I should be able to preview the app right now" gives the coding agent a finish line.
- **Name the parts in plain words.** Listing the five pages, with a line on each, does more than a paragraph about the vision.
- **Say what must never happen.** Never print the key. Never commit `.env`. Never invent experience that isn't in the resume.
- **Ask for a test.** "Add a goal, restart the server, and check it's still there" catches what "make sure it works" doesn't.
- **Keep it short, then add detail if you need it.** Try the first line of a prompt on its own. Use the optional steps when the result misses something.

## When a step goes wrong

Don't paste the whole prompt again. Tell the coding agent three things: what you did, what you
expected, and what happened instead. Paste the exact error if there is one. Then ask it to find the
cause before it changes any code.
