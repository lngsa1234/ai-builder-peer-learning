---
title: "Agent Foundations"
description: "The building blocks every agent is made of: calling LLMs, managing context and memory, retrieval, tools, and the agent loop."
url: "https://ai-builder-peer-learning.vercel.app/courses/agent-foundations/"
started: 2026-12-11
status: planned

# Add videos to a week with:
#   video:  { title: "...", url: "https://www.youtube.com/watch?v=...", source: "..." }
#   videos: [ { title, url, source }, ... ]   (more than one)
weeks:
  - title: "Week 1: LLM API, context engineering, and memory"
    goal: "Learn to talk to a model directly and control what it sees and remembers."
    learn:
      - "Call an LLM API: messages, system prompts, model choice, and key parameters like temperature and max tokens."
      - "Context engineering: decide what goes into the context window, in what order, and how to stay within token limits."
      - "Memory: short-term memory within a conversation, and long-term memory that persists across sessions."

  - title: "Week 2: RAG"
    goal: "Give a model knowledge it wasn't trained on by retrieving the right information at the right time."
    learn:
      - "How retrieval-augmented generation (RAG) works, end to end."
      - "Chunk documents, create embeddings, and search a vector store."
      - "Improve answers with better retrieval, and check that responses are grounded in the sources."

  - title: "Week 3: Tool calling, MCP, and skills"
    goal: "Let a model take actions by calling tools, connect it to other systems with MCP, and know when to reach for skills instead."
    video:
      title: "MCP vs API: Simplifying AI Agent Integration with External Data"
      url: "https://www.youtube.com/watch?v=7j1t3UZA1TY"
      source: "Martin Keen · IBM Technology (YouTube)"
    videos:
      - title: "Skills vs MCP vs Plugins vs Connectors, Explained for Beginners"
        url: "https://www.youtube.com/watch?v=kF2mQhiSmM0"
        source: "AI School 101 (YouTube)"
    learn:
      - "Define tools with clear names, descriptions, and input schemas the model can follow."
      - "Handle the tool-call cycle: the model requests a call, your code runs it, and the result goes back to the model."
      - "Use the Model Context Protocol (MCP) to connect agents to tools and data through a standard interface."
      - "How MCP compares with traditional APIs, including how agents discover available tools at runtime."
      - "How MCP differs from skills, plugins, and connectors, and when to use each."

  - title: "Week 4: Agent loop and skills"
    goal: "Put it all together into an agent that plans, acts, and checks its own work, and give it skills it can load when needed."
    video:
      title: "How We Build Effective Agents"
      url: "https://www.youtube.com/watch?v=D7_ipDqhtwk"
      source: "Barry Zhang, Anthropic · AI Engineer (YouTube)"
    videos:
      - title: "Don't Build Agents, Build Skills Instead"
        url: "https://www.youtube.com/watch?v=CEvIs9y1uog"
        source: "Barry Zhang & Mahesh Murag, Anthropic · AI Engineer (YouTube)"
    learn:
      - "The agent loop: call the model, run tools, observe results, and repeat until the task is done."
      - "The harness around the loop: guardrails, memory, error handling, and stopping conditions."
      - "When an agent is the right choice versus a simpler workflow, and why to keep agents simple."
      - "Skills: package domain know-how that an agent loads only when it needs it, so one agent can work across many domains."

  - title: "Final assignment: Build an agent from scratch"
    kind: final
    goal: "Put weeks 1 to 4 together by writing your own small agent, one piece at a time."
    video:
      title: "Let's Build an Agent from Scratch"
      url: "https://www.youtube.com/watch?v=xzXdLRUyjUg"
      source: "Kam Lasater, Manufactured · AI Engineer (YouTube)"
    tasks:
      - "Watch the talk, then start from a plain LLM API call."
      - "Turn it into a loop and add one tool the model can call, such as web search."
      - "Add a check (a second model call works) that decides whether the task is really done."
      - "Give the agent a to-do list for planning, and cap how many times the loop can run."
      - "Try it on a real task, note where it fails, and write up what you learned as a note."
---
