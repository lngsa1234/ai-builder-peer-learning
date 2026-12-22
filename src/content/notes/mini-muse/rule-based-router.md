---
title: "When you need a rule-based router: the trouble with \"yes\""
description: "Sometimes a helper needs a few simple rules about where to go. Too many rules bring trouble of their own."
date: 2026-12-21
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

So when do you need rules? When something must always go the same way, and you've watched it go wrong
more than once. Start with none. Add one when you have a story like these to tell.
