---
title: "Mini Muse: Learn & Build"
description: "Learn how a personal agent works by building on a real one. Run Mini Muse, give it a job search goal, evaluate how well it does, and make it better."
url: "https://ai-builder-peer-learning.vercel.app/courses/mini-muse/"
started: 2026-12-11
order: 4
status: planned
repo:
  title: "Mini Muse on GitHub"
  description: "A small, self-hostable personal agent with chat, goals, memory, a document library, and connectors."
  url: "https://github.com/lngsa1234/mini-muse-mvp"

weeks:
  - title: "Week 1: Set up and explore the project"
    goal: "Get Mini Muse running on your computer, find your way around the code, and give it a job search goal."
    prompt:
      title: "Starter prompt"
      intro: "Paste this into a coding agent, such as Claude Code or Cursor, in an empty folder."
      text: |
        Help me set up and understand Mini Muse, a small personal agent:
        https://github.com/lngsa1234/mini-muse-mvp

        Work through these steps one at a time. After each step, tell me what
        you did and wait for me to say "next".

        1. Set up the project
           - Check that I have Node.js 18 or newer, then clone the repo and run npm install.
           - Copy .env.example to .env. Tell me where to get OPENAI_API_KEY,
             DATABASE_URL (a free Neon database), and TAVILY_API_KEY (needed for job search).
           - I will paste the keys into .env myself. Never print them or commit them.
           - Run npm run db:init, npm test, and npm run dev.
             Help me fix anything that fails, then open http://localhost:3000.

        2. Explain the code structure
           - Read README.md, CONTRIBUTING.md, and docs/architecture/README.md first.
           - Explain what public/, server/agent/, server/agent/tools/, db/, and evals/ do.
           - Trace one chat message from the browser, through the agent loop and a
             tool call, and back. Name the file at each step.
           - Ask me three questions to check that I understood.

        3. Set up a job search goal
           - Show me how to add my resume to the Library.
           - Help me write one goal with a clear target and deadline, such as
             "Land 3 interviews in 30 days", and enter it on the Goals page.
           - Show me which files turned that goal into a plan.

        Don't change any code this week. We are only setting up and learning.
    learn:
      - "Set up the project: install it, add your keys, create the database, and run the tests."
      - "Understand the code structure: the web pages, the agent loop, the tools, the database, and the evals."
      - "Follow one message from the browser to the model, through a tool call, and back."
      - "Set up a job search goal, and see how the agent turns it into a plan of 3 to 6 steps."
    tasks:
      - "Run the starter prompt until Mini Muse opens in your browser."
      - "Turn on How Muse works, send a message, and watch which tools run."
      - "Add your resume to the Library and create your job search goal."
      - "Draw the path of one message through the code, in your own words."

  - title: "Week 2: Make the job search goal work"
    goal: "Take the goal from a plan to real results: jobs that fit you, saved and ready to apply to."
    learn:
      - "How the agent plans from facts: your resume, the tools it has, and where you want to go next."
      - "How it finds jobs: search by theme, score each posting against your resume, and rank the best fits."
      - "How it tailors a resume for a job without making things up."
      - "Why it needs proof before marking a step done, and your approval before sensitive actions."
    tasks:
      - "Ask Mini Muse to move your goal forward, and review the jobs it finds."
      - "Read the goal and job tools in server/agent/tools, and match them to what you saw."
      - "Pick one job and have it tailor your resume. Check every line against the original."
      - "Write down each thing that went wrong or surprised you. You'll use the list in week 3."

  - title: "Week 3: Evaluate the goal"
    goal: "Find out how well the agent really does on your job search goal, with evidence instead of a feeling."
    learn:
      - "Decide what good looks like: relevant jobs, honest progress, and a plan you would follow."
      - "Read traces to see each step the agent took and where it went off track."
      - "Use fixed test cases for behavior that must not break, and an LLM judge for quality."
      - "Check the judge against your own verdicts before you trust it."
    tasks:
      - "Open the traces from week 2 and mark each turn pass or fail, with a reason."
      - "Group the failures, and pick the one that hurts your job search most."
      - "Turn that failure into a new eval case in the evals folder."
      - "Run the evals and save the result as your baseline. Live runs use paid API calls."

  - title: "Week 4: Improve the agent"
    goal: "Fix the biggest problem you found, and prove that the agent got better."
    learn:
      - "Choose the right fix: a clearer prompt, a better tool, or a rule in code."
      - "Change one thing at a time, so you know what made the difference."
      - "Rerun the same evals to compare with your baseline and catch anything you broke."
    tasks:
      - "Fix the failure you chose in week 3 on a new branch."
      - "Run the tests and evals again, and compare them with your baseline."
      - "Open a pull request that shows the problem, the change, and the before and after results."
      - "Demo your improved agent to the group, and write up what you learned as a note."
---
