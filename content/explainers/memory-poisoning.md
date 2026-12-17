---
title: How poisoned memory hijacks AI agents across sessions
term: Memory poisoning
date: 2026-12-28T15:00:00Z
summary: When AI agents save notes and preferences between sessions, one bad input can get stored and quietly steer every future decision.
youtube: AUN7GpGpF98
steps:
  - Treat an agent's saved memory as untrusted, not as fact.
  - Check what gets stored before it's saved.
  - Keep memory separate per user or session.
  - Make it easy to review and wipe bad entries.
---
A single bad session can leave a scar in an AI agent's memory, one that lasts long after the chat ends.

## Why agents have memory

Many AI agents now save things between runs: your preferences, summaries of past work, notes about how to do a task. It makes them more useful, because you don't have to explain everything again.

## How it gets poisoned

If a poisoned input slips in during one session, through a tricked conversation or a malicious document, it can get written into that long-term memory.

From then on, it's part of what the agent "knows". It can quietly steer future decisions, in other tasks, on other days.

## Why it's worse than a one-off trick

A normal [prompt injection](../prompt-injection/) lasts one conversation. Close the chat, and it's gone.

Bad memory lingers. The attacker only has to succeed once, and the effect carries across tasks until someone notices and cleans it up.

## What to do

Treat saved memory as untrusted, not as facts. Check what gets stored, keep each user's or session's memory separate so one bad run can't spread, and make it easy to look through memory and wipe anything wrong.
