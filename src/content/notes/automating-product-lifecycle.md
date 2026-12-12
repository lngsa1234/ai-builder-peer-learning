---
title: "Automating the product development life cycle with agents"
description: "Six questions from my side project on letting agents carry a product from idea to release: keeping a feature map from drifting, visualizing architecture, the skills the agents need, verification and validation, multi-agent design, and evaluating the apps they build."
date: 2026-12-12
tags: [agents, multi-agent, product, verification, evals]
---

Getting an agent to write one feature is easy now. Getting agents to carry a product through the
whole life cycle (idea, requirements, design, build, test, release, and back again) is a
different problem. The hard part isn't the code. It's keeping every step **pointed at the same
picture of the product**, and knowing at each step whether the work is right.

These are my notes on six questions from that project.

## 1. How can we build a feature map without drift?

A **feature map** is the list of everything the product is supposed to do: features, the user
stories under them, and the acceptance criteria under those. **Drift** is when the map, the
code, and the tests slowly stop agreeing. An agent adds a behavior nobody asked for, a feature
gets renamed in the code but not the map, or a requirement changes and half the tests still check
the old one.

The fix is to treat the map as the **single source of truth**, kept as structured data in the
repo, not as prose in a chat.

```yaml
- id: F-012
  name: Export report as PDF
  status: in-progress       # planned | in-progress | done | dropped
  stories:
    - id: F-012.1
      as: analyst
      want: download the current report as a PDF
      acceptance:
        - PDF matches the on-screen report, including charts
        - Export finishes in under 5 seconds for 50 pages
  code: [src/export/pdf.ts]
  tests: [tests/export/pdf.test.ts]
  decisions: [ADR-007]
```

Rules that keep it from drifting:

- **Every change starts from an ID.** An agent can't open a PR without naming the feature or story it serves. No ID, no work.
- **Trace both ways.** Each feature points to its code and tests, and each test names the story it checks. A script can then flag features with no tests and code with no feature.
- **Only one agent edits the map.** Builders read it; a planner (or the human) changes it. That stops every agent from quietly redefining scope.
- **Run a drift check in CI.** Compare the map with the code and tests on every PR: missing links, orphan files, stories marked done with failing tests.
- **Record decisions.** When scope changes, write a short decision record (ADR) and link it, so the "why" survives after the chat is gone.
- **Review the diff of the map, not just the code.** A change to the map is a product decision, so it's where a human should look first.

| Drift signal | How to catch it |
|---|---|
| Code with no feature ID | Lint rule on PR titles or commit messages |
| Story marked done, tests failing | CI joins map status with test results |
| Feature with no tests | Coverage report grouped by feature ID |
| Behavior nobody asked for | Reviewer agent compares the diff to the story's acceptance criteria |
| Map and docs disagree | Generate the docs from the map instead of writing them twice |

## 2. How can we visualize architecture?

Agents read text, people read pictures, so the best architecture diagram is **text that renders
as a picture**: diagrams as code, kept in the repo next to what they describe.

The **C4 model** is a good frame because it gives you zoom levels instead of one giant
drawing:

| Level | Shows | Who it's for |
|---|---|---|
| **Context** | The system, its users, and the outside systems it talks to | Everyone |
| **Container** | Apps, services, databases, queues, and how they connect | Engineers and agents planning work |
| **Component** | The main parts inside one container | Whoever is building that container |
| **Code** | Classes and functions | Usually skip it; the code is the diagram |

Tools I'd use:

- **Mermaid** for flowcharts, sequence diagrams, and simple C4 views. It renders in GitHub and most Markdown sites, and models write it well.
- **Structurizr DSL** or **PlantUML C4** when you want one model that produces several views.
- **D2** when layout quality matters.

```mermaid
flowchart LR
  user[Analyst] --> web[Web app]
  web --> api[API]
  api --> db[(Postgres)]
  api --> queue[[Job queue]]
  queue --> worker[PDF worker]
```

How to keep it honest:

- **Generate what you can.** Dependency graphs, database schemas, and API maps can be pulled straight from the code, so they never go stale.
- **Hand-write only the intent.** The context and container views describe what the system *should* look like; keep those short and reviewed.
- **Check the picture against the code.** An architecture test (for example "the web app never talks to the database directly") turns a diagram into a rule CI can enforce.
- **Show the agents too.** A diagram of the multi-agent system itself, which agent owns which step and what it hands off, is just as useful as the product diagram.

## 3. What skills do we need?

Two kinds: the **skills the agents need** (as `SKILL.md` files, see my
[harness note](../agentic-harness-design/)) and the **skills the people need** to run them.

**Agent skills, one per stage**

| Stage | Skill | What it teaches the agent |
|---|---|---|
| Discover | Write a feature spec | Turn an idea into stories with testable acceptance criteria |
| Plan | Update the feature map | The map's format, ID rules, and when a change needs a human |
| Design | Write a decision record, draw C4 views | House templates and diagram conventions |
| Build | House coding style | Folder layout, patterns to use and avoid, how to run things |
| Test | Write tests from acceptance criteria | One test per criterion, naming, fixtures |
| Review | Review a PR against its story | Checklist: scope, tests, security, drift |
| Release | Cut a release | Changelog from the map, versioning, rollback steps |
| Learn | Triage feedback and errors | Turn bugs and user feedback into new stories |

**Human skills**

- **Product judgment.** Deciding what to build and what "good enough" means is still the job. The agents are only as good as the acceptance criteria.
- **Writing specs and briefs.** Clear, testable requirements are now the main input to the whole pipeline.
- **Systems thinking.** Seeing how features, data, and services fit, and spotting when the architecture is going wrong.
- **Harness engineering.** Tools, skills, memory, and guardrails for the agents themselves.
- **Evals.** Building test sets and judges so you can tell whether a change helped.
- **Reading diffs and traces.** Reviewing agent work quickly and spotting where it went off track.

## 4. How can we do verification and validation?

The classic split still holds, and it maps neatly onto agent work:

- **Verification:** *did we build it right?* Does the code meet the spec?
- **Validation:** *did we build the right thing?* Does it solve the user's real problem?

Agents are very good at verification, because it can be automated. Validation still needs users
and judgment, so that's where to spend human time.

| | Verification | Validation |
|---|---|---|
| Question | Does it meet the spec? | Does it meet the need? |
| Checked against | Acceptance criteria, architecture rules | Users, goals, metrics |
| Methods | Types, lint, unit and integration tests, static analysis, architecture tests, security scans, reviewer agent | Prototypes, user testing, A/B tests, analytics, feedback, dogfooding |
| Who can run it | Agents, in CI, on every PR | Agents help; humans decide |
| When | Every change | Before building (prototype) and after release (metrics) |

A verification pipeline for agent-written code, cheapest first:

1. **Static checks**: format, lint, types, secrets scan, dependency check.
2. **Tests from acceptance criteria**: written *before* or *separately from* the code, ideally by a different agent, so the builder can't write tests that just confirm its own bugs.
3. **Integration and end-to-end tests**: the main user flows in a real browser.
4. **Architecture and drift checks** from sections 1 and 2.
5. **Reviewer agent**: reads the diff against the story and flags scope creep, missing cases, and risky changes.
6. **Human review** for anything irreversible or high risk.

For validation, close the loop: ship behind a flag, watch the metric the feature was meant to
move, and feed what you learn back into the map as new or changed stories. More on static
checks in my [evals note](../ai-evals/).

## 5. How can we design the multi-agent system?

Map agents to the **stages of the life cycle**, with an orchestrator in the middle and shared
artifacts (the feature map, the repo, the decision records) as the way they stay in sync.

| Agent | Owns | Reads | Writes | Needs approval for |
|---|---|---|---|---|
| **Orchestrator** | The plan and task board | Map, status of all agents | Tasks, handoff briefs | Changing scope |
| **Product / planner** | The feature map | Ideas, feedback, metrics | Stories, acceptance criteria | Adding or dropping features |
| **Architect** | Architecture and decisions | Map, codebase | C4 views, ADRs, architecture rules | Big design changes |
| **Builder** (one or more) | Code for one story | Story, ADRs, codebase | Code, PR | Nothing; it only opens PRs |
| **Tester** | Tests | Story's acceptance criteria | Tests, test reports | Nothing |
| **Reviewer** | Quality gate | PR, story, rules | Review comments, pass or fail | Nothing |
| **Release** | Shipping | Map, passing PRs | Changelog, release | Deploying to production |

Design rules I'd follow:

- **Communicate through artifacts, not chat.** Agents read and write the map, the repo, and the task board. Conversations disappear; files are the shared memory.
- **One owner per artifact.** Only the planner edits the map, only builders edit code. Clear ownership is the main defense against drift.
- **Separate building from checking.** The tester and reviewer are different agents (or at least fresh contexts) from the builder, so mistakes aren't graded by the agent that made them.
- **Write handoffs like briefs.** Goal, story ID, constraints, definition of done, and what to return.
- **Small units of work.** One story per builder per PR. Easier to review, easier to roll back, easier to run in parallel.
- **Humans at the gates.** Scope changes and production deploys pause for a person; everything else flows.
- **Don't start with seven agents.** Start with one agent plus a reviewer, then split out roles when a context gets too crowded or work can truly run in parallel.

More on orchestration patterns and handoffs in my
[harness note](../agentic-harness-design/).

## 6. How can we evaluate the apps?

There are two things to evaluate, and it's easy to mix them up:

1. **The apps the agents build.** Is the product good?
2. **The agent system that builds them.** Is the pipeline good?

**Evaluating the apps**

| Layer | What to check | How |
|---|---|---|
| Functional | Every acceptance criterion passes | Tests traced to the map; % of stories verified |
| Quality | Performance, accessibility, security | Lighthouse, a11y scans, security scans, load tests |
| UX | Can a real user finish the main tasks? | Scripted browser runs, then user tests |
| Outcome | Does it move the metric it was built for? | Analytics, A/B tests, feedback |
| AI features | If the app has an LLM inside, is the output good? | Test sets and LLM judges, see my [evals note](../ai-evals/) |

**Evaluating the pipeline**

- **Task success rate:** share of stories that go from spec to merged PR without human fixes.
- **First-pass rate:** share of PRs that pass review and CI on the first try.
- **Human intervention:** how often, and at which stage, a person had to step in.
- **Drift rate:** issues the drift check finds per week.
- **Escaped defects:** bugs found after release that verification should have caught.
- **Cost and time:** tokens, dollars, and wall-clock time per story.

Build a **benchmark of past stories**: a set of real features with their specs and hidden
tests. Run the whole pipeline on it whenever you change a prompt, a skill, a model, or the
agent layout, and compare against the last run. That turns "the agents feel better this week"
into a number.

## Putting it together

All six answers lean on the same idea: put the product's intent in **structured, versioned
artifacts** (the feature map, the diagrams, the decision records, the tests), make every agent
read from and write to those, and check them automatically on every change. The agents can then
move fast without the product drifting away from what it was meant to be.
