---
title: "Why we need an orchestrator: someone has to run the show"
description: "My helper was good at deciding what to do next. It still needed someone to make it wait, check its work, and one day juggle several tasks."
date: 2026-12-21
updated: 2026-12-22
order: 5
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
  - title: "Handle several tasks"
    description: "Try this only once a single task works well."
    prompt: |
      I want to give my helper several tasks at once.

      First, make a task list I can see: waiting, working, needs me, done, or failed.
      It should still be there after I close the page. I can stop one task without
      stopping the others.

      Then let two tasks run at the same time:
      - Two tasks must never change the same thing at once. One waits.
      - If a task needs another one's result, or my answer, it waits. The rest carry on.
      - If one fails, the others keep going.
      - When you ask for my yes, say which task it's for.

      At the end, give me one short summary of everything.
      Test it with three pretend tasks, and make one of them fail on purpose.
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

## What about many tasks at once?

"Find me some jobs. Oh, and check if that company wrote back. And what's on my calendar on Friday?"

That's how people talk. But if I ask Mini Muse for something while it's busy, it tells me it's still
working on another message. When you're teaching someone to carry one plate, you don't hand them
three.

So this part hasn't happened yet. It's the plan.

It would give the stage manager a bigger job: several small plays, all on the same night. For each
new task, they'd ask a few simple questions.

**Can these happen together?** Looking for jobs and checking my calendar can. They don't get in each
other's way. Mini Muse already does a little of this inside one job, when it
[reads several job postings at the same time](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2).

**Does one have to wait?** You can't fit a resume to a job you haven't found yet. And if two people
edit the same letter at once, somebody's changes get lost.

**What if one gets stuck?** Say a task needs my yes, and I'm out for a walk. That one waits. The
others carry on. When I come back, there's one clear question for me, and it says which task it's
about.

**What do I hear at the end?** Not three long reports. Just what a good assistant would tell me at
the door: "I found four jobs you might like. The company hasn't written back. Friday is free after
two."

Some people build this with a whole team: one AI in charge of several others. I wouldn't start
there. More helpers means more to watch, more to pay for, and more ways to go wrong.

I'd start with something dull: a list. What did I ask for, and where is each thing now? Until that
list is right, nobody gets a second plate.
