---
title: The free Chrome VPN that hijacked people's logins
date: 2026-12-30T23:00:00Z
tag: ROLYPOLY
subject: Browser extensions
summary: Thousands of people installed a free VPN extension called RolyPoly for privacy. Researchers found it was routing their browsing through attacker servers and stealing the session cookies that keep you logged in.
youtube: CbwuAWN6PBY
video_label: "FREE VPN."
steps:
  - Before installing any browser extension, check what site permissions it asks for.
  - Be wary of free VPN extensions that want access to all your websites.
  - Remove extensions you don't use.
  - If you installed something suspicious, remove it and log out of your accounts everywhere, so stolen sessions stop working.
sources:
  - Akamai research on the RolyPoly extension (November 2025)
---
Thousands of Chrome users installed a free VPN extension called **RolyPoly**, thinking it would protect their privacy. Then **Akamai** researchers found it was doing the opposite.

## What it actually did

Instead of protecting traffic, RolyPoly was routing people's browsing through servers controlled by attackers.

It used broad permissions, including proxy and web request access, to work behind the scenes. It injected scripts into pages, redirected tabs, and captured **cookies and session tokens** as people browsed.

## Why session tokens matter

When you log into email, a cloud dashboard or a web app, the site gives your browser a **session token**. It's how the site remembers you're already logged in, so you don't have to type your password on every page.

RolyPoly packaged those tokens and sent them out through its rogue tunnel. With a valid session token, an attacker doesn't need your password or your two-step code. Those checks already happened. They can simply walk in as you.

## What to do

Check permissions before installing any extension, especially free VPNs. An extension that asks to read and change data on every website has a lot of power over you.

If you've installed something you're unsure about, remove it and use "log out of all sessions" on important accounts. That makes stolen tokens useless.

One over-permissioned plugin can get around your strongest password. So, do you know what your browser extensions can see?
