---
title: "Agentic Harness"
description: "Learning how to build the harness around a model: the loop, tools, memory, and guardrails that turn an LLM into an agent."
url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"
source: "YouTube"
started: 2026-12-11
status: in-progress

# Each week is one section on the page. Copy a week block to add Week 3, etc.
weeks:
  - title: "Week 1: Learn the concepts"
    goal: "Understand what an agentic harness is and why it matters as much as the model."
    video:
      title: "AI Model vs Agentic Harness: What Actually Drives AI"
      url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"
      source: "Martin Keen, IBM Technology (YouTube)"
    learn:
      - "The difference between an AI model and the agentic harness around it."
      - "The parts of a harness: tools, memory, and the loop that calls the model."
      - "Why the harness, not just the model, drives how well an agent performs."
    useCases:
      - title: "Model vs. harness"
        description: "The same model performs very differently depending on its harness: the tools, memory, and loops around it shape much of what an agent can actually do."
        source: "AI Model vs Agentic Harness, Martin Keen (IBM Technology)"
        url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"

  - title: "Week 2: Practice by building a file organizer agent"
    goal: "Build an agent that tidies a messy Downloads folder, then make it safe and give it memory."
    video:
      title: "Agent Harness Engineering"
      url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
      source: "Andrew Ng, DeepLearning.AI (free account needed)"
    learn:
      - "How an agent harness wraps an LLM in code that calls it in a loop, letting it decide which tool to call or action to take next."
      - "Add guardrails that block reads of sensitive files, redact API keys before the LLM sees them, and ask for your approval before moving confidential files."
      - "Add memory so your agent asks how you like your files organized once, then reuses that preference on later runs."
    lessons:
      - title: "Build an Agent by Wrapping an LLM with a Harness"
        url: "https://www.deeplearning.ai/courses/agent-harness-engineering/lesson/0k7lsk/build-an-agent-by-wrapping-an-llm-with-a-harness"
        length: "8 min"
      - title: "Why Agent Harness Engineering"
        url: "https://www.deeplearning.ai/courses/agent-harness-engineering/lesson/nab5i8/why-agent-harness-engineering"
        length: "8 min"
      - title: "Agent Safety: Implementing Guardrails"
        url: "https://www.deeplearning.ai/courses/agent-harness-engineering/lesson/rm38gd/agent-safety%3A-implementing-guardrails"
        length: "8 min"
      - title: "Agent Memory"
        url: "https://www.deeplearning.ai/courses/agent-harness-engineering/lesson/796orm/agent-memory"
        length: "5 min"
      - title: "Practice Build with Andrew"
        url: "https://www.deeplearning.ai/courses/agent-harness-engineering/lesson/2fiel0/practice-build-with-andrew"
        length: "13 min"
    useCases:
      - title: "File organizer agent"
        description: "The harness calls the LLM in a loop and gives it tools to list files, create subfolders, and move files into them, starting from a single prompt to a coding agent."
        source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
        url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
      - title: "Guardrails for a safe agent"
        description: "Keep API keys away from the LLM, block reads of sensitive files, and ask a human before moving confidential files."
        source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
        url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
      - title: "Agent memory for user preferences"
        description: "The agent asks once how you like files organized, saves that preference, and reuses it on later runs."
        source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
        url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
---

A two-week plan: learn the ideas first, then build something real with them.
To add a note to this course, set `course: agentic-harness` in the note's front matter.
