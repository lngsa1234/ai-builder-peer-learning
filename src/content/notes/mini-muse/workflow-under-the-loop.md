---
title: "Workflows under the agent loop"
description: "When the steps are always the same, put them in code behind one tool and let the model decide when to use it."
date: 2026-12-21
order: 4
tags: [agents, mini-muse, workflows]
steps:
  - title: "Turn a procedure into one tool"
    prompt: |
      My agent follows this procedure with several tool calls, and it often skips or
      repeats steps: [describe the steps].

      Turn it into one tool.

      1. Ask the model only for what needs judgment. List those inputs in the tool's schema,
         and reject vague ones with a message that says what to give instead.
      2. Do every other step in code, in a fixed order. Run independent steps at the same time.
      3. If one item fails, keep going and report it in the result.
      4. If a step needs a model, make it one small call with a fixed output shape, and check
         the output in code.
      5. Return a short result: what was done, what was found, and what to do next.

      Pass the search and scoring functions in as arguments, so tests can use fake ones.
---

An **agent** chooses its next step. A **workflow** follows steps you wrote. You don't have to pick
one for the whole app: put the workflow **under** the loop, as a tool.

```text
Agent loop (the model decides)
   │
   ├─► docs_read          one action
   ├─► calendar_list      one action
   └─► find_jobs          a workflow
          1. search each theme
          2. drop postings that don't fit
          3. score the rest
          4. rank them
          5. too few good ones? widen once and repeat
```

To the model, `find_jobs` looks like any other tool. It decides **whether** to search and **what
for**. Code decides **how**.

## The turn that convinced me

At first the procedure was in the prompt: search a few themes, score up to eight postings, rank
them, and widen the search if the results are weak. On December 13 the model searched once for a
bare "Product Manager", scored eight weak matches one after another, and asked what to do next. The
turn took 44 seconds, and about half of that was scoring.

The fix was [one tool](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2):

| | Steps in the prompt | Steps in code |
|---|---|---|
| Searching | One vague search | Each theme, at the same time |
| Scoring | One posting after another | Up to eight at once |
| Weak results | Asked me what to do | Widens the search once by itself |
| Model's job | Remember the whole procedure | Choose one to three themes |

## What goes where

Ask of each step: **would two good people do this differently?**

- **Yes: leave it to the model.** Which themes suit this person? What does this posting really want?
- **No: put it in code.** Remove duplicates, drop closed jobs, sort by score, save the result.

A workflow can still call a model inside a step. `find_jobs` asks one for a score on each posting,
against a fixed rubric. `tailor_resume` asks one to write the resume, then
[code checks it](https://github.com/lngsa1234/mini-muse-mvp/commit/9d1fee7): no placeholders, not
too short, no dates that aren't in the original. If the check fails, it gets one more try with the
reasons, and then an honest error.

## The three workflows in Mini Muse

| Tool | The model decides | Code does |
|---|---|---|
| `find_jobs` | Themes, location | Search, filter, score, rank, widen, save the good fits |
| `tailor_resume` | Which job | Read the posting, write, check, retry once, save |
| `fill_application` | When to start | Read the form, attach the resume, fill in known answers, list what's missing |

## What makes a good one

- **Refuse vague input.** `find_jobs` rejects a title with no field, and the error says what to add.
- **Survive small failures.** One broken posting shouldn't end the search.
- **Return the finished text when wording matters.** The model kept dropping links when it rewrote the shortlist, so [code writes the list](https://github.com/lngsa1234/mini-muse-mvp/commit/9c2bd80).
- **Say what comes next.** The result ends with a line like "ask which ones to apply to".
- **Record each step.** Once the steps are hidden inside one tool, you need [traces](https://github.com/lngsa1234/mini-muse-mvp/commit/a420eb6) to see why a job got a low score.

## When not to

Keep separate tools while you're still learning what the steps are. Watch a few real runs first.
When you see the same order every time, and the same mistakes, it's ready to become a workflow.
