---
title: "Why do we need an orchestrator?"
description: "The loop picks the next step. Something else has to own the whole turn: limits, approvals, waiting, and checking the result."
date: 2026-12-21
order: 5
tags: [agents, mini-muse, orchestration]
steps:
  - title: "Put one function in charge of the turn"
    prompt: |
      Add an orchestrator to my agent: one function that owns a chat turn from start to finish.
      The agent loop becomes one step inside it.

      1. Before the loop: refuse if another turn is running, load my data, and run the router.
      2. During the loop: when a tool needs my approval, save the request in the database, show
         a card, and wait. My answer can come from any device. No answer means no.
      3. After the loop: check what really happened, using the tool results and not the
         model's words. Correct the reply if it claims something no tool did.
      4. Always: respect a time limit, handle Stop, and save the final state even after an error.

      Pass in the database, the model, and the tools, so I can test whole turns with fakes.
      Test an approved action, a declined one, one with no answer, and Stop.
---

The agent loop answers one question: **what should I do next?** It can't answer others that matter
just as much. Is another turn already running? Did the user approve this? Are we out of time? Did it
really work?

The **orchestrator** is the code that answers those. In Mini Muse it's the `runTurn` function in
[runtime.js](https://github.com/lngsa1234/mini-muse-mvp/blob/main/server/agent/runtime.js). The
project calls it the runtime. It's plain code, not another agent.

## What it does in one turn

```text
Before    one turn at a time ─► load data ─► router ─► gather facts
                                                          │
During                    agent loop ◄────────────────────┘
                              │  ▲
                              ▼  │   pause for approval
                          tools and workflows
                              │  ▲
                              ▼  │   ask the open tab to run a browser step
After     check the result ─► correct the reply ─► save ─► remember
```

## Four reasons the loop isn't enough

### 1. Someone has to wait

Submitting an application needs your yes, and you might take minutes. The model can't wait. The
orchestrator saves the request, shows a card, and pauses. You can answer from your phone. If the
turn runs out of time first, a card that's still open
[starts a follow-up turn](https://github.com/lngsa1234/mini-muse-mvp/commit/a94b1ae) when you answer.

### 2. The pieces run in different places

The loop runs on the server, but the form is in your Chrome. The orchestrator sends the step to the
open tab, waits for the result, and hands it back to the loop. To the model, it's just another tool.

### 3. Someone has to check

The model says "successfully submitted" because that's how such a story usually ends. After one
application, the page showed no confirmation, and the model claimed success anyway. Now
[the orchestrator checks](https://github.com/lngsa1234/mini-muse-mvp/commit/c7f8c3c): first the page,
then Gmail. It writes the result into the reply itself, and "not confirmed yet" is a valid answer.

### 4. Something has to end the turn

Time limits, Stop, errors, a server that disappears: each needs a clean ending. When a stopped turn
stayed marked as running, it blocked the chat for up to 10 minutes.
[The fix](https://github.com/lngsa1234/mini-muse-mvp/commit/4f16ad4) is a few lines, and it only had
one place to go.

## Who decides what

| Piece | Decides | Made of |
|---|---|---|
| **Orchestrator** | Whether and when things may happen | Code |
| **Router** | Where a clear-cut message goes | Code |
| **Agent loop** | What to do next | A model |
| **Workflow** | How a known job gets done | Code, with small model calls |

If a rule must hold every time, put it in the orchestrator or the tool. In the prompt, it's a
request.

## What about several agents?

"Orchestrator" can also mean a lead agent that hands work to other agents. Mini Muse doesn't have
that, and hasn't needed it: it's one loop, with workflows for the heavy work.

I'd add a second agent when:

- a side task needs so much reading that it crowds out the main conversation,
- several large, separate tasks can run at the same time, or
- a task needs different tools and permissions from the main agent.

The turn would still need the same owner. My notes on
[designing an agentic harness](../../agentic-harness-design/) cover how agents talk to each other.

## The cost

This file grows. Mini Muse's is over 1,000 lines, because each application problem added a bit more.
When a block is about one job rather than any turn, move it into a workflow. Filling in a form is a
good example: it became [one function](https://github.com/lngsa1234/mini-muse-mvp/commit/eaf780b)
that both the router and the model use.
