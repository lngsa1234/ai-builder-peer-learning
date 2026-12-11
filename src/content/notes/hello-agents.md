---
title: "What I mean by an \"agent\""
description: "A working definition, and the loop that sits at the heart of every agent I build."
date: 2026-12-11
tags: [agents, fundamentals]
course: agentic-harness
---

Welcome to my notes! This first post is a template you can copy. Replace it with your own learnings.

## A working definition

An **agent** is a model running in a loop: it looks at the current state, decides on an
action (often a tool call), observes the result, and repeats until the task is done.

```python
while not done:
    action = model.decide(history)
    result = tools.run(action)
    history.append((action, result))
```

## Things I want to learn more about

- How to write tool descriptions the model actually follows
- Evals: how do I know a change made the agent better?
- When one agent is enough, and when to split work across several

> Tip: set `draft: true` in a note's front matter to hide it from the live site.
