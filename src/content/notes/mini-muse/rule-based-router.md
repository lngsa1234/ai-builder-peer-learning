---
title: "When you need a rule-based router: the trouble with \"yes\""
description: "A few simple rules can send a request to the right place, and to the right-priced helper. Too many bring trouble of their own."
date: 2026-12-21
updated: 2026-12-22
order: 3
tags: [agents, mini-muse]
steps:
  - title: "Add one simple rule"
    description: "Wait until you've seen the same mistake more than once."
    prompt: |
      My helper keeps getting this wrong.

      I said: [what you typed]
      It did: [what happened]
      I wanted: [what should have happened]

      Add one simple rule to fix it. When I just say "yes", it should mean yes to the last
      thing my helper asked, and nothing older. If the rule isn't sure, let the helper
      decide for itself. A rule must never send, submit, or delete anything.

      Then try a few similar messages, and show me the rule doesn't catch the wrong ones.
  - title: "Spend less"
    prompt: |
      I want my helper to cost less without getting worse.

      First, show me what I spend: for each request, which AI model was used, what for,
      and about how much it cost. Look up today's prices and tell me where you found them.

      Then use the cheaper model for everyday jobs, and the stronger one when a mistake
      would really cost me, like writing my resume. If a job doesn't need AI, like sorting
      a list, don't use it. Keep these choices in one place where I can change them.
      Let me set a daily limit, and tell me before you go over it.

      Run the same ten requests the old way and the new way, and show me the cost and
      the answers side by side.
---

One day in November, Mini Muse asked me if I'd like to start by finding places to look for jobs.

"Yes please," I said.

It tried to open my web browser, failed, and gave me an error.

What happened? I had given Mini Muse a rule. When I say yes, find the job link we talked about and
open it. It seemed sensible at the time. But the rule didn't listen to the question I was answering.
It heard "yes," dug through our old conversation, found some old link, and ran.

## Why I had rules at all

Think of the front desk of a busy office. Most visitors can explain what they need, and someone
helps them. But a few things always go the same way. Packages go to the back door. You don't hold a
meeting about it each time.

That's all a "rule-based router" is: a front desk with a short list of things that always go the
same way.

Mini Muse needed one because of a mix-up. When I said "apply to this job," I meant on the company's
website. But it could also send email, and that looked like a way to apply too. So I wrote it down
at the front desk: applying happens on the website.

That worked. So I added more rules. That's where the trouble began.

## The rules that listened badly

"Go ahead and email the recruiter." One rule was waiting for the words "go ahead," because it
thought I'd be talking about the job search. So it could start searching for jobs, when all I wanted
was to send an email.

"Check whether my application went through." Another rule saw the word "application" and got ready to
fill one in.

The rules were quick, but they only heard words. They didn't understand what I meant.

So I made them more careful. A "yes" now belongs to the last question, and nothing older. If I'm
asking about something, that isn't the same as telling it to go and do it. And when a rule isn't
sure, it steps aside.

## The message no rule expected

Then, on December 21, I typed: "Please apply the first 1."

Any person would understand that. No rule did. So the careful form-filling I had built never
started, and Mini Muse read the form back to me with blanks like "[Your First Name]" in it.

I could have added another rule for that sentence. But tomorrow I'd say it some other way.

So I [did something different](https://github.com/lngsa1234/mini-muse-mvp/commit/eaf780b). I taught
Mini Muse itself how to fill in an application, so it could do it however I asked. The rules became a
shortcut, not the only door.

## Who should do this job?

The front desk can answer a second question too. Not only **where** a request should go, but **who**
should handle it.

You wouldn't ask a surgeon to put on a bandage. They'd do it very well, but it would cost a lot, and
the nurse down the hall is just as good at bandages.

AI models are like that. Some are quick and cheap. Others think harder and cost more. And you pay
each time your helper stops to think, which it does again after every step.

So Mini Muse has two: a fast one for everyday things, and a stronger one. Jotting down something I
said about myself goes to the fast one. Writing my resume for a job goes to the stronger one.

What decides it isn't "how hard is this?" It's "what happens if it's a little bit wrong?" If a small
note comes out clumsy, I shrug. If my resume does, I might lose the interview.

The best saving is not to think at all. When Mini Muse searches for jobs, plain old sorting throws
out the ones that clearly don't fit before any AI reads them. It's how you go through the mail: the
flyers go in the bin on the way in, and then you sit down with the letters.

There's more I'd like to do. These choices are written down ahead of time, so Mini Muse can't look at
a new question and decide how much thinking it deserves. It has no daily spending limit yet either.
And I'd be careful with both, because a cheap answer that's wrong isn't cheap. You pay again to fix
it.

## So when do you need rules?

When something must always go the same way, and you've watched it go wrong more than once. Or when
you look at the bill and see an expert doing a simple job.

Start with none. Add one when you have a story like these to tell.
