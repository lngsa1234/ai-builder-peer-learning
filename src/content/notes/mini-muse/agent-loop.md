---
title: "Build a basic agent runtime and loop"
description: "The loop that turns a chat model into an agent, in about 40 lines, and the runtime you need around it."
date: 2026-12-21
order: 2
tags: [agents, mini-muse, agent-loop]
steps:
  - title: "Add the agent loop"
    description: "Use this on a project that already has a chat page and a server."
    prompt: |
      Turn my chat into an agent that can use tools.

      1. On the server, write a loop: send the conversation and the tool list to the model,
         run any tools it asks for, add the results to the conversation, and repeat until it
         answers without a tool.
      2. Stop after 12 rounds. Then ask the model for a final answer without tools.
      3. If a tool fails, send the error back to the model as the result. Don't end the turn.
      4. Start with two tools: search my library, and read one document.
      5. Show each tool call in the chat as it happens.

      Write tests with a fake model, so they run without an API key: one plain answer, one
      tool call, one tool that fails, and one model that never stops calling tools.
  - title: "Add the runtime around it"
    prompt: |
      Add a runtime around my agent loop, so one function runs a whole chat turn.

      It should save my message, build the system prompt from my saved memories and goals,
      run the loop, save the reply as it's written, and send progress to the page.
      Only one turn may run at a time, and a Stop button must end it.
      Closing the tab must not lose the reply.
---

A chat model answers. An agent **acts, looks at the result, and decides what to do next**. The
difference is a loop.

## The loop

```text
messages + tools ─► model ─► answer?  ─► done
        ▲             │
        │             └─► tool call ─► run the tool
        └──────── add the result ◄──────────┘
```

Here is a complete one in JavaScript. It has the same shape as Mini Muse's
[loop.js](https://github.com/lngsa1234/mini-muse-mvp/blob/main/server/agent/loop.js), with the
extras removed.

```js
const MAX_STEPS = 12;

async function callModel(messages, tools) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      ...(tools.length && {
        tools: tools.map(({ name, description, parameters }) => ({
          type: "function",
          function: { name, description, parameters },
        })),
      }),
    }),
  });
  if (!res.ok) throw new Error(`Model request failed: ${res.status}`);
  return (await res.json()).choices[0].message;
}

async function runTool(tools, call) {
  const tool = tools.find((t) => t.name === call.function.name);
  if (!tool) return `Error: unknown tool ${call.function.name}`;
  try {
    return JSON.stringify(await tool.run(JSON.parse(call.function.arguments)));
  } catch (e) {
    return `Error: ${e.message}`; // the model reads this and can recover
  }
}

export async function runLoop(messages, tools) {
  for (let step = 0; step < MAX_STEPS; step++) {
    const reply = await callModel(messages, tools);
    messages.push(reply);
    if (!reply.tool_calls) return reply.content; // no tool wanted: this is the answer
    for (const call of reply.tool_calls) {
      const content = await runTool(tools, call);
      messages.push({ role: "tool", tool_call_id: call.id, content });
    }
  }
  messages.push({ role: "user", content: "No more tool calls. Say what you did and what's left." });
  return (await callModel(messages, [])).content;
}
```

A tool is a name, a description the model reads, a schema for its input, and a function:

```js
const searchLibrary = {
  name: "docs_search",
  description: "Search the user's documents. Use before answering questions about them.",
  parameters: {
    type: "object",
    properties: { query: { type: "string" } },
    required: ["query"],
  },
  run: async ({ query }) => library.filter((d) => d.text.includes(query)),
};
```

## The four details that matter

- **A step limit.** Without one, a confused model can call tools forever. Mini Muse has stopped at 12 since the first commit.
- **A last answer.** When the limit hits, ask once more without tools. Otherwise the user gets an empty reply.
- **Errors go back to the model.** A failed search is information. The model can try another query or explain the problem.
- **Every call gets a result.** Each result carries the id of its call, or the next request is rejected.

## The runtime

The loop only knows about messages and tools. The **runtime** is what makes it a product. In Mini
Muse, [one chat turn](https://github.com/lngsa1234/mini-muse-mvp/blob/main/docs/architecture/workflows/chat-turn.md) goes like this:

1. Check that no other turn is running, and save your message.
2. Load your memories, goals, ideas, and settings.
3. Build the system prompt, and add the last 18 messages.
4. Run the loop, sending text and tool calls to the page as they happen.
5. Save the reply, and mark the turn finished.

## Browser or server?

Mini Muse first ran the loop in the browser. That was quick to build, and approval cards were easy
because the page was right there. It
[moved to the server](https://github.com/lngsa1234/mini-muse-mvp/commit/a1f1afd) on November 20 for
three reasons:

- A turn stopped when the tab closed.
- The rules ran in the page, so a changed page could skip them.
- A laptop and a desktop showed different chats.

If you're starting today, start on the server. Either way, keep the API key there.

## What broke, and the fix

| What I saw | Fix |
|---|---|
| Eight slow tool calls ran one after another | [Run read-only tools at the same time](https://github.com/lngsa1234/mini-muse-mvp/commit/affeea2). Anything that writes still runs alone, in order. |
| "Please hold on while I prepare the document," and then nothing | [Send it back once](https://github.com/lngsa1234/mini-muse-mvp/commit/720d7e6): you said you're doing it, so call the tool or say you aren't. |
| The model typed "(Actions taken: …)" instead of acting | The history showed past actions as text, and the model copied it. The same commit stores them as real tool calls. |
| Goal steps marked done with no work behind them | [The step must name a tool that ran this turn](https://github.com/lngsa1234/mini-muse-mvp/commit/a432600), and code checks it. |

The last one took three tries on the same day. First, code asked for proof but left the model a
"the user confirmed it" option. The model used that option to pass, so
[the next commit removed it](https://github.com/lngsa1234/mini-muse-mvp/commit/4d2ac90). If the
model can grant itself an exception, it isn't a rule.
