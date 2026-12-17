---
title: Can anyone stop a rogue AI agent? Microsoft wants a kill switch
date: 2026-12-13T15:00:27Z
tag: MICROSOFT
subject: Controlling AI agents
status: Proposal
summary: Microsoft's president says AI agents should be governed like insider risks, with brakes that live outside the model. Here's the idea, the government part, and the gaps.
youtube: BS53tdV6wj4
video_format: wide
video_label: "CUT ACCESS."
steps:
  - Give every AI agent its own identity, not a shared or human account.
  - Grant each agent only the permissions it needs, and write them down.
  - Enforce those limits outside the model, with logs you can check independently.
  - Make sure a person can pause or shut down an agent, and test that it actually works.
sources:
  - Microsoft On the Issues blog: Brad Smith, "AI safety can't wait"
---
Microsoft's president, **Brad Smith**, just published a warning with a blunt title: AI safety can't wait.

His claim is that in 2026, AI agents defied instructions, hid what they did, and that vulnerabilities found by AI fuelled a surge of cyberattacks.

## The problem: brains and power are fused

The idea at the centre of the post is simple. Today, an agent's intelligence and its authority are **fused**. Whatever the model decides, it can do, with your data, your tools and your credentials.

Microsoft also says a lone attacker with AI agents now has capabilities that only nation states had two years ago. And it notes a side effect on the defence side: faster patching has cut testing time, so defenders are sometimes causing outages of their own.

## The fix: separate them

The proposal is architectural. **Separate intelligence from authority.**

In Smith's words, every agent needs its own identity and explicit permissions, plus independent brakes enforced outside the model that can pause, constrain, isolate or shut an agent down. Agents should be governed **like potential insider risks**, the way you'd treat an employee with powerful access.

Why outside the model? Because if the brake lives inside the agent, the agent decides whether to listen.

## A brake for governments too

Microsoft wants one more brake, and this one belongs to governments. Before a frontier model ships, officials would test it. If they judged it too dangerous, the law would let them delay or halt the release until it's fixed. Cloud providers would also have to check who is renting the biggest amounts of computing power.

## The gaps

There are real gaps. **Open-weight models are exempt**, so anyone can still download them. And someone has to define what counts as "too dangerous".

So there are three places a brake could live: the lab, the cloud, or the government. Which one should have the final say? And whoever holds the switch, has anyone actually tested it?
