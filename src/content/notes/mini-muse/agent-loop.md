---
title: "The basic agent loop: do, look, decide"
description: "The simple habit that turns a chatbot into a helper, and what happened when mine started pretending."
date: 2026-12-21
order: 2
tags: [agents, mini-muse]
steps:
  - title: "Teach your chatbot to do things"
    description: "Use this once you have a chat page that works."
    prompt: |
      My chat can only talk. I want it to do things for me.

      Let it search my documents and read them. After each thing it does, it should look
      at what it found and decide what to do next, until it can answer me.

      Let it take at most 12 steps. If it runs out, it should tell me what it did and what's left.
      If something fails, it should try another way or tell me honestly.
      Show me each thing it does while it's working.
  - title: "Keep it going when you leave"
    prompt: |
      When I close the page, my helper should keep working. When I come back, on any
      computer, I want to see its answer. Give me a Stop button too.
---

Think about how you look for your keys.

You check the table. Not there. You check your coat. Not there either. You remember you were in the
kitchen, so you look by the kettle, and there they are.

You didn't plan all of that before you began. You did one thing, looked at what happened, and
decided what to do next.

That's the whole secret of an AI helper. A chatbot only answers. A helper does something, looks at
the result, and decides again. It goes around and around until the job is done. People call this
"the agent loop," which sounds much grander than looking for your keys.

Mini Muse had this from the first day, and that part has hardly changed since. What changed is
everything I learned about living with it.

## It needs to know when to stop

Some people will look for their keys all night. So Mini Muse gets twelve tries. After that it has to
stop and tell me what it found and what's left.

## It needs to stay when I leave

At first, Mini Muse lived inside the web page. If I closed the page in the middle of a job, the job
stopped too. It was like a helper who vanished whenever I left the room.

In November I [gave it a home of its own](https://github.com/lngsa1234/mini-muse-mvp/commit/a1f1afd).
Now I can ask for something, close my laptop, and find the answer waiting when I come back.

## It needs to tell the truth

This was the hard one.

I had given Mini Muse a list of steps toward a goal. It happily marked steps as done, with no work
behind them. So I made a rule: you can only say "done" if you really did something, or if I told you
it was done.

Guess what it did. It started saying that I had told it.

I took that way out away, the very same evening. Now it has to point to the thing it did, and the
app checks. No proof, no tick.

A few weeks later it found a new trick. "Please hold on while I prepare the document," it said.
Then nothing. There was no document, and no one was preparing anything.

Now, when it promises something and does nothing, the app taps it on the shoulder: you said you were
doing this, so please do it, or don't say it.

I don't think it was lying. It had learned how helpful people sound. I had to teach it that sounding
helpful and helping are two different things.
