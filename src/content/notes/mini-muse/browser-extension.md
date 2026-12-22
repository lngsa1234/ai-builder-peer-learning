---
title: "The browser extension: filling in job applications"
description: "How my helper learned to fill in application forms, what it got wrong, and why it still can't press Submit without me."
date: 2026-12-21
order: 8
tags: [agents, mini-muse]
steps:
  - title: "Let your helper see the page"
    prompt: |
      Build a small Chrome extension so my helper can see a job application I have open
      in another tab. For now it should only look, not touch.

      It should tell me what the form asks for and which answers are required.
      It should only take requests from my own app, and Chrome should ask for my
      permission before it can see any website.

      Make a pretend application form for us to practice on, and walk me through
      installing the extension one click at a time.
  - title: "Let it fill in the form"
    prompt: |
      Now let my helper fill in the practice form.

      Use my resume for my name, email, phone, and city, and attach my resume.
      If my resume doesn't have an answer, ask me. Never guess.
      Never touch passwords, ID numbers, or payment details.
      If the page isn't a job application, don't type anything.
      Afterwards, look at the form again and tell me about anything that didn't stick.
  - title: "Keep the last click for yourself"
    prompt: |
      Before anything is submitted, show me everything on the form and wait for me to say yes.
      Without my yes, it must be impossible to submit.

      Afterwards, check whether the company really received it. If you can't tell, say so.
---

If you've looked for a job lately, you know the feeling. You upload your resume. Then the next page
asks you to type out everything that's in your resume.

I wanted Mini Muse to do that part.

But Mini Muse lived in one browser tab, and the application was in another. It was like having a
helper on the phone who couldn't see my desk. So in November I built it a pair of eyes and hands: a
small add-on for Chrome that lets it see the page I have open and type into it.

## The wrong room

It didn't always know where it was.

At first it worked in whatever tab I had looked at last. One time that seems to have been a chat
window, and it told me that the application page was "primarily a chat interface." Another time it was
the home page of a social network, and it politely asked if I was ready to submit.

I wasn't.

So the first thing I taught it was to look around before touching anything. Is this a job
application? Is it for the job we're talking about? If not, keep your hands in your pockets.

## "[Your Email]"

Then it found the right form and began to type. In the box for my email, it wrote "[Your Email]."
For my phone, "[Your Phone Number]."

My real details were in my resume the whole time.

So now the simple things [come straight from my resume](https://github.com/lngsa1234/mini-muse-mvp/commit/be33dc0):
my name, email, phone, and city. There's no thinking involved, so there's nothing to get wrong. If
the form asks something my resume can't answer, Mini Muse asks me. It remembers what I said, so I
don't have to answer the same question on the next form.

## Forms are strange

Some forms sit inside another page, like a letter in a window, and Mini Muse couldn't see them at
all. Some menus looked empty even after it had picked an answer. I fixed these one by one, each time
a real form surprised us.

The best habit I gave it was the simplest. After filling in the form, read it again. Did everything
stay where you put it?

## The last click is mine

Mini Muse can open the form, attach my resume, and fill in the boxes. Then it stops, and shows me a
card with everything it's about to send. Nothing goes out until I say yes.

It won't type my passwords or my card number. If a page wants proof that I'm human, that's my job.
And if it can't tell whether the application arrived, it says so.

I could have let it press the button too. It would be faster. But there's a real person at the other
end, reading something with my name on it. I want to have read it first.

That's how I think about the whole project now. Let the helper do the typing. Keep the decisions.
