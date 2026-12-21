---
title: Why giving an AI agent admin access is a bad idea
term: Least privilege
date: 2026-12-23T15:00:00Z
summary: Least privilege limits what data and systems an AI agent can reach. Least agency limits what it can do without approval. Together, they stop one bad decision from becoming an outage.
youtube: xmKrVpaOHfI
steps:
  - Give every agent a narrow role.
  - Separate reading from writing and deleting.
  - Put a human approval step in front of high-impact actions.
---
Giving an AI agent admin access is like handing a junior intern the keys to production and saying, "Have fun!"

## Two ideas, one goal

**Least privilege** limits what data and systems an agent can **reach**. An agent that answers billing questions doesn't need access to your servers.

**Least agency** limits what an agent can **do** without asking. It might be able to read a record, but it has to get approval before changing or deleting it.

## Why it matters

AI models can be tricked, for example by [prompt injection](../prompt-injection/), or they can simply get things wrong. You can't guarantee they'll never make a bad call.

What you can control is how much damage a bad call can do. With tight guardrails, one mistake stays small. Without them, it can become a full outage.

## In practice

Give each agent a narrow job. Split read access from write and delete access. And for anything with real impact, like changing production systems or moving money, make a human click "yes" first. Just keep those approvals for things that matter, or people start clicking without reading. That's [approval fatigue](../approval-fatigue/).
