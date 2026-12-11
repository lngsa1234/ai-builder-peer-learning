---
title: "AI Evals in Practice"
description: "How to tell whether an AI product actually works: build test sets, write automated checks and LLM judges, and use evals to improve agents over time."
url: "https://ai-builder-peer-learning.vercel.app/courses/ai-evals-in-practice/"
started: 2026-12-11
order: 3
status: planned

weeks:
  - title: "Week 1: Why evals matter"
    goal: "Understand why AI systems need evals, and what makes them different from regular software tests."
    video:
      title: "AI Eval Concepts Explained in 15 Minutes"
      url: "https://www.youtube.com/watch?v=3rlYBCDK0K4"
      source: "Hamel Husain (YouTube)"
    learn:
      - "Why the same prompt can pass today and fail tomorrow, and how evals catch it."
      - "The main kinds of evals: code checks, LLM-as-judge, and human review."
      - "Start with error analysis: read real outputs and name the ways they fail."

  - title: "Week 2: Build your test set"
    goal: "Create a small, realistic set of examples that covers what users actually do."
    learn:
      - "Collect examples from real usage, then add edge cases and tricky inputs."
      - "Label recurring failures so each test checks something that matters."
      - "Keep the test set fresh as the product and its users change."

  - title: "Week 3: Automated checks and LLM judges"
    goal: "Score outputs automatically so you can test every change in minutes."
    video:
      title: "How to Write Your First AI Eval"
      url: "https://www.youtube.com/watch?v=gv4w23xYj-0"
      source: "SallyAnn DeLucia, Arize AI · AI Engineer (YouTube)"
    learn:
      - "Turn \"looks good to me\" into concrete pass/fail criteria before you automate anything."
      - "Write code checks for clear rules like format, length, and required facts."
      - "Write LLM-as-judge prompts for subjective qualities like tone and helpfulness."
      - "Check that your judge agrees with human ratings before you trust it."

  - title: "Week 4: Evaluate agents"
    goal: "Go beyond the final answer and check every step an agent takes."
    video:
      title: "Building Closed-Loop Evals for a Multimodal Agent at Scale"
      url: "https://www.youtube.com/watch?v=31GUkCBD-Uc"
      source: "Soumya Gupta & Jai Chopra, Uber · AI Engineer (YouTube)"
    learn:
      - "Use traces to see each model call and tool call an agent made."
      - "Check tool choice, step order, and whether the task was really completed."
      - "Compare versions on the same cases, and turn failures into regression tests."
      - "Close the loop: combine offline tests with live production signals, and watch for reward hacking."

  - title: "Final project: Evaluate one of your agents"
    kind: final
    goal: "Put evals in place for an agent you built in another course."
    tasks:
      - "Pick an agent you built, such as your from-scratch agent or file organizer."
      - "Read 20 to 30 real outputs and list the ways it fails."
      - "Build a test set and at least one code check and one LLM judge."
      - "Make one improvement, rerun the evals, and write up what changed as a note."
---
