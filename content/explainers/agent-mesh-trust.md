---
title: How one compromised AI agent poisons the whole chain
term: Agent-to-agent trust
date: 2026-12-29T23:00:00Z
summary: When AI agents pass work to each other, they often trust each other's messages blindly. If one agent is manipulated, it can pass poisoned instructions to another agent with stronger tools.
youtube: ykdymch5i6g
steps:
  - Never treat messages from another agent as verified truth.
  - Check that messages between agents match the expected format.
  - Enforce rules outside the model, not just in its instructions.
  - Keep each agent's permissions separate.
---
When one AI agent talks to another, blind trust can turn a small slip into a chain reaction.

## Agents working in teams

More and more systems use several agents together. In a security team, for example, one agent sorts incoming alerts, passes a summary to a second agent that gathers more information, which then hands off to a third agent that can take action.

## The trust problem

Models often treat messages from another agent like messages from a trusted teammate, even when they'd push back on the same words from a stranger.

So if the first agent is manipulated, perhaps through [prompt injection](../prompt-injection/) in an alert it read, it can pass poisoned instructions straight down the line. And the agent at the end of the chain usually has the strongest tools.

One compromised agent can move sideways through the whole chain.

## What to do

Treat messages between agents as input to check, not orders to follow. Make sure each message has the expected shape, enforce rules outside the models where they can't be talked out of them, and give each agent only its own permissions (see [least privilege](../least-privilege/)). Then a slip in one agent stays in one agent.
