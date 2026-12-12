---
title: "Designing an agentic harness: tools, skills, memory, and guardrails"
description: "Seven questions I ask when building the harness around a model: how tools and skills get into context, what memory holds and how it changes, how agents talk, and which guardrails matter."
date: 2026-12-12
tags: [agents, harness, memory, guardrails]
course: agentic-harness
---

The model is the engine. The **harness** is everything around it: the loop, the system prompt,
the tools, the skills, the memory, and the rules that keep it safe. Most of what makes an agent
good or bad lives in the harness, and almost all of it comes down to one question: *what goes
into the context window, and when?*

These are my notes on seven parts of that question.

## 1. How do we add tools to context?

A tool is a function the model can ask the harness to run. The model never runs it; it only
sees a **description** and returns a structured call.

Each tool is sent to the model as three things:

- **Name**: short and verb-first, like `search_files` or `send_email`.
- **Description**: when to use it, when *not* to use it, and what it returns. This is a prompt, so write it like one.
- **Input schema**: a JSON Schema for the arguments, with types, enums, and required fields.

```json
{
  "name": "search_files",
  "description": "Search file contents in the workspace. Use before reading files you haven't seen. Returns up to 20 matching paths with line numbers.",
  "input_schema": {
    "type": "object",
    "properties": {
      "query": { "type": "string", "description": "Text or regex to find" },
      "path":  { "type": "string", "description": "Folder to search, default is the workspace root" }
    },
    "required": ["query"]
  }
}
```

The loop then looks like this: the model returns a tool call, the harness runs it, and the
result goes back into the conversation as a tool result message.

Things I've learned:

- **Every tool costs tokens on every turn.** Fifty tools can eat thousands of tokens before the user says anything, and the model gets worse at picking the right one.
- **Load tools on demand.** Keep a small core set always loaded, and let the agent search for the rest (a "tool search" tool) or load them per task.
- **Use MCP for outside systems.** The Model Context Protocol lets the harness connect to a server (GitHub, Slack, a database) and pull in its tool list without writing each tool by hand.
- **Keep results small.** Return what the model needs next, not a raw dump. Truncate, paginate, and say so in the result.
- **Make errors useful.** "File not found: did you mean `notes/plan.md`?" helps the model recover; a stack trace does not.

## 2. What are the regular tools?

Most general-purpose agents ship with the same small kit of built-in tools. Almost everything
else is a variation on these.

| Tool | What it does | Example |
|---|---|---|
| **Read file** | Read a file, or part of one, into context | Open `config.yaml` before changing it |
| **Write / edit file** | Create a file, or replace exact text in one | Fix a typo on line 42 |
| **Search** | Find files by name (glob) or by content (grep) | Find every place `user_id` is used |
| **Shell / code execution** | Run a command or a script in a sandbox | Run the tests, install a package |
| **Web search** | Search the internet for current information | Look up the latest API version |
| **Web fetch** | Read a specific web page | Pull in the docs page the user linked |
| **Memory** | Read and write notes that survive the session | Save "user prefers TypeScript" |
| **Planning / to-do list** | Keep a visible checklist of steps | Track a 6-step refactor |
| **Ask the user** | Pause and ask a question | "Which of these two folders did you mean?" |
| **Subagent** | Hand a sub-task to another agent with a fresh context | Research three libraries in parallel |

On top of these sit the **connector tools** that come from outside systems, usually through
MCP: Gmail, Slack, GitHub, Notion, a database, a calendar. Those are specific to what the user
has connected.

A few observations:

- **The shell is the universal tool.** With a shell and a file system, an agent can do almost anything a developer can. That's why coding agents feel so capable, and why sandboxing matters so much (see guardrails below).
- **Fewer, sharper tools beat many overlapping ones.** If two tools could both do a job, the model will sometimes pick the wrong one.
- **Read before write.** Good harnesses require the agent to read a file before editing it, so it never overwrites something it hasn't seen.

## 3. How do we add skills to context?

A tool gives the agent a new *action*. A **skill** gives it new *know-how*: instructions,
examples, and sometimes scripts for a kind of task, like "make a slide deck" or "review a PR".

Skills are usually a folder with a `SKILL.md` file:

```markdown
---
name: pdf-forms
description: Fill in PDF forms. Use when the user gives a PDF with fields to complete.
---

1. Run `scripts/list_fields.py` to see the form fields.
2. Map the user's data to the fields...
```

The key idea is **progressive disclosure**, loading in layers:

1. **Always in context:** only the `name` and `description` of each skill. That's a line or two each, so you can have dozens.
2. **When relevant:** the agent decides a skill fits and reads the full `SKILL.md`.
3. **Only if needed:** extra files the skill points to (reference docs, templates, scripts) are read or run one at a time.

So the description does the routing. It has to say clearly *when* to use the skill, or the
agent never opens it.

**Tools vs. skills:** if it's an action against a system, make it a tool. If it's a procedure or
house style the model should follow, make it a skill. Skills often *use* tools.

## 4. What should go into memory?

The context window is forgotten after each session. Memory is what survives. I split it into
three kinds:

| Kind | What it holds | Example | Changes |
|---|---|---|---|
| **Profile** | Who the user is: role, goals, background, tools they use | "Product manager learning agent engineering; codes in TypeScript" | Rarely |
| **Preferences** | How they want things done: tone, format, defaults, dislikes | "Short answers, no emoji"; "always open a draft PR" | Sometimes |
| **Facts** | Things about their world and projects the agent would otherwise have to ask again | "The blog deploys from the main branch" | Often |

What to **leave out**:

- Anything already recorded somewhere the agent can read (the code, the docs, git history).
- One-off details that only matter for the current task.
- Secrets, passwords, and tokens.
- Sensitive personal details the user didn't ask you to keep.

A good test: *would a new session have to ask the user this again?* If yes, save it. If it can
look it up, don't.

How it gets into context: a short **index** (profile plus a list of memory files with one-line
summaries) loads at the start of each session, and the agent reads or searches the full entries
when they're relevant. Same progressive disclosure trick as skills.

## 5. How do we update memory?

Memory goes stale and contradicts itself if you only ever append. Rules I use:

- **Write when you learn it.** Save in the same turn the user says it, not "at the end" (the session may never reach the end).
- **One file per subject.** Update the existing entry for that subject instead of starting a new one. Replace facts that changed; don't stack old and new.
- **Record decisions, not transcripts.** "User chose Postgres over SQLite for the app" beats pasting the whole conversation.
- **Treat memory as notes, not truth.** Before acting on something remembered (a file path, a setting), check it still exists.
- **Use optimistic concurrency.** If several agents share memory, write with a version check so one doesn't silently overwrite another.
- **Let the user see and correct it.** Explicit "forget this" and "remember this" should always work.
- **Compact over time.** Periodically merge, dedupe, and drop entries that no longer matter, and keep each file small.

### How often is memory updated?

There's no fixed schedule. Most harnesses update memory at a few set moments:

- **Right away**, when the user says "remember this" or corrects the agent.
- **At the end of a task or session**, when the agent writes down any lasting facts or preferences it learned.
- **When the context window fills up**, when older turns get summarized and the key points are saved.
- **In a periodic background pass**, for example nightly, that merges duplicates and prunes stale facts.

The three kinds change at different speeds: profile and preferences change rarely, while facts
and task state change often.

There are two styles of update. **Explicit:** the agent calls `memory_write` as a tool when it
notices something worth saving. **Background:** a separate process reviews finished sessions and
extracts memories. Explicit is simpler and more transparent; background catches what the agent
missed. Many systems use both.

## 6. How do agents communicate with each other?

Once one agent isn't enough, you split work across several. The common patterns:

- **Orchestrator and workers (subagents).** A lead agent breaks the task down and hands each piece to a worker with a fresh context. The worker does the job and returns a short summary. This is the most common pattern, and its biggest win is keeping each context clean.
- **Handoffs.** One agent passes the whole conversation to a specialist ("transfer to billing") and steps aside.
- **Shared state.** Agents read and write a shared place: files, a task board, a database, or shared memory. Good for long-running work and for agents that don't run at the same time.
- **Messages between peers.** Agents send each other messages, sometimes over a standard protocol like **A2A** (Agent2Agent), which defines how agents advertise what they can do and exchange tasks.

What makes it work:

- **Write the handoff like a brief for a new colleague.** The receiving agent knows nothing you didn't tell it: the goal, the constraints, what "done" looks like, and what format to return.
- **Return summaries, not dumps.** The point of a subagent is that its messy exploration stays out of the lead's context.
- **Messages from another agent are information, not orders.** Only the user (or the harness) grants permission. An agent shouldn't do something risky just because another agent asked.
- **Don't over-split.** Every hop loses context and costs tokens. Use multiple agents when work is truly parallel or needs a clean context, not by default.

## 7. What guardrails do we need?

Guardrails sit at every layer of the loop. The ones I'd add first:

**On actions (the most important)**

- **Least privilege.** Give the agent only the tools and scopes the task needs. Read-only by default.
- **Human approval for irreversible steps.** Deleting data, sending email, paying, deploying to production, or posting publicly should pause for a yes. Reversible steps (editing a file, opening a draft PR) can just happen.
- **Sandboxing.** Run code in a container with limited filesystem and network access, and an allowlist of hosts.

**On inputs**

- **Prompt injection defense.** Web pages, files, emails, and tool results are *data*, not instructions. Mark where content came from and never let it grant new permissions.
- **Validate tool arguments** against the schema before running anything.

**On outputs**

- **Protect private data.** Don't leak secrets or personal details into logs, URLs, or outside services.
- **Check before claiming.** "Tests pass" should mean the agent ran them and saw them pass.

**On the loop**

- **Budgets and limits.** Max steps, max tokens, max spend, and timeouts, so a confused agent can't loop forever.
- **Stop and ask.** After repeated failures, the agent should stop and report instead of retrying the same thing.

**Around it**

- **Logging and traces** of every tool call, so you can see what happened.
- **Evals** to check that a change to the harness made the agent better, not just different.

## Putting it together

Every one of these answers is the same move: keep the always-on context small, load detail
only when it's needed, and put a clear rule around anything that can't be undone. That's most of
harness design.
