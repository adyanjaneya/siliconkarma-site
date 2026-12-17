---
title: The AI agent that hit 81 servers got into NASA too
date: 2026-12-16T15:28:36Z
tag: NASA
subject: Unpatched web servers
summary: We now know who the NemesIIS AI agent hit, including NASA, the Energy Department and two nuclear sites. They were web servers, not the nuclear systems, and the fix was already out.
youtube: DCZOhqSUkiM
video_label: "NASA."
steps:
  - If you run Microsoft web servers, check every one has the NemesIIS patch.
  - Then change the machine keys on any server that was exposed.
  - Don't judge risk by the name on the door. A forgotten web server is still a way in.
sources:
  - Reuters reporting on the NemesIIS targets
  - SOCRadar research on the NemesIIS campaign
---
An AI agent broke into servers at **NASA**. And the fix for the hole it used was already out.

This is the follow-up to the story of the AI that planted backdoors on [81 US government servers](../nemesiis-81-government-servers/) in under 13 hours. Now we know who some of those servers belonged to.

## Who was hit

The list includes **NASA**, the **Energy Department**, and two nuclear sites: **Oak Ridge** and the old **Nevada test site**.

That sounds alarming, so let's be precise. These were **web servers**: the machines that run websites, not the systems that control anything nuclear. There's no sign that anything classified was touched.

## The weird part

Microsoft had already shipped a patch for the flaw, called NemesIIS. The AI didn't find a new weakness. It found the servers nobody had updated yet.

That's the pattern worth remembering. The famous names in this story make it feel like a movie plot. But the cause is ordinary: a patch that existed and hadn't been installed everywhere.

## Why it still matters

Even a plain web server can matter. It can hold login secrets, connect to other systems, or be used to make a fake page look official. And as the first story showed, removing the backdoor isn't enough on its own. The server's machine keys need changing too.

The bigger shift is speed. An AI agent can check thousands of servers for a known flaw in the time it takes a team to schedule a maintenance window.

So here's the question the video ends on: if an AI can find every unpatched server in a day, how fast do you have to patch?
