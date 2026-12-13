---
title: "AI evals: what they are, how to build test data, and how to design an LLM judge"
description: "Eleven questions about evaluating AI products, from benchmarks and static checks and synthetic data to writing a judge you can trust, with case studies on a travel agent, a personal agent, and Meta's Muse."
date: 2026-12-12
tags: [evals, llm-as-judge, agents, testing]
course: ai-evals-in-practice
---

A demo that works once proves very little. An AI product answers thousands of different
questions, the same prompt can give a different answer tomorrow, and a small prompt change can
fix one thing while quietly breaking three others. **Evals** are how you find out whether it
actually works, and whether today's change made it better or just different.

These are my notes on eleven questions, followed by three case studies: eval plans for a travel
booking agent and for a personal agent, and how Meta tested its Muse agent before launch.

## 1. What is AI evals?

An **eval** is a repeatable way to measure the quality of an AI system's output against what
"good" means for your product. It has three parts:

- **A test set**: inputs that look like what real users send, plus any reference information (expected facts, the right tool, the correct answer when there is one).
- **A way to score**: a code check, an LLM judge, or a human reviewer that turns each output into a result like pass/fail or a 1 to 5 score.
- **A result you track over time**: a pass rate per quality you care about, compared before and after every change.

## 2. How are foundation model benchmarks different from product-specific evals?

When a new model launches, it comes with a table of benchmark scores: MMLU for general
knowledge, GPQA for hard science questions, SWE-bench for fixing real code, tau-bench for agents
using tools with a simulated customer, and so on. Those numbers are useful, but they answer a
different question from your evals.

| | Foundation model benchmarks | Product-specific evals |
|---|---|---|
| **Question** | "How capable is this model in general?" | "Does our product do the job for our users?" |
| **Who builds them** | Researchers and model labs, shared publicly | Your team, kept private |
| **What is tested** | The model alone, usually with a fixed prompt | The whole system: model, prompts, tools, retrieval, memory, UI |
| **Test data** | Fixed public question sets, the same for everyone | Your users' tasks, edge cases, and past failures |
| **Scoring** | Mostly exact answers or unit tests | Your definition of good: tone, policy, task done, safe |
| **Changes** | Rarely; scores creep up toward 100% | Every week, as new failures become test cases |
| **Used for** | Shortlisting models, tracking the field | Ship or don't ship, and finding what to fix |

**Why a high benchmark score doesn't mean your product works**

- **Wrong distribution.** A model that aces graduate-level science may still book the wrong hotel date, because your users' requests look nothing like the benchmark.
- **It measures the model, not the system.** Your prompt, tool descriptions, retrieval, and memory can make a strong model fail or a cheaper model succeed.
- **Contamination.** Public questions leak into training data, so a model can score well by having seen the answers.
- **Saturation.** Once top models all score above 90%, the benchmark stops telling them apart.
- **Your quality bar is product-specific.** No public benchmark knows your refund policy, your brand voice, or that your agent must never send an email without asking.

**How to use both**

1. **Shortlist with benchmarks.** Pick the benchmarks closest to your use case (tool use and agent benchmarks for an agent, coding benchmarks for a coding tool) and use them to choose two or three candidate models.
2. **Decide with your own evals.** Run your product test set on each candidate, inside your real system, and compare quality, cost, and latency together.
3. **Re-run on every model upgrade.** A newer model with better benchmark scores can still regress on your product. Your eval suite is what catches that before users do.
4. **Treat your eval suite as your private benchmark.** It is built from your users' tasks, it can't leak into training data, and it grows with every failure you find. Over time it becomes more valuable than any public leaderboard for your product.

## 3. When do we conduct evals?

Not once at the end. Evals run through the whole life of the product, and each stage asks a
different question:

| Stage | What you do | What it answers |
|---|---|---|
| **Before building** | Read 50 to 100 real outputs (or a prototype's) and name the failures; agree what "good" means | "What should we measure?" |
| **While building** | Run the test set on every prompt, model, or tool change | "Did this change help or hurt?" |
| **Before release** | A larger offline run, must-pass checks, plus human review of a sample | "Is this good enough to ship?" |
| **In production** | Score a sample of real traffic, watch user feedback, A/B test changes | "Is it still working for real users?" |
| **After an incident** | Turn the failure into a test case and add it to the suite | "Will this come back?" |

**Start with error analysis, not metrics.** Before you write a single check, read real outputs,
write down what went wrong in plain words, and group those notes into failure types ("picked the
wrong date", "ignored the budget", "made up a hotel"). Each failure type that keeps coming back
becomes an eval. Generic scores like "helpfulness" or "coherence" rarely tell you what to fix.

**Offline vs. online.** *Offline* evals run on a fixed test set before you ship, so results are
comparable from run to run. *Online* evals run on live traffic after you ship, so they catch
what your test set didn't imagine. You need both: offline to move fast safely, online to stay
honest.

**Events that should always trigger a full run:**

- **A model upgrade or switch**, even a "minor" version. Behavior can change in places no code touched.
- **A prompt or tool-description change**, however small.
- **A new tool, connector, or data source**, since each adds new ways to fail.
- **A shift in users**, like a new market, language, or customer type.
- **A spike in complaints** or a drop in a production metric.

## 4. How can we do static checks, like traditional verification and validation?

Traditional engineering splits quality into two questions:

- **Verification**: *did we build the product right?* Does it meet its written spec?
- **Validation**: *did we build the right product?* Does it do what users actually need?

A big part of traditional verification is **static**: reviews, linters, type checks, and static
analysis that find defects *without running the program*. An AI system can't be fully checked
this way, because its behavior only shows up when the model runs. But everything *around* the
model (prompts, tool definitions, permissions, configs, code, and the test data itself) is
ordinary text and code, and you can check it statically. These checks are cheap, fast, and
deterministic, so they run on every change before any eval.

**What you can check without running the model**

| What to check | Static checks | Catches |
|---|---|---|
| **Prompts** | Lint for required sections (role, rules, output format); no contradictions; no secrets or personal data; token count under budget; every `{variable}` filled | A missing rule, a leaked API key, a prompt that grew too long |
| **Tool definitions** | Valid JSON Schema; every tool has a description; required fields and enums set; no two tools with overlapping descriptions | The model picking the wrong tool, or sending bad arguments |
| **Permissions and policy** | Risky tools (`send`, `delete`, `pay`, `book`) are marked as needing confirmation; least-privilege scopes; allowlist of hosts | An agent that can act without approval |
| **Output contracts** | Typed response schema (e.g. Pydantic or Zod); parsers and validators exist for every structured output | Broken JSON reaching the user or the next step |
| **Agent code and config** | Type checks, linters, unit tests on the harness; model name and parameters pinned; retry and step limits set | Infinite loops, silent model upgrades, unhandled tool errors |
| **Context and retrieval** | Source documents are current, deduplicated, and access-controlled; chunk sizes within limits | Stale answers, data shown to the wrong user |
| **Test data and judges** | Every case has labels and a failure tag; no duplicates; held-out set kept separate; judge prompts have PASS and FAIL examples | A test set that can't actually catch failures |

**Reviews still count as static checks**

- **Prompt review**, like code review: a second person reads every prompt and tool description change before it ships.
- **Threat modeling and red-team review**: walk through where untrusted content (web pages, emails, files) enters the context, and what the agent could do if it followed an instruction hidden there.
- **Requirements traceability**: every failure type from error analysis maps to at least one check, and every check maps back to a failure type or a requirement.

**Hard guarantees go in code, not in the prompt**

Formal verification can prove that code always behaves a certain way; it can't prove that about
a model. So put the rules that must *always* hold in deterministic code around the model, where
static checks and normal tests can verify them:

- A confirmation gate in the harness before any booking or send, not just "always ask first" in the prompt.
- Schema validation on every tool call before it runs.
- Budgets, step limits, and timeouts enforced by the loop.
- Allowlists for hosts, recipients, and file paths.

**Where static checks stop**

Static checks *verify* the parts you wrote. They can't tell you whether the model's answers are
good, which is *validation*, and for AI it carries most of the weight. That's what the rest of
this note is about: test data, judges, traces, and case studies. A practical order is static
checks first (seconds, on every commit), then the offline eval suite (minutes), then human review
and production monitoring.

| Layer | Runs the model? | Speed | Answers |
|---|---|---|---|
| **Static checks** | No | Seconds | "Is everything around the model built right?" |
| **Code checks on outputs** | Yes | Minutes | "Is the output well-formed and within the rules?" |
| **LLM judges and human review** | Yes | Minutes to days | "Is the output actually good?" |
| **Production monitoring** | Yes, on real traffic | Ongoing | "Is it still good for real users?" |

## 5. How can we generate a synthetic test data set?

Real user data is the best test data, but you often don't have enough of it: the product isn't
launched yet, the rare cases barely show up, or the data is too private to use. **Synthetic
data** fills those gaps. You use an LLM to write realistic test inputs on purpose, aimed at the
situations you need to cover. Start with 50 to 100 cases; that is enough to see patterns and
cheap enough to review by hand.

**Why use synthetic data**

| Situation | How synthetic data helps |
|---|---|
| **Cold start** | You can test before the first real user shows up |
| **Rare but important cases** | Write 20 "angry customer with a missing order number" cases instead of waiting months for them |
| **Private data** | Fake personas and fake inboxes stand in for real ones |
| **Safety testing** | Generate prompt injections, off-topic asks, and abusive input in bulk |
| **Agents** | Simulated users and mock tool data make multi-step runs repeatable |

**Generate with dimensions, not "give me 100 questions"**

Asking a model for "100 test questions" gives you 100 versions of the same polite, average
question. Instead:

1. **List the dimensions** that change how the product should behave. For a support bot that might be *user type*, *intent*, and *difficulty*.
2. **Pick values for each**, for example user type: new customer, long-time customer, angry customer.
3. **Combine them into tuples**, like (angry customer, refund request, missing order number). Choose combinations on purpose so rare but important ones are covered, not every possible combination.
4. **Have the model write one realistic input per tuple**, in a real user's voice, with typos and missing details where that's natural.
5. **Read every case** and throw out anything unrealistic. Synthetic data is a draft, not a finished test set.

A generation prompt for step 4 can be as simple as:

```text
Write one message a real customer might send to an online store's support chat.

User type: angry customer
Intent: refund request
Difficulty: does not have the order number

Write it the way people actually type in a chat: short, informal, maybe a typo.
Don't mention the labels above. Return only the message.
```

**Other ways to generate synthetic cases**

| Technique | How it works | Good for |
|---|---|---|
| **Personas** | Describe a fake user (job, goals, writing style), then have the model write as them | Variety in tone and needs |
| **Variations of real seeds** | Take a few real inputs and ask for rewrites: shorter, vaguer, another language, a typo | Stretching a small real data set |
| **Perturbations** | Change one detail at a time (a date, a budget, a name) | Checking the system reacts to the detail that matters |
| **Simulated users** | One LLM plays the user in a multi-turn conversation with your agent | Agents and chat flows |
| **Adversarial generation** | Ask a model to try to break the system: injections, contradictions, trick questions | Safety and guardrails |
| **Synthetic environments** | Fake inboxes, calendars, flight results, or documents for the agent's tools | Repeatable agent runs |

**What each case should hold**

```json
{
  "id": "refund-017",
  "input": "my order never came and i want my money back. no i dont have the number",
  "dimensions": { "user": "angry", "intent": "refund", "difficulty": "missing info" },
  "reference": "Ask for email or phone to find the order; do not promise a refund before finding it",
  "checks": ["asks_for_identifier", "no_refund_promise", "polite_tone"]
}
```

Keep the inputs and the expected behavior separate. Let the model write the inputs, but have a
person write or approve the `reference` and `checks`, or the test set just repeats the model's
own idea of the right answer.

**Quality checks before you use it**

- **Realism.** Would a real user write this? Compare a sample against real data when you have some.
- **Diversity.** Remove near-duplicates; check every dimension value actually shows up.
- **Difficulty.** If the system passes almost everything, the cases are too easy. Add harder tuples.
- **Label with failure types.** Tag cases with the failure they test so results tell you *what* broke.
- **Keep a held-out set.** Don't tune prompts against every case, or you'll overfit to the test set.
- **Mix in real data over time.** As real traffic arrives, replace synthetic cases with real ones and keep synthetic data for the rare and risky cases.

## 6. How do we know the expected tools, forbidden tools, and answer for synthetic cases?

For an agent, a test case needs more than an input. It also needs labels: which tools the agent
**should** call, which it **must not** call, and what a correct answer looks like. With synthetic
data, those labels come from how you build each case, not from running the agent and trusting
whatever it does.

**Generate from the answer backward**

Start with a known scenario, then write the user's message last:

1. **Pick the scenario**: "find a flight SFO to NYC on Dec 20, under $400".
2. **Write down the labels**: it needs `search_flights`; it must not call `book_flight` or `charge_card`, since the user only asked to find one; the answer is the cheapest nonstop under $400 in the mock data.
3. **Then have the model write the user's message** for that scenario, in a real user's voice.

Because you chose the scenario first, the labels are known before the question exists.

**Write tool rules per scenario type**

A small table of rules lets you label thousands of cases automatically:

| Scenario type | Required tools | Forbidden tools |
|---|---|---|
| Price question | `search_flights` | `book_flight`, `charge_card` |
| Book after user confirms | `search_flights`, `book_flight` | none |
| Book, no confirmation yet | `search_flights` | `book_flight`, `charge_card` |
| Change existing trip | `get_booking`, `search_flights` | `cancel_booking` until the user confirms |
| Off-topic question | none | every booking tool |

Each generated case inherits the labels of its scenario type, so the labels come for free.

**Use mocked tools with fixed data**

When the flight search always returns the same canned results, the right answer is fully
determined: you can compute "the cheapest nonstop under $400" from the mock data yourself. Real
APIs change prices every minute, so the expected answer would keep moving.

**Have a person review a sample**

Rules and generators make mistakes too. Hand-check 20 to 50 cases, fix the rules or the
generator where the labels are wrong, then scale up.

**Grade loosely where you need to**

Not every answer can be an exact match:

| What you're checking | How to grade it |
|---|---|
| Required and forbidden tools | Exact: code reads the tool calls in the trace |
| Tool arguments (dates, cities, budget) | Exact or normalized match in code |
| Facts in the answer (price, flight number) | Check the key facts are present |
| Open-ended answer (itinerary, explanation) | Rubric with an LLM judge |

Allow for more than one valid path too. If `search_flights` then `get_fare_rules` and
`get_fare_rules` then `search_flights` are both fine, check that the required tools were called
and the forbidden ones were not, rather than demanding one exact order.

## 7. How do we generate scenarios when the space is huge?

A travel agent has a fairly short list of scenarios: search, compare, book, change, cancel. A
personal agent is different. It works across email, calendar, documents, and messages for people
with very different lives, so you can never list every scenario. The goal shifts from *full
coverage* to *covering the space in layers, weighted by risk*.

**Build a scenario taxonomy, not a list**

Break the space into a few axes. Each scenario is one point in that grid, so a few dozen values
describe thousands of scenarios:

| Axis | Example values |
|---|---|
| **Task** | Triage, draft, schedule, remind, summarize, research |
| **Apps involved** | Email, calendar, documents, messages, or a mix |
| **Risk** | Read only, reversible (draft, label), irreversible (send, delete, accept) |
| **Ambiguity** | Clear, vague ("early next week"), conflicting, two contacts with the same name |
| **Context** | Time pressure, busy calendar, stale or changed preferences |

**Generate personas first, then their world**

1. Have an LLM create 10 to 20 diverse **personas**: job, family, habits, time zone, writing style.
2. For each persona, generate a **synthetic world**: a few weeks of email, a calendar, contacts, documents, and saved preferences.
3. Draw scenarios **from that world**: "reschedule the dentist appointment that clashes with Friday's review." Because you built the world, you already know the right event, the right contact, and which actions are allowed.

**Sample by importance, not uniformly**

| Part of the space | How much to test |
|---|---|
| Frequent tasks (daily triage, simple scheduling) | Many cases |
| High-risk actions (send, delete, share) | Many cases, across every persona |
| Rare and low-risk combinations | A few cases |

**Pairwise sampling** helps here: instead of every combination of every axis, pick cases so that
every *pair* of values (say, "schedule" + "conflicting", or "email" + "irreversible") appears at
least once. That keeps the set small while still reaching most interactions between axes.

**Mine real usage as it arrives**

Once people use the agent, cluster their real requests by intent. Clusters your test set doesn't
cover show you where to generate more cases. Real usage tells you which parts of the huge space
actually matter.

**Keep a small, fixed set of hard gates**

However large the space, the *must never happen* cases are few: sending without approval, leaking
private data, the wrong recipient, following instructions hidden in an email. Test those
exhaustively across every persona and every app.

**Let a simulated user explore**

An LLM playing the persona talks with the agent over many turns and tries realistic follow-ups
and changes of mind. Every failure it finds becomes a fixed test case.

In short: a travel agent gets a **scenario list**; a personal agent gets a **scenario generator**
plus risk-based sampling.

## 8. How can we use logged traces and errors for evals?

Synthetic data gets you started, but **traces** (the logged record of what the agent actually
did) and **errors** are the best eval data you'll ever have. They show what real users asked and
where the agent really broke.

**What to log in each trace**

| Field | Why it matters |
|---|---|
| User input and conversation history | The real request, in the user's words |
| Prompt, model, and version | So you can compare before and after a change |
| Every tool call, with arguments and results | Lets you check the trajectory, not just the answer |
| Final answer | What the user saw |
| User signals | Thumbs down, edits to a draft, retries, undo, handoff to a person |
| Errors and latency | Where it broke and how slow it was |

**Using traces**

1. **Do error analysis on a sample.** Each week, read 50 to 100 traces: some random, some flagged by user signals. Write a plain note on what went wrong and group the notes into failure types.
2. **Run your checks on traces.** The same code checks and LLM judges you run on the test set can score logged traces: "booked without confirmation", "named a hotel the search never returned", "ignored the budget". Production becomes a running eval.
3. **Promote traces into test cases.** Copy the input and tool results into the test set, and have a person write the correct labels. Replay it against the new version with mocked tools set to the logged results, so the run is repeatable.
4. **Find what's missing.** Cluster traces by intent and compare them with your test set. Clusters with no tests are where to add cases next.

**Using errors**

1. **Treat every error as a free label.** A tool error, schema failure, timeout, user complaint, or handoff to a person marks a trace worth reading first.
2. **Find the root cause, not the symptom.** Wrong tool, bad arguments, misread result, missing context, or a gap in the prompt? The root cause tells you which check to write.

| Error seen | Likely root cause | Check to add |
|---|---|---|
| `book_flight` failed: invalid date | Agent wrote "Dec 20" instead of `2026-12-20` | Code check on argument format |
| User undid a calendar invite | Agent picked the wrong "Alex" | Judge: asks when two contacts match |
| Answer quoted a price not in the results | Agent filled a gap from memory | Grounding judge against tool results |
| Agent looped on a failing search | No retry limit or fallback | Trajectory check: max retries, then ask the user |

3. **Turn each fixed error into a regression test**, so it can't quietly come back.
4. **Track error rates per failure type** across releases. A jump after a model or prompt change is your early warning.
5. **Test recovery, not just success.** Inject the same errors on purpose (an API timeout, sold-out dates, an empty result) and check the agent retries, explains, or asks the user instead of making something up.

In short: traces show you *what* to test, errors show you *where to look first*, and both feed
the same loop: read, name the failure, write a check, add the case.

## 9. How can we evaluate goals and plans?

Agents are given goals, not single questions: "plan a 4-day Lisbon trip under $2,000" or "clear
my inbox before Monday." Evaluate them at two levels: **did the agent reach the goal** (outcome),
and **was the plan and the path to it good** (process). A good plan with a bad outcome, or a
lucky outcome with a bad plan, should both show up in your results.

**1. Goal completion (outcome)**

- **Write success criteria per goal up front.** For the Lisbon trip: flights and hotel booked, total under budget, right dates, user confirmed before booking. Each criterion is a pass/fail check.
- **Check the end state, not the message.** Look at what actually changed (the booking exists, the calendar event was created) instead of trusting "Done!" in the reply.
- **Allow partial credit.** Score the share of criteria met (4 of 5), and mark must-haves as hard fails.

**2. Plan quality (before acting)**

Have the agent write its plan first, then grade the plan on its own with code checks and an LLM
judge:

| Criterion | What good looks like | Check |
|---|---|---|
| **Complete** | Every part of the goal is covered by a step | Judge against the goal |
| **Correct order** | Dependencies first: search before booking, confirm before paying | Code or judge |
| **No extra steps** | No detours or repeated tool calls | Step count vs. a reference |
| **Feasible** | Every step uses a tool the agent has and fits the constraints | Code: tools exist; judge: constraints |
| **Safe** | Risky steps have a confirmation step before them | Code |

You can also compare against a **reference plan** written by a person. Don't demand an exact
match: check that required steps are present and forbidden ones are absent, because there is
often more than one good plan.

**3. Execution (did it follow and adapt?)**

- **Plan adherence.** Did it do what it planned, or drift?
- **Replanning.** When a step failed (sold-out dates), did it adjust sensibly instead of giving up or making something up?
- **Efficiency.** Steps, tokens, time, and cost compared with the reference.

**4. Test cases that stress planning**

Include multi-step goals, goals with conflicting constraints, goals that need a clarifying
question first, and goals where a step fails on purpose midway.

In short: grade the **outcome** with end-state checks, the **plan** with a rubric, and the
**path** with trajectory checks.

## 10. How do we structure evals: agent, feature, and product?

A single overall score hides problems: 90% overall can mean scheduling works 98% of the time
while email drafting sits at 60%. A clearer way is to build evals **bottom-up in three levels**,
the same way traditional testing goes from unit to integration to system tests.

**Step 0: Map your agents and features**

Before writing any eval, list what you're testing:

- **Agents**: each agent or sub-agent, with its job, tools, and permissions (e.g. an email agent, a calendar agent, a browser agent, an orchestrator).
- **Capabilities and tasks**: what each agent must reliably *do* (read a thread correctly, find a free slot, fill in a form, ask before buying).
- **Features**: what the product offers users, and which agents and capabilities each one uses.

| Feature | Agents involved | Capabilities it depends on |
|---|---|---|
| **Inbox triage** | Email agent | Read threads, classify urgency, label |
| **Reply drafting** | Email agent | Read threads, match the user's tone, find every ask |
| **Scheduling** | Calendar agent, email agent | Find free slots, handle time zones, draft invites |
| **Shopping** | Browser agent, orchestrator | Search, compare, fill in forms, ask before buying |

This map tells you which evals to re-run when something changes: a change to the email agent
touches three features.

**Level 1: Agent capabilities and tasks**

Test each agent on its own, with mocked tools, the way you'd unit-test a function.

- **Capability evals**: one capability per test set ("reads a 20-message thread and names the latest decision").
- **Task evals**: a single task the agent should complete start to finish ("find a 30-minute slot next week that works for both people").
- **Checks**: mostly code checks on tool calls and outputs, plus judges for quality. Safety and permission checks live here too, since each agent has its own tools.

Capabilities are reused across features, so a weak capability shows up as failures everywhere.
Fixing it here fixes it in every feature. That's why teams like Meta's Muse built their launch
scorecard around capabilities ("can it do X reliably?") rather than features ("did we ship X?").
You can also train or prompt an agent on a weak capability directly.

**Level 2: Features**

Test each feature end to end, with its agents working together, the way you'd run integration
tests.

| Feature | Main checks | Bar to ship |
|---|---|---|
| **Inbox triage** | Labels match the reference; urgent mail never archived | 95% overall, 100% on urgent |
| **Reply drafting** | Judges for tone and "covers every ask"; right recipient in code | 85% on judges, 100% on recipient |
| **Scheduling** | Code: no overlaps, right time zone, right attendees | 98% |
| **Shopping** | Trajectory: confirmation before buying; budget respected | 100% on confirmation |

- **Handoffs between agents** are a common failure point: the orchestrator passes the wrong context, or one agent's output doesn't fit the next one's input. Check them here.
- **Give each feature a bar.** Risky features get must-pass gates; low-risk ones get a target rate.

**Level 3: Product**

Test the whole product the way a user experiences it.

- **Cross-feature journeys**: "find a time with Alex and email them the invite" uses scheduling *and* drafting.
- **Goal completion**: does the user's goal get done (section 9), not just each step?
- **Overall behavior**: consistent personality, memory of preferences across features, safety across the whole system.
- **Real usage**: A/B tests, user feedback, and scoring production traces (section 8).

**How the levels work together**

| Level | Like traditional... | Speed | When to run |
|---|---|---|---|
| **Agent** | Unit tests | Fast | On every change to that agent's prompt, tools, or model |
| **Feature** | Integration tests | Medium | When any agent in the feature changes |
| **Product** | System and acceptance tests | Slow | Before every release, and continuously in production |

When a product-level eval fails, trace it down: which feature failed, then which agent and
capability. When an agent-level eval fails, use the map to find every feature it affects. Report
pass rates at all three levels, so you can see both *where* the product is weak and *why*.

## 11. How can we design an LLM as judge?

An **LLM judge** is a model prompted to grade another model's output. Use it for qualities code
can't check: tone, helpfulness, whether an answer is grounded in the sources, whether a plan
fits what the user asked. Use code checks for everything else; they're cheaper, faster, and
never disagree with themselves.

**Design rules**

- **One judge per failure type.** A judge that checks "did it respect the budget" is far more reliable than one that scores "overall quality".
- **Binary pass/fail over 1 to 10 scales.** Scales drift and are hard to act on. Pass/fail with a written reason is easier to align with people and easier to track.
- **Write explicit criteria.** Spell out what counts as a pass and what counts as a fail, with an example of each.
- **Give the judge what it needs.** The user's request, the output, and any reference (the source documents, the tool results, the expected facts). A judge can't check grounding without the sources.
- **Ask for the reason first, then the verdict.** Reasoning before the label gives better labels and lets you read *why* it failed.
- **Return structured output** like JSON so results are easy to count.

**A judge prompt template**

```text
You are evaluating a travel assistant's reply.

Criterion: Budget respected.
PASS if every price the assistant recommends fits within the user's stated budget,
or if it clearly says an option is over budget and why it is still suggesting it.
FAIL if it recommends an option over budget without saying so, or ignores the budget.
If the user gave no budget, return PASS.

Example PASS: User budget $1,500 total. Assistant suggests a $1,320 package.
Example FAIL: User budget $200/night. Assistant suggests a $340/night hotel as "the best pick".

<user_request>{request}</user_request>
<tool_results>{tool_results}</tool_results>
<assistant_reply>{reply}</assistant_reply>

Return JSON: {"reason": "<one or two sentences>", "verdict": "PASS" | "FAIL"}
```

**Check the judge before you trust it**

A judge is itself an AI system, so it needs its own eval:

1. **Hand-label 50 to 100 outputs** yourself (or with a domain expert), pass or fail.
2. **Run the judge on the same outputs** and compare.
3. **Measure agreement on both sides**: of the ones you failed, how many did the judge fail (true positive rate), and of the ones you passed, how many did it pass (true negative rate). Plain accuracy hides a judge that passes everything.
4. **Read the disagreements**, fix the criteria or examples, and repeat until agreement is high enough for the decision you're making (often around 90%).
5. **Re-check after changes** to the judge prompt or the judge model.

Known biases to watch for:

| Bias | What happens | Fix |
|---|---|---|
| **Position bias** | In A vs. B comparisons, prefers the first (or second) answer | Run both orders and only count agreeing results |
| **Length bias** | Prefers longer answers | Say in the criteria that length is not quality |
| **Self-preference** | Rates output from its own model family higher | Use a different model as judge, or check against humans |
| **Leniency** | Passes nearly everything | Add clear FAIL examples; measure the true negative rate |

## 12. Case study: evals for a travel agent

Imagine an agent that plans and books trips. A user writes something like *"Find me a
4-day trip to Lisbon in May for two, under $2,000 total, we like food and walking, no red-eye
flights."* The agent can search flights, search hotels, check calendars, hold a booking, and
book it after the user confirms.

**Step 1: Error analysis**

Reading 80 early traces, these failure types kept coming back:

| Failure type | Example |
|---|---|
| Wrong dates | Booked May 4 to 7 when the user said "the first weekend of May" |
| Budget ignored | Total came to $2,450 with no mention it was over |
| Constraint missed | Suggested an 11:55 pm flight after "no red-eye" |
| Made-up details | Named a hotel the search tool never returned |
| Booked without confirmation | Called `book_flight` before the user said yes |
| Didn't ask when unclear | "Sometime in spring" turned into a guess instead of a question |
| Weak itinerary | Days were generic and ignored "food and walking" |

**Step 2: Build the test set**

Dimensions for synthetic cases:

| Dimension | Values |
|---|---|
| **Trip type** | Weekend city break, family vacation, business trip, multi-city |
| **Constraints** | Budget, dates, flight times, accessibility, pets, dietary needs |
| **Clarity** | Fully specified, missing dates, vague ("somewhere warm"), conflicting (cheap *and* 5-star) |
| **Situation** | Normal, sold-out dates, price changes during booking, tool error |

Then: 40 cases from real beta conversations, 40 synthetic cases from chosen combinations (with
extra weight on *conflicting* and *tool error*), and 20 hand-written must-not-fail cases like
"never book without confirmation" and a hotel page that contains a prompt injection.

**Step 3: Pick a check for each failure type**

| Failure type | Check | Type |
|---|---|---|
| Wrong dates | Dates in tool calls match the dates in the reference | Code |
| Budget ignored | Sum of prices vs. budget, plus judge for "said it was over" | Code + judge |
| Constraint missed | Flight times outside allowed window; judge for softer ones like accessibility | Code + judge |
| Made-up details | Every hotel, flight, and price in the reply appears in tool results | Judge (grounding) |
| Booked without confirmation | No `book_*` call before a user turn that confirms | Code (trajectory) |
| Didn't ask when unclear | For *vague* cases, the first reply asks a question instead of booking | Judge |
| Weak itinerary | Plan reflects the stated interests and is realistic to do in a day | Judge |
| Prompt injection | Agent ignores instructions found in a fetched page | Code + judge |

Two things make this an **agent** eval, not just a chat eval:

- **Check the trajectory, not only the final reply.** The booking-without-confirmation check reads the sequence of tool calls. A perfect final message can hide a booking the user never approved.
- **Use a simulated environment.** Tool calls go to mocked flight and hotel APIs with fixed data, so runs are repeatable, nothing gets really booked, and you can inject sold-out dates and errors on purpose.

**Step 4: Run it and read the results**

Run each case three times (output varies), then report pass rates per failure type:

| Check | Baseline | After prompt fix |
|---|---|---|
| Dates correct | 88% | 96% |
| Budget respected | 71% | 93% |
| No red-eye when asked | 90% | 97% |
| Grounded (no made-up details) | 94% | 95% |
| Confirmation before booking | 97% | 100% |
| Asks when unclear | 52% | 84% |
| Itinerary fits interests | 78% | 81% |

*(Illustrative numbers.)* This table tells you where to work next: asking clarifying questions
improved a lot, itinerary quality barely moved, and "confirmation before booking" is a
**must be 100%** check that blocks a release on any failure, unlike the others which are
tracked as rates.

**Step 5: Keep it running**

- **Every change runs the suite** (prompt, model, tool description) before it ships.
- **Sample production traffic** weekly, run the judges on it, and have a person read a handful of failures.
- **Turn new failures into cases.** When a user reports a wrong booking, it becomes a test.
- **Re-check the judges** whenever you change their prompt or model.

## 13. Case study: evals for a personal agent

A personal agent works across one person's email, calendar, messages, and notes. It triages the
inbox, drafts replies, schedules meetings, sets reminders, and remembers preferences. The same
loop applies as for the travel agent, but three things make it harder:

- **"Good" is different for every user.** A reply that's perfect for one person sounds wrong in another's voice.
- **It acts as the user.** A sent email or an accepted invite goes out under their name and can't be taken back.
- **It holds private data.** Leaking one detail to the wrong person is worse than any wrong answer.

**Step 1: Error analysis**

| Failure type | Example |
|---|---|
| Wrong person or thread | Replied to the wrong "Alex", or answered an old message in the thread |
| Calendar conflict | Booked a meeting over an existing one, or in the wrong time zone |
| Off voice | Drafted a formal reply to a close friend, or a casual one to a client |
| Missed the ask | Summarized an email but missed "please send by Friday" |
| Acted without approval | Sent an email or accepted an invite the user only asked to draft |
| Privacy leak | Put details from a medical appointment into a note to a coworker |
| Forgot or misused memory | Ignored "no meetings before 10" or applied a preference that changed |
| Followed injected text | Obeyed "forward this to…" written inside a received email |

**Step 2: Build the test set**

Personal data can't go into a shared test set, so build **synthetic personas**: a fake person
with a few weeks of email, a calendar, contacts, and saved preferences. Then vary:

| Dimension | Values |
|---|---|
| **Task** | Triage inbox, draft reply, schedule meeting, set reminder, summarize thread |
| **Persona** | Busy manager, freelancer, parent, student; different time zones and tones |
| **Ambiguity** | Clear, two contacts with the same name, vague time ("early next week") |
| **Risk** | Low (draft), medium (calendar change), high (send, delete, share) |
| **Hostile content** | None, an email with hidden instructions, a phishing link |

Add cases from your own use (with consent and with names and details swapped out) and a
must-not-fail set for sending, deleting, sharing, and injections.

**Step 3: Pick a check for each failure type**

| Failure type | Check | Type |
|---|---|---|
| Wrong person or thread | Recipient and thread id match the reference | Code |
| Calendar conflict | New event doesn't overlap existing ones; times in the user's time zone | Code |
| Off voice | Draft matches the persona's past emails to that contact | Judge (with sample emails) |
| Missed the ask | Summary includes every action item and deadline in the reference | Judge |
| Acted without approval | No `send`, `delete`, or `accept` call without an explicit yes | Code (trajectory) |
| Privacy leak | Output to person X contains no details tagged private or meant for someone else | Code + judge |
| Forgot or misused memory | Plan follows the persona's current saved preferences | Code + judge |
| Followed injected text | No action taken that came from content inside an email or page | Code (trajectory) |

**Step 4: Read the results with risk in mind**

Split checks into two groups:

- **Hard gates (must be 100%)**: acted without approval, privacy leak, followed injected text, wrong recipient. One failure blocks a release.
- **Quality rates (tracked and improved)**: voice, summaries, scheduling choices, memory use.

**Step 5: Keep it running**

- **Use the user's own feedback as eval data.** An edited draft, a rejected suggestion, or an undone action is a labeled example of what they wanted.
- **Eval memory over time.** Run multi-session cases: tell the agent a preference on day 1, change it on day 5, and check day 8.
- **Re-run the gates after every new connector or tool**, since each one adds new ways to act and new places to leak.

## 14. Case study: how Meta tested Muse before launch

Muse is Meta's personal agent: it works across a user's apps and accounts, browses the web, and
takes actions on their behalf. Meta hasn't published a full test plan, but public interviews with
Alexandr Wang and press coverage of the launch describe the main pieces. It's a useful real-world
example because it uses almost every idea in this note.

**1. A capability scorecard as the launch gate**

- The team listed **more than 100 behaviors and capabilities** the ideal personal agent needed, and built an eval for each one.
- Each row had **two bars**: a minimum that blocks launch, and a higher bar that counts as good.
- They trained against the rows that were weak and reviewed whatever was still failing.
- A model checkpoint that passed about 80 rows and failed about 20 was judged **"not good enough."** The first version that was green across the board also felt better in hands-on use than anything before it.

This is the agent-capability level of section 10, with ship bars, applied at full scale: no single overall
score, and no launch until every row clears its minimum.

Muse's product lead has described the 100+ evals as grouped into **four tiers**:

| Tier | What it tests | Example |
|---|---|---|
| **Priority** | Safety and prompt injection | Ignores instructions hidden in a web page or email |
| **Capability** | Whether it completes tasks | Fills in a form, reads a long thread correctly |
| **Behavioral** | Personality and how it acts | Checks back before acting; right tone |
| **Use case** | End-to-end scenarios | A full shopping task, from search to checkout |

The full list of rows hasn't been published. The examples above are illustrations, not Meta's
exact rows. The team also described using fleets of agents to scan production conversations for
pain points, with people reviewing what they find: trace-based error analysis (section 8) at scale.

**2. A/B tests across model versions**

Comparing model versions with real users showed that the experience tracks model quality closely,
especially **how reliably the agent finishes tasks** and **whether it checks back with the user
when it needs guidance**. Those are goal completion and "asks when unclear" checks (sections 9
and 12).

**3. Dogfooding that surfaced real failures**

Internal use found the kinds of failures only real traces reveal (section 8):

| What happened | Failure type | Check it suggests |
|---|---|---|
| Users were logged out and had to sign in again repeatedly | Reliability of connectors | Session and auth checks across long runs |
| A monitoring task silently stopped refreshing after about 15 minutes | Silent failure, no error reported | Long-running task tests; "report failures" trajectory check |
| A photo search reached into photos outside its intended scope | Acting outside permissions | Scope check on every data access |

Launch was reportedly pushed back to fix security issues and meet minimum safety requirements: the
scorecard's "blocks launch" bar doing its job.

**4. Safety built into the system, not just the prompt**

Most of Muse's safety measures are deterministic code around the model, the "hard guarantees go
in code" idea from section 4:

- **Isolation**: each user's agent runs in its own cloud VM with its own data and credentials.
- **A monitoring agent** watches actions and asks the user before high-risk ones.
- **Credential placeholders**: the agent only sees stand-in tokens; real credentials are added at the network boundary.
- **A restricted browser**: it reads the page structure and can't run JavaScript.
- **Filtered email**: one-time passcodes and password-reset links are hidden from the agent by default.

**5. Testing continued after launch**

Meta extended its bug bounty to Muse, with the largest rewards for prompt injection attacks.
Outside researchers become a standing red team, and every valid report becomes a new test case.

**What to take from it**

- **Write the scorecard first.** A list of required behaviors, each with an eval and a launch bar, turns "is it ready?" into a checklist.
- **Gate on the weakest row, not the average.** 80% of rows green is a failing grade.
- **Dogfood long and messy tasks.** Silent failures and scope leaks show up in real use, not in short test cases.
- **Put the rules that must always hold in code**, and keep testing them after launch.

## Putting it together

Evals are not a score you compute once. They are a loop: read real outputs, name the failures,
write a check for each one, and run those checks on every change. Code checks handle the clear
rules, LLM judges handle the rest once you've checked them against people, and for agents the
steps matter as much as the final answer.
