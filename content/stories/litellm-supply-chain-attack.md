---
title: The LiteLLM attack didn't need you to run the bad code
date: 2026-12-07T23:31:37Z
tag: LITELLM
subject: Supply chain
summary: Attackers slipped a tiny file into a popular open-source AI package. Because of how Python starts up, it ran even if you never used the package, and it sent cloud and AI keys to the attacker.
youtube: O7KqmTStrpA
video_label: ".PTH"
steps:
  - Pin your package versions and use lockfiles with hashes.
  - Don't keep cloud or AI API keys in plain environment variables on shared machines.
  - Know which packages are installed on machines that hold important keys, not just which ones your code imports.
---
This attack had an unusual twist: victims didn't even have to **use** the malicious code to be hit.

## What happened

Attackers hijacked the release pipeline of **LiteLLM**, an open-source AI router that's downloaded millions of times a week. Into the package, they slipped one tiny file ending in **.pth**.

## Why a .pth file is so dangerous

Here's the part most people don't know. When Python starts, it looks through its installed packages for .pth files and **runs them automatically**, before your own code even begins.

So it didn't matter whether your program ever called LiteLLM. If the package was installed on the machine, the file ran. Every script, container and AI agent on that machine started up and quietly sent its keys for **OpenAI, Anthropic, AWS and Kubernetes** to the attacker's server.

That's what makes supply chain attacks hard to spot. Nothing in your own code looks wrong. The problem is in the layer underneath it.

## What you can do

The defences are unglamorous, and they work:

- **Pin versions and check hashes**, so an unexpected new release doesn't slip in automatically.
- **Keep keys out of plain environment variables** on shared machines, where any program that starts up can read them.
- **Know what's installed**, not just what you import. A package you forgot about can still run.

In AI security, it's easy to focus on prompts and model behaviour. This attack is a reminder that the biggest blind spot might be the dependencies booting underneath it.

So, do you pin and hash-check your Python dependencies, or just install and hope?
