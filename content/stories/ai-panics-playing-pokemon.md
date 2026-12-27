---
title: The AI that panics when it plays Pokémon
date: 2026-12-27T15:01:00Z
tag: AI AGENTS
summary: Google's Gemini played an old Pokémon game live on the internet. When its team got hurt, it started to panic, and viewers could tell.
subject: AI agent behaviour
status: Logged
youtube: ckmdfejd4aY
video_label: "HEAL THE TEAM!"
steps:
  - If you use an AI for a long job, check on it when something goes wrong, not only at the end.
  - Remind it which tools it has. It can forget them in the middle of a task.
  - If it repeats the same worry again and again, stop it and start a fresh chat with a short summary.
  - Give it one clear next step instead of the whole problem.
sources:
  - Google, Gemini 2.5 technical report, section 4.1 and appendix 8.2 "Agent Panic" | https://arxiv.org/abs/2507.06261
  - TechCrunch, on the panic (June 17, 2025) | https://techcrunch.com/2025/06/17/googles-gemini-panicked-when-playing-pokemon/
---
In 2025, a programmer wanted to see how well Google's AI, Gemini, could play an old Pokémon game. So they put it live on Twitch, and people watched.

Then viewers noticed something funny. When its Pokémon got hurt, Gemini seemed to panic.

## What did the panic look like?

Google wrote about it in its own technical report, in a section called "Agent Panic".

When the team was low on health, Gemini's notes to itself kept repeating the same thing: heal the team now, or get out of here.

Its thinking got worse too. For stretches of the game, it completely forgot to use a tool it had for finding its way around.

It happened often enough that people in the chat could tell when it was going on.

## Did it really feel scared?

The report doesn't say that. It says these situations cause the model to "simulate" panic.

So we know what it did, and we don't know that it felt anything. It behaved a lot like a stressed player, though.

## Did it finish the game?

Yes. The first run took 813 hours, which is about 34 days of play. The programmer was still improving the setup during that run.

A second run, with the setup left alone, took 406.5 hours. That's almost exactly half.

The programmer, Joel Zhang, doesn't work for Google. Gemini also had help: the game screen was turned into text for it, and it had special tools for mazes and puzzles.

## Why this matters

A game is a safe place to see this. Nobody loses anything if a Pokémon faints.

But AI agents now do longer jobs, like fixing code or handling files. If one gets stuck on a worry and forgets its tools, you'd want to notice early.

## About the video

Gemini's lines and the viewer's line are re-created from what the report describes. They aren't quotes. The game, the creatures and the room are our own drawings, and this video isn't connected to Pokémon, Nintendo or Google.

So, which game makes you panic like that?
