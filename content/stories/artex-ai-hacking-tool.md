---
title: "ARTEX: the AI hacking tool nobody can take back"
date: 2026-12-14T23:00:12Z
tag: ARTEX
subject: AI hacking tools
status: Monitoring
summary: A free AI tool built for security testing ended up in criminal hands within weeks. The developer shut it down, but more than twelve thousand copies were already out. Here's how it works and what defenders can do.
youtube: C2kE46TaHSc
video_format: wide
video_label: "NO RECALL."
steps:
  - Get admin pages off the open internet.
  - Turn on two-step login everywhere you can.
  - Change old passwords and keys nobody has touched in years.
  - If you suddenly see a flood of activity, don't shrug it off. It might not be a person.
  - Only install security tools from the official source, and be careful with copies that appear after a shutdown.
sources:
  - Google threat intelligence research on ARTEX
  - CrowdStrike research on a China-linked group using ARTEX
  - Microsoft research on North Korean use of ARTEX
---
Picture this. It's the middle of the night, and something is trying to get into your company's server. It tries one thing, fails, reads the error, and tries something else. And there's nobody typing. The person who started it might be fast asleep.

That's a tool called **ARTEX**. It showed up on GitHub in July 2026, completely free, and it was meant for security testing. By late August, according to Google, criminals and China-linked hacking groups were already using it.

## What does it actually do?

Normally, if you want to know whether your systems can be broken into, you pay someone to try. ARTEX does that job with AI. You tell it what to go after and what you want, and it figures out the rest.

It isn't one AI working alone. Think of it as a small crew. One agent is in charge. Another splits the job into small tasks. Then worker agents carry them out, using the same tools a human tester would. Whatever one of them finds goes onto a shared map, so the others can pick it up from there. You even get to choose which AI model it runs on.

In the wrong hands, that crew moves fast. Google watched one group go from a single stolen account to deep inside a network in about **four hours**. One time, it took fifteen minutes.

## It got big, quickly

CrowdStrike says one China-linked group went after **more than two hundred organisations** in at least fourteen countries, in just eleven days. It's worth being careful here: "went after" doesn't mean they were all hacked. Microsoft also saw North Korean hackers using the tool.

On October 8, the developer shut it down, saying people were abusing it and there would be no more releases.

That should have been the end of it. But by then, people had already made **more than twelve thousand copies**. The developer could delete their own, but not everyone else's.

## The fake copy

Less than nine hours after the shutdown, researchers say someone put up a copy that looked like the real thing. It had a secret door built into the login page, so anyone who installed it could have their machine taken over. It was downloaded thousands of times before it was pulled.

So the tool didn't just escape. It also became bait for the people looking for it.

## What defenders can do

Don't wait for ARTEX to disappear, because it won't. The good news is that the defences are the same basics that stop human attackers: keep admin pages off the internet, use two-step login, retire old passwords and keys, and take sudden floods of activity seriously.

So here's the question the video ends on. If you can't take a tool like this back, should people be allowed to put it out there in the first place?
