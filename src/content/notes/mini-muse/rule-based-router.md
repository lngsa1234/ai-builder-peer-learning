---
title: "When do you need a rule-based router?"
description: "Most messages should go straight to the model. Here is when a few rules in front of it help, and how they go wrong."
date: 2026-12-21
order: 3
tags: [agents, mini-muse, routing]
steps:
  - title: "Add a small router"
    description: "Only after you've seen the same message go the wrong way more than once."
    prompt: |
      Add a small rule-based router in front of my agent loop.

      The problem: [paste the message, what the agent did, and what it should have done].

      1. Put the rules in their own file as plain functions that take the message and the
         agent's last reply, and return yes or no. No model calls, no database.
      2. A bare "yes" or "go ahead" only counts as an answer to the agent's last message.
         Never search older messages for its meaning.
      3. If no rule clearly matches, do nothing and let the model decide.
      4. A rule may gather facts or narrow the tools. It must never send, submit, or delete.
      5. Write tests for each rule: three messages that should match and three that look
         similar but shouldn't. Include the message above.
---

A **router** decides where a message goes before the model starts working. A **rule-based** router
does it with plain code: patterns and saved state, no model call.

You usually don't need one. The agent loop is already a router, because the model reads the message
and picks a tool. Clear tool descriptions handle most requests.

## Three ways to route

| | Good for | Watch out for |
|---|---|---|
| **The model picks a tool** | Open-ended requests in any wording | Sometimes picks a similar but wrong tool |
| **Rules in code** | A few cases with one right path | Misses new wordings, and matches ones it shouldn't |
| **A small model classifies first** | Many categories with varied wording | An extra call, and it can be wrong too |

## Signs that you need rules

**1. There is only one right path, and the model keeps missing it.** "Apply to this job" means a
website, but Gmail also looked like a way to apply. The
[first rule](https://github.com/lngsa1234/mini-muse-mvp/commit/bf7dcc0) read the open Chrome page and
took the email tools away for that turn.

**2. A short reply depends on what came before.** "Yes", "2", "try again", and "done" mean nothing
alone. Code knows which application the conversation is on, so it can carry on with that one.

**3. A step must always happen first.** The model kept planning goals before reading the resume.
Now, when you ask for a goal, [code gathers the facts first](https://github.com/lngsa1234/mini-muse-mvp/commit/06bfb1a)
and hands them to the model.

**4. The answer is a lookup.** "Did my application go through?" is a Gmail search. The model once
answered it from an old message without searching, so
[code does the search now](https://github.com/lngsa1234/mini-muse-mvp/commit/c62d143).

If none of these fit, improve the tool description first. It's cheaper, and it can't match the wrong
message.

## How rules go wrong

This is the part I underestimated. These are all from the commit history:

| The message | What the rule did | Fix |
|---|---|---|
| "Go ahead and email the recruiter" | Saw "go ahead" and ran a job search | [Check for an email request first](https://github.com/lngsa1234/mini-muse-mvp/commit/0809852) |
| "Yes please" | Found an old job link in the chat and opened Chrome | [Only look at the agent's last message](https://github.com/lngsa1234/mini-muse-mvp/commit/ae68d22) |
| "Check whether my application went through" | Saw "application" and tried to fill in a form | [Tell a question from a request](https://github.com/lngsa1234/mini-muse-mvp/commit/3548d31) |
| Picking a job from a list | Jumped to the form before tailoring the resume | [Picking a job isn't handing over the form](https://github.com/lngsa1234/mini-muse-mvp/commit/45a4a9f) |
| "Please apply the first 1" | Matched nothing, so nothing was filled in | [Stop depending on the wording](https://github.com/lngsa1234/mini-muse-mvp/commit/eaf780b) |

The last row changed how I think about routing. I could have added one more pattern. Instead, the
form filling became a tool, `fill_application`, that the model can call for any wording. If the
model starts reading a form some other way, code fills in what it knows first.

So a rule is a **shortcut**, not the only door. The work behind it should be reachable without it.

## Rules for writing rules

- **Look at the newest message and the agent's last reply.** Not the whole history.
- **Use state before patterns.** "Which application are we on?" beats guessing from words.
- **When unsure, let the model handle it.**
- **Never let a rule do something you can't undo.** It can open a page. Submitting still needs a yes.
- **Turn each wrong turn into a test** before you fix it.

## The other router

Mini Muse also routes between **models**. A fast one is the default, and a stronger one handles
harder work, like writing a tailored resume. The choice is
[a few lines on the server](https://github.com/lngsa1234/mini-muse-mvp/blob/main/server/routing.js),
so the page can ask for "quick" or "thorough" but can't name a model.
