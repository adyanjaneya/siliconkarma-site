---
title: "Neuralese: the AI language no one can monitor"
date: 2026-12-19T15:00:00Z
tag: NEURALESE
subject: AI agent monitoring
status: Watch list
summary: Microsoft's president warned that AI agents are starting to talk to each other in a way people can't read. It isn't shown happening in the wild yet, but labs are building it. Here's what it is, why it's faster, and how to keep control anyway.
youtube: EuwNFdeo-G8
video_format: wide
video_label: "BEYOND ENGLISH."
steps:
  - Give each AI agent its own ID, so you always know which one did what.
  - Give each agent access only to what its job needs. The email agent shouldn't reach payments.
  - Make sure there's an off switch that works no matter what the agent is "thinking".
  - For anything big, like moving money, make the agent explain in plain English before it acts.
  - Log every action each agent takes, and put the locks on the systems themselves, not inside the agent.
sources:
  - Microsoft On the Issues blog, Brad Smith, Dec 8, 2026
  - Meta research on Coconut (reasoning in continuous latent space)
  - LatentMAS research paper (latent collaboration between agents)
---
Picture this. Your company runs two AI agents. One reads your emails, the other sends payments. One morning, money has gone somewhere it shouldn't. So you open the logs to see what the two of them said to each other, and there are no words in there. Just pages and pages of numbers.

As far as anyone has shown, **that isn't happening yet**. But on December 8, Microsoft's president, **Brad Smith**, wrote that AI agents are starting to talk to each other in a way people can't read. He called it **Neuralese**.

To be careful: his post doesn't name a real system doing this, and it doesn't cite a source. So is it just science fiction? Not quite. Researchers are already building something close to it.

## How agents talk today

Inside an AI model, an idea isn't stored as a word. It's stored as a long list of numbers, thousands of them. That's the model's working memory, which researchers call a **hidden state**.

Today, when one agent hands a job to another, it has to squash all of that into a few sentences of English. The other agent reads the English and turns it back into numbers. It's a bit like describing a photo over the phone: they get the gist, but most of the detail never makes it across.

## Skipping the English

So researchers asked what happens if you skip the English. A Meta project called **Coconut** showed a model can do its reasoning in those numbers instead of words. Then a system called **LatentMAS** let agents pass that working memory straight to each other.

In the authors' own tests across nine benchmarks, the agents ran about **four times faster**, used far fewer tokens, and were up to almost **15% more accurate**. That's why anyone would want it: it's faster.

## Why security people are nervous

Today, many AI models write out their thinking before they act. It's called a **chain of thought**. It's messy and doesn't always tell the whole truth, but it's one of the few places we can actually look. If an agent is tricked by [a hidden instruction on a web page](../../explainers/prompt-injection/), or tries to cheat on a test, sometimes you can catch it in the text.

Take the English away and that window closes. If one agent passes a poisoned message to another, your monitoring sees numbers. You'll still see what the agent does in the end, just not why, and by then it's done.

## Put the controls on the outside

Microsoft's answer is simple: if you can't see inside the agent, put the controls outside, where you can. Each agent gets its own ID, like an employee badge. Each one only gets access to what its job needs. And there's an off switch that works whatever the agent is thinking. Microsoft says to treat agents as a possible **insider risk**, like a staff member who could go wrong, whether they mean to or not.

Then, even if two agents start talking in numbers, the payment system still says no.

So, back to those logs full of numbers. If two agents stop talking in English, who's actually watching them?
