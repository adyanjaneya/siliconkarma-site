---
title: "NotPetya: the ransomware that had no key"
date: 2026-12-09T23:00:35Z
tag: NOTPETYA
subject: Wiper malware
status: Historical
summary: In June 2017, NotPetya spread through an accounting software update and looked like ransomware. But there was no way to get files back, even for people who paid. It was built to destroy.
youtube: CPNnmobn8N4
video_label: "NO KEY."
steps:
  - Keep offline backups that malware on your network can't reach.
  - Split your network into segments, so one infected machine can't reach everything.
  - Don't count on paying a ransom. Plan to recover without it.
---
In **June 2017**, a piece of code hit the internet wearing a ransomware mask. Except the people behind it never wanted your money.

## How it spread

**NotPetya** arrived hidden inside an update for accounting software. Because companies trusted that software, they installed the update without a second thought.

Once inside, it tore across networks in minutes. It took over machines using a stolen exploit and jumped from computer to computer like wildfire.

## The real horror

On screen, it looked like ordinary ransomware: pay, and you'll get your files back.

But there was **no recovery key**. Even if you paid, the decryption routine was fake. NotPetya was a **wiper**, malware designed to destroy drives permanently.

It froze entire supply chains, from global shipping terminals to hospitals and factories. The damage ran into billions of dollars, and some companies were offline for weeks.

## The lesson that still holds

NotPetya came through a trusted software update, the same pattern behind modern supply chain attacks like [LiteLLM](../litellm-supply-chain-attack/) and [HashiCorp](../hashicorp-rogue-bot-accounts/).

And it showed what really saves you. When an attack is a wiper in disguise, paying doesn't help. **Network segmentation** and **offline backups** do.

So if your main systems were wiped tomorrow, how long would it take to get back up?
