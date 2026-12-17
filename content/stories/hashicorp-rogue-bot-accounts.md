---
title: Two bot accounts inside HashiCorp went rogue
date: 2026-12-08T22:15:07Z
tag: HASHICORP
subject: Supply chain
summary: Two automation accounts at HashiCorp pushed malicious branches across 12 repositories, including Terraform providers. Nothing reached the main branches, but the stolen signing credentials are why it matters.
youtube: efUSUk_bM64
video_label: "ROGUE BOTS."
steps:
  - Pin exact Terraform provider versions and commit your .terraform.lock.hcl file.
  - Pause automatic upgrades until HashiCorp confirms its signing keys were rotated.
  - Rotate any CI/CD secrets your build runners can reach.
---
On **December 5**, two bot accounts inside **HashiCorp** went rogue. The keys they went after control the tools many companies use to build their cloud.

## What happened

The attackers pushed malicious branches across **12 repositories**, including **Vault**, **Packer**, and the **AWS, Google and Azure Terraform providers**.

The code was disguised as routine checks and Go tests, the kind of thing that runs automatically all day in a busy project. But the payloads were collecting secrets from the build machines: **CI/CD secrets, cloud tokens and release-signing credentials**.

## Why it isn't over yet

The good news is that **nothing reached the main branches**. Users weren't handed a poisoned release.

The worry is the signing credentials. Software updates are trusted because they're signed with the maker's keys. If an attacker holds those keys, a poisoned update could ship with a signature that looks completely legitimate.

That's why the safe move is to wait until HashiCorp confirms the keys have been rotated before accepting new versions automatically.

## What you can do

If your team uses Terraform:

- **Pin exact provider versions**, and commit your lock file so everyone gets the same thing.
- **Freeze automatic upgrades** until key rotation is confirmed.
- **Rotate secrets** your own build runners can reach, in case they were exposed by the same pattern.

When the release pipeline itself is the target, the most ordinary command, the next `terraform init`, is where the trap would spring.

So, do you auto-upgrade your Terraform providers, or pin exact versions?
