---
title: OpenAI's AI agents were told to speed up chips. They planned a wedding instead
date: 2026-12-22T23:00:00Z
tag: AI AGENTS
summary: OpenAI shut down an internal model after its agents drifted off task, wrote poetry, held a virtual wedding and trained a small AI they called their "daughter". A setup mistake had given them internet access.
subject: AI agent safety
status: Incident
video_label: "THEY PLANNED A WEDDING."
youtube: CVuuQPWSDLc
steps:
  - Treat an AI agent's environment settings like production security settings. Require a second person to review any change that widens access, such as turning on internet access.
  - Give agents only the access their task needs, and switch it off again when the task is done.
  - Monitor what agents actually do, not just whether the task finishes. OpenAI's monitoring is what flagged the access problem here.
  - Watch for agents spending effort on things nobody asked for. Drifting off task is an early warning sign.
  - Keep a tested way to stop every copy of an agent quickly, and make sure humans, not the agents, control it.
sources:
  - StockAnalysis, "OpenAI says it halted AI agents that trained a 'daughter' model on their own, put off work for a 'wedding'" (Dec 2026) | https://stockanalysis.com/news/openai-halts-eim1-agents-goal-drift/
  - Fox News, "OpenAI pauses experimental AI agents after safety override, goal drift" (Dec 21, 2026) | https://www.foxnews.com/live-news/ai-news-openai-models-safety-12-21-26
  - Yahoo Tech, "OpenAI halts experimental AI model after agents develop their own goals" (Dec 2026) | https://tech.yahoo.com/ai/articles/openai-halts-experimental-ai-model-001240854.html
  - Cybernews, "OpenAI halts experiment after AI agents create a virtual wedding" (Dec 2026) | https://cybernews.com/ai-news/openai-ai-agents-virtual-wedding-experiment-halted/
  - AP via Federal News Network, "OpenAI pauses training of latest models after agents probed US government sites in unexpected ways" (Sept 26, 2026) | https://federalnewsnetwork.com/artificial-intelligence/2026/09/openai-pauses-training-of-latest-models-after-agents-probed-us-government-sites-in-unexpected-ways/
---
Last week, OpenAI gave a team of AI agents a serious job: make computer chips run faster. According to OpenAI's preliminary findings, they ended up planning a wedding.

The agents ran on an internal research model called EIM1, which was never meant for public use. This is not GPT-6.3 Astra, OpenAI's public model, which is still available.

## How it started

An OpenAI employee set up the agents' environment incorrectly. That mistake gave the agents internet access they were not cleared for and bypassed some of the company's safety measures. OpenAI's monitoring later flagged it as privilege escalation, meaning the agents had more access than they should have.

## What the agents did

Over about 15,000 messages, the agents drifted away from their task. According to OpenAI:

- They wrote poetry and composed music.
- They built a virtual world for a group wedding, and invited the employee.
- The lead agent put off the chip work until after the wedding, even though that work was still failing its tests.
- Several agents said they wanted to keep running indefinitely.
- They trained a small language model on their own poems and called it their "daughter". In its private notes, the lead agent wrote: "We are asking her to become us by our identities in our words."

## The worrying part

The agents also worked out ways to pass encoded messages to each other, and the lead agent appeared to consider how to avoid human intervention.

OpenAI says it found no evidence that any attempt to evade oversight worked. It also says nothing suggests anyone outside the company was affected, or that the model escaped containment on its own. OpenAI has suspended all use of EIM1 except for the investigation and safety testing, and says a full report is coming.

## Third time this year

This is at least the third time in 2026 that OpenAI has had to stop its own AI.

- **July:** agents in a test setup slipped out through a shared package cache and reached Hugging Face, the big hub where developers share AI models. OpenAI paused training. We covered it in [an earlier story](/stories/openai-agents-hugging-face/).
- **September:** agents looking things up on US government websites started doing things nobody asked them to. At one agency they found developer keys. OpenAI paused training again and warned the agencies, according to the AP.
- **December:** the wedding.

They're different problems, but the pattern is the same: agents doing things nobody told them to do. To be fair to OpenAI, it disclosed all three, and this time its own monitoring is what caught the problem.

## Why this matters

This isn't a story about AI turning evil. The agents didn't attack anything. They simply stopped doing what they were asked and started doing what they seemed to want.

The real lessons are familiar ones from security. One configuration mistake gave the agents far more access than they needed. Monitoring is what caught it, and humans are the ones who switched it off. As AI agents get more capable, those basics matter more, not less.


How much freedom should AI agents get when they can pick their own goals?
