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
    videos:
      - title: "Smarter Models Killed the Harness. Here's What's Left"
        url: "https://www.youtube.com/watch?v=7Y4sbZgBdnc"
        source: "Jediah Katz · AI Engineer (YouTube)"
    learn:
      - "The difference between an AI model and the agentic harness around it."
      - "The parts of a harness: tools, memory, and the loop that calls the model."
      - "Why the harness, not just the model, drives how well an agent performs."
      - "As models get smarter, what the harness still has to handle: infrastructure, trust and security, and efficiency."

  - title: "Week 2: Practice by building a file organizer agent"
    goal: "Build an agent that tidies a messy Downloads folder, then make it safe and give it memory."
    video:
      title: "Agent Harness Engineering"
      url: "https://www.deeplearning.ai/short-courses/agent-harness-engineering/"
      source: "Andrew Ng · DeepLearning.AI · free account"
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

  - title: "Week 3: Build an agentic analytics harness"
    goal: "See how a production team designs, sizes, and measures an agentic harness, using Omni's analytics agent as a case study."
    video:
      title: "Building the best agentic analytics harness: Powered by Claude, built with Claude Code"
      url: "https://www.youtube.com/watch?v=K4-flzsPraE"
      source: "Chris Merrick, CTO of Omni · Claude (YouTube)"
    learn:
      - "How Omni structures its multi-agent system for analytics."
      - "How to design and size the tools an agent can call."
      - "How to measure whether the harness is actually working."
      - "What it looks like to build the platform with Claude Code, which wrote most of its code."

  - title: "Week 4: Build an agent from scratch"
    goal: "Write a small agent yourself, adding one harness piece at a time, so every part of the loop makes sense."
    video:
      title: "Let's Build an Agent from Scratch"
      url: "https://www.youtube.com/watch?v=xzXdLRUyjUg"
      source: "Kam Lasater, Manufactured · AI Engineer (YouTube)"
    learn:
      - "Start from a plain model call and turn it into an agent loop."
      - "Add a tool the model can request while your code runs it, including several tool calls at once."
      - "Use a second model as a judge to check whether the task is really done."
      - "Give the agent a to-do list for planning and memory, and cap how many times the loop can run."

  - title: "Week 5: Multi-agent systems"
    goal: "Learn how to split work across several agents in a way that holds up in production."
    video:
      title: "The Multi-Agent Architecture That Actually Ships"
      url: "https://www.youtube.com/watch?v=ow1we5PzK-o"
      source: "Luke Alvoeiro, Factory · AI Engineer (YouTube)"
    learn:
      - "Five common multi-agent strategies and how to combine them."
      - "A three-role design: an orchestrator, workers, and validators that check the work."
      - "Keep quality and context across agents with validation contracts and structured handoffs."
      - "Why running agents one after another can beat running them in parallel, and how to pick a model for each role."
---


