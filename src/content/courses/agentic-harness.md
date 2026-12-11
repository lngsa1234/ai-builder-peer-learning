---
title: "Agentic Harness"
description: "Learning how to build the harness around a model: the loop, tools, memory, and guardrails that turn an LLM into an agent."
url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"
source: "YouTube"
started: 2026-12-11
status: in-progress

links:
  - label: "Andrew Ng's course"
    url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"

# From the Agent Harness Engineering course page (DeepLearning.AI)
learn:
  - "How an agent harness wraps an LLM in code that calls it in a loop, letting it decide which tool to call or action to take next."
  - "Add guardrails that block reads of sensitive files, redact API keys before the LLM sees them, and ask for your approval before moving confidential files."
  - "Add memory so your agent asks how you like your files organized once, then reuses that preference on later runs."

# Agent Harness Engineering videos, Andrew Ng (DeepLearning.AI, free account needed)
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

# Add more use cases by copying one of the blocks below.
useCases:
  - title: "File organizer agent"
    description: "An agent that cleans up a messy Downloads folder. The harness calls the LLM in a loop and gives it tools to list files, create subfolders, and move files into them. It starts from a single prompt to a coding agent."
    source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
    url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
  - title: "Guardrails for a safe agent"
    description: "Extend the file organizer so the harness keeps API keys away from the LLM, blocks reads of sensitive files, and asks a human for approval before moving confidential files."
    source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
    url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
  - title: "Agent memory for user preferences"
    description: "Give the agent memory: it asks once how you like files organized, saves that preference, and reuses it on later runs instead of asking again."
    source: "Agent Harness Engineering, Andrew Ng (DeepLearning.AI)"
    url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
  - title: "Model vs. harness"
    description: "Why the same model performs very differently depending on its harness: the tools, memory, and loops around it drive much of what an agent can actually do."
    source: "AI Model vs Agentic Harness, Martin Keen (IBM Technology)"
    url: "https://www.youtube.com/watch?v=ZELPNFXJ4_o"
---

**Course video:** [https://www.youtube.com/watch?v=ZELPNFXJ4_o](https://www.youtube.com/watch?v=ZELPNFXJ4_o)
("AI Model vs Agentic Harness: What Actually Drives AI", IBM Technology)

**Hands-on course:** [Agent Harness Engineering](https://www.deeplearning.ai/short-courses/agent-harness-engineering/)
by Andrew Ng on DeepLearning.AI, where you build a file-organizing agent step by step.

My notes from working through this course. To add a note to it, set
`course: agentic-harness` in the note's front matter.
