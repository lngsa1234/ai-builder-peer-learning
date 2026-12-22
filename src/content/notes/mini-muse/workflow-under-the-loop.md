---
title: "A workflow under the agent loop: give it the recipe"
description: "I kept explaining how to search for jobs. Then I wrote the recipe down once and let my helper choose the dish."
date: 2026-12-21
order: 4
tags: [agents, mini-muse]
steps:
  - title: "Turn a routine into a recipe"
    prompt: |
      My helper does this job in several steps, and it often skips some or does them badly:
      [describe the steps in your own words]

      Make this one job it can start with a single request. The steps should always happen
      the same way, in the same order. My helper only decides when to start, and what to
      look for.

      If one small part fails, carry on with the rest and tell me about it at the end.
      Finish with a short summary: what you did, what you found, and what I should do next.
---

On December 13, I watched Mini Muse look for a job for me. It was painful.

I had already explained how to do it. Try a few different kinds of roles. Read the best ones
carefully. Put them in order. If you don't find much, look a bit wider.

It nodded, in its way. Then it searched once, for "Product Manager," which is a bit like walking
into a library and asking for "a book." It got eight jobs that didn't suit me. It read them slowly,
one after another. Then it turned around and asked me what to do.

That took 44 seconds, and I had nothing to show for it.

## The recipe

I thought about how I'd teach a friend to make soup. I wouldn't stand beside them every evening and
describe it from memory. I'd write the recipe down.

So I [wrote one for finding jobs](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2). Search
for each kind of role. Throw out the ones that clearly don't fit. Read the rest, all at the same
time. Put the best ones on top. If there are fewer than three good ones, look wider, once.

People call this a workflow. It's a recipe: the same steps, in the same order, every time.

## Who chooses the soup?

The recipe didn't replace Mini Muse. It still listens to me, and it still decides what I need. Do I
want jobs at all today? What kind? What do I care about?

Those are the parts that need judgment, so I leave them to the helper. Chopping the onions needs no
judgment, so that's in the recipe.

That's what "a workflow under the agent loop" means. The helper chooses the dish. The recipe cooks
it.

I asked myself one question about each step: would two sensible people do this differently? If yes,
let the helper think. If no, write it down.

## Tasting before serving

I wrote a second recipe, for shaping my resume to fit a job. This one has a tasting step.

Before that, Mini Muse had saved "resumes" that were mostly blanks waiting to be filled in. So now
each one gets checked before I see it. Is it a whole resume? Are there any dates in it that I never
wrote? If something's off, it gets one more try. If it's still wrong, it tells me so and doesn't save
it.

## Don't write it down too soon

If you've never made the soup, you can't write the recipe. Let your helper try the job a few times
and watch. When you see the same steps each time, and the same mistakes, you're ready.
