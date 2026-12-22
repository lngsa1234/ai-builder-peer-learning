---
title: "An orchestrator for many tasks: one kitchen, many orders"
description: "My helper does one thing at a time. Here is what it would take to let it juggle several, without dropping any."
date: 2026-12-22
order: 7
tags: [agents, mini-muse]
steps:
  - title: "Start with a list of tasks"
    description: "Get this right before anything runs at the same time."
    prompt: |
      My helper can only work on one request at a time. I want to give it several.

      First, make a task list I can see. Each task shows what I asked for and where it
      is: waiting, working, needs me, done, or failed. The list should still be there
      after I close the page.

      I can add a task while another one is running, and stop any task without
      stopping the others. For now, do them one after another.
  - title: "Let some tasks run together"
    prompt: |
      Now let my helper work on more than one task at a time. Start with two at most.

      - Tasks that only look things up can run together.
      - Two tasks must never change the same thing at the same time. One waits.
      - If a task needs the result of another, it waits for it.
      - If a task needs my answer, it waits for me and the others carry on.
      - If one task fails, the others keep going.
      - Nothing is sent or submitted without my yes, and the question must say which
        task it's for.
      - Set a limit on how long each task can run and how much it can spend.

      When they're finished, give me one short summary, not one for each task.
      Test it with three small pretend tasks, and make one of them fail on purpose.
---

"Find me some jobs. Oh, and check if that company wrote back. And what's on my calendar on Friday?"

That's how people talk. It isn't how Mini Muse works.

If I ask for something while it's busy, it tells me it's still working on another message. I have to
wait, or press Stop. I chose that on purpose. When you're still teaching someone to carry one plate,
you don't hand them three.

But I keep thinking about the day I will. This part of the story hasn't happened yet. It's the plan.

## The person who calls out the orders

Picture a restaurant on a busy night. Orders keep coming in. One cook is on the soup, and another is
on the fish.

Someone stands between the dining room and the stoves. They don't cook. They read each order, decide
who starts what, and make sure one table's food comes out together. If the fish burns, they deal with
it, and the soup still goes out.

In the last part, the orchestrator was a stage manager, looking after one evening from start to
finish. Here it has a bigger job. It looks after many things at once.

## What can happen together?

Some work is easy to share. Two people can read two different books at the same time and never get in
each other's way.

Mini Muse already does a little of this inside a single job. When it has several postings to read,
[it reads them together](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2) and not one by
one.

Other work isn't like that. If two people edit the same letter at once, somebody's changes get lost.
And some things have an order. You can't fit a resume to a job you haven't found yet.

So the first thing this person does isn't handing out work. It's asking: what can happen together,
and what has to wait?

## Don't stop the whole kitchen for me

Say one task needs my yes before it can send an application, and I'm out for a walk.

That task should wait. The others shouldn't. When I'm back, I want to find the rest finished and one
clear question waiting for me. It has to say what it's about, too. A card that only says "Shall I go
ahead?" is no use when three things are going on.

## One story at the end

If three helpers did three things, I don't want three long reports. I want what a good assistant
would tell me at the door: "I found four jobs you might like. The company hasn't written back.
Friday is free after two."

Gathering it all into one answer is half the job.

## When I'd really build it

More helpers means more to watch, more to pay for, and more ways to go wrong. So I'm waiting for a
good reason. For me, it's when I often find myself standing around, waiting for one thing to finish
so I can ask for the next.

And I'd begin with something dull: a list. What did I ask for, and where is each thing now? Until
that list is right, nobody gets a second plate.
