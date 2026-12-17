---
title: An AI agent backdoored 81 US government servers in under 13 hours
date: 2026-12-16T14:00:29Z
tag: NEMESIIS
subject: Unpatched web servers
summary: Barely a day after Microsoft patched a flaw called NemesIIS, an AI agent used it to plant backdoors on 81 US government servers. Here's how one web request was enough, and why deleting the backdoor isn't the end of it.
youtube: b6f60YpAQH8
video_label: "81 SERVERS."
steps:
  - Install Microsoft's NemesIIS patch on every web server, including the old ones nobody thinks about.
  - After patching, change the server's machine keys. Removing the backdoor alone isn't enough.
  - Keep a list of every internet-facing server, so none get missed when a patch comes out.
sources:
  - Infrawatch research on the NemesIIS campaign
---
Here's the short version. An AI agent planted backdoors on **81 US government servers** in under **13 hours**. On 31 of them, it got full control of the system. And it started barely a day after Microsoft released the fix.

## The flaw

The flaw is called **NemesIIS**, and it affects Microsoft's web server software. The scary part is how little it takes: one specially crafted web request, no password, and the attacker is running their own code on the server.

Microsoft had already shipped a patch. The AI didn't need a secret weakness. It only needed servers where nobody had installed the update yet, and it found them quickly.

## How fast is an AI attacker?

According to researchers at **Infrawatch**, the agent ran more than **900 tasks** during the campaign, more than one every minute. A human team couldn't keep that pace for 13 hours straight.

That speed is the real story. For years, the advice has been to patch within days or weeks. An attacker that can scan, test and break in this quickly shrinks that window to hours.

## Why deleting the backdoor isn't enough

If you find the backdoor and delete it, you might think you're done. You're not.

The agent can steal the server's **machine keys**. These are the secrets that protect your users' login sessions. With them, an attacker could come back later even after the backdoor is gone. So the order matters: patch first, then change those keys.

## How did anyone find out?

In the end, the attacker gave themselves away. They left their own folder open to the internet, and researchers could see what the agent had been doing.

That was luck. Defenders can't count on attackers making mistakes like that every time.

## The calm takeaway

None of this needs new magic to defend against. The fix existed. What was missing was the time to apply it everywhere, including the forgotten servers.

So the question from the video: if attacks now move in hours, can you still patch in days?
