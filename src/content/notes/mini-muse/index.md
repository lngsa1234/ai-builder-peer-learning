---
title: "Mini Muse: building a personal agent, one problem at a time"
description: "How Mini Muse grew from a chat box with a loop into an agent that finds jobs and fills in applications, told through its commit history."
date: 2026-12-21
tags: [agents, mini-muse, harness]
course: mini-muse
---

[Mini Muse](https://github.com/lngsa1234/mini-muse-mvp) is my small version of Meta's Muse: a
personal agent with a chat, ideas, goals, a library, and memories. The first version was a model, a
loop, and some tools. Two months and about 200 commits later, the loop still has the same shape. Almost
everything I added sits **around** it or **underneath** it.

These notes follow that history. Each page starts from something that broke, shows the commit that
fixed it, and ends with a prompt you can use to build the same piece yourself.

## The whole picture

```text
Your message
   │
   ▼
Orchestrator     owns the turn: data, limits, approvals
   │
   ├─► Router        a few rules for messages that must go one way
   │
   ├─► Agent loop    the model picks a tool, reads the result, repeats
   │      │
   │      └─► Tools        small actions, like search or read
   │          Workflows    fixed steps behind one tool, like find_jobs
   │          Browser      the Chrome extension fills in a form
   │
   ▼
Check the result, save it, reply
```

## How it grew

| When | What changed | What forced it |
|---|---|---|
| Oct 21 | [Chat with an agent loop](https://github.com/lngsa1234/mini-muse-mvp/commit/45ed23d) | Starting point |
| Nov 3 | [Goal steps need proof from a tool](https://github.com/lngsa1234/mini-muse-mvp/commit/a432600) | The agent marked steps done without doing them |
| Nov 5 | [Chrome extension](https://github.com/lngsa1234/mini-muse-mvp/commit/1046e94) and [first routing rule](https://github.com/lngsa1234/mini-muse-mvp/commit/bf7dcc0) | Applications live on websites, not in email |
| Nov 16 | [Tighter routing rules](https://github.com/lngsa1234/mini-muse-mvp/commit/ae68d22) | "Yes please" opened the browser by mistake |
| Nov 20 | [The agent moves to the server](https://github.com/lngsa1234/mini-muse-mvp/commit/a1f1afd) | A turn died when the tab closed |
| Dec 13 | [Job search becomes one workflow](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2) | The model searched once, badly, and took 44 seconds |
| Dec 14 | [Submit card with a live summary](https://github.com/lngsa1234/mini-muse-mvp/commit/e42eb03) | I wanted to see what would be sent |
| Dec 21 | [One tool fills any application](https://github.com/lngsa1234/mini-muse-mvp/commit/eaf780b) | A new wording slipped past every rule |

## What I'd tell myself at the start

- **Start with the loop.** It's about 40 lines, and you can't tell what else you need until it runs.
- **Let the model decide what is open-ended, and let code do what is always the same.** Most fixes in the history move one more thing from the prompt into code.
- **Add a piece when something breaks, not before.** Each page says what the sign was.
- **Ask for proof.** "Done" should mean a tool ran and its result says so.
