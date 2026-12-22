---
title: "Why we need an orchestrator: someone has to run the show"
description: "My helper was good at deciding what to do next. It wasn't good at waiting, checking, or knowing when to finish."
date: 2026-12-21
order: 6
tags: [agents, mini-muse]
steps:
  - title: "Put someone in charge"
    prompt: |
      My helper decides what to do next, but nobody is in charge of the whole job.
      Add that part to my app.

      It should:
      - let my helper work on one request at a time
      - stop and ask me before anything is sent, submitted, or deleted, and wait for my
        answer (if I don't answer, that means no)
      - check what really happened before telling me something is done
      - always finish properly, even if something breaks or I press Stop

      These must be real rules in the app, not just instructions to the helper.
      Then show me what happens when I say yes, when I say no, and when I don't answer.
---

After a job application went out, Mini Muse told me the good news: it was successfully submitted!

It didn't know that. The website had never said so. Mini Muse had pressed the button and assumed the
rest, because that's how the story usually ends.

The helper wasn't the only problem. Nobody was there to say, "Wait. Did we check?"

## The stage manager

Think of a play. The actors are on stage, deciding how to say the next line. Behind the curtain, one
person holds the whole evening together. They know who goes on and when. They hold the curtain when
someone isn't ready. They make sure the lights go off at the end.

You never see the stage manager. But you notice at once when there isn't one.

That's what people mean by an orchestrator. In Mini Muse it isn't another AI. It's an ordinary part
of the app that runs the evening while the helper plays its part. It does four things.

**It keeps things to one at a time.** Two requests at once, and everyone talks over each other.

**It waits for me.** Before anything important goes out, it shows me a card and holds the curtain. I
can answer from another device. If I don't answer, nothing is sent.

**It checks.** Did that application really go through? Now
[it looks for itself](https://github.com/lngsa1234/mini-muse-mvp/commit/c7f8c3c), first at the page
and then in my email. If it finds nothing, it tells me it isn't confirmed yet. I like that answer
much more than a cheerful guess.

**It ends things properly.** There was a time when a job that had died still looked busy, and Mini
Muse kept telling me it was working on another message. That could go on for ten minutes. Now the
Stop button really means stop.

## Why not just tell the helper?

I tried. I wrote, "Never say something is done if it isn't." Most of the time, it listened.

But "most of the time" isn't good enough when an application has my name on it. A reminder to the
helper is a wish. A rule held by the stage manager is a promise.

## Do you need a whole cast?

Some people use the word for something bigger: one AI in charge of a team of other AIs. Mini Muse
doesn't have a team. It's one helper, a few good recipes, and someone behind the curtain. So far,
that's been enough.

But what happens when I want to ask for three things at once? That's the next part.
