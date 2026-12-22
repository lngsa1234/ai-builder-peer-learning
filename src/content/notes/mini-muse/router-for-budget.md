---
title: "A router that saves money: who should do this job?"
description: "Not every job needs the most expensive helper. How a small choice at the start keeps the bill down."
date: 2026-12-22
order: 4
tags: [agents, mini-muse]
steps:
  - title: "See where the money goes"
    description: "Do this first. The answer may surprise you."
    prompt: |
      I want to know what my AI helper costs me.

      For each thing I ask, show me how many times it used an AI model, which model it
      was, what it was for, and about how much it cost. Look up today's prices, and
      tell me where you found them.

      Then list the three most expensive jobs. Don't change anything yet.
  - title: "Send each job to the right model"
    prompt: |
      My helper uses AI models that cost different amounts. Help me spend less without
      making it worse.

      Use the cheaper model for everyday jobs, like short answers and simple notes.
      Use the stronger one when a mistake would really cost me, like writing my resume.
      If a job doesn't need AI at all, like sorting a list, don't use AI for it.

      Keep all these choices in one place, so I can read and change them.
      If the cheaper model's work fails a check, try once with the stronger one.
      Let me set a daily limit. When I get close, tell me before you spend more.

      Then run the same ten requests the old way and the new way, and show me the cost
      and the answers side by side.
---

You wouldn't ask a surgeon to put on a bandage.

The surgeon would do it very well. But it would cost a lot, and the nurse down the hall is quicker
and just as good at bandages.

AI models are a bit like that. Some are quick and cheap. Others think harder, take longer, and cost
more. Each time your helper stops to think, you pay for it. One question costs almost nothing. But a
helper doesn't think once. It thinks again after every step, all day long.

Earlier I told you about the front desk, which decides **where** a request should go. This is the
same desk with a second question: **who** should do it?

## Two helpers in one

Mini Muse has two models to choose from: a fast one and a stronger one. In the settings, they're
called Fast and Thorough. Fast is the everyday choice, and it's what you get unless you ask for more.

Some jobs choose for themselves, whatever the setting says. Jotting down something I mentioned about
myself goes to the fast one. Writing my resume for a job goes to the stronger one. So does judging
whether a job suits me.

The question behind that isn't "how hard is this?" It's "what happens if it's a little bit wrong?"
If a small note comes out clumsy, I shrug. If my resume does, I might lose the interview.

## The cheapest thinking is none

My favorite saving has nothing to do with models.

When Mini Muse searches for jobs, it finds far more than it could read carefully. So before any AI
looks at them, plain old sorting throws out the ones that clearly don't fit. Only up to eight at a
time get a careful read.

It's how you'd go through the mail. You don't study every envelope. You drop the flyers in the bin
on the way in, then sit down with the letters.

## Look at the bill first

It's tempting to guess where the money goes. For a while, part of it was hidden from me: when one
job called on the AI several times behind the scenes, I couldn't see it. So I
[turned the lights on](https://github.com/lngsa1234/mini-muse-mvp/commit/a420eb6). Now I can see each
time it stops to think, and what for.

## What I haven't built yet

Today these choices are written down ahead of time. Mini Muse doesn't look at a new question and
decide for itself how much thinking it deserves. It has no daily spending limit either.

Those would be my next steps, in small pieces. Try the cheap one first. Check the work. If it isn't
good enough, call the expert.

And I'd keep an eye on one thing. A cheap answer that's wrong isn't cheap. You pay for it, then you
pay again to fix it.
