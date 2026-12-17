---
title: Did AI just break your bank's encryption?
date: 2026-12-11T23:00:14Z
tag: RSA
subject: Encryption
status: Rumour checked
summary: A rumour says AI has broken RSA, the encryption behind banking and HTTPS. It hasn't. The real deadline comes from quantum computers, and some data is already at risk today. Here's what's true and what to do.
youtube: 5kWuS6XSbxQ
video_format: wide
video_label: "RSA."
steps:
  - Don't panic-rotate keys over a headline.
  - Find where RSA and hard-coded certificates live in your systems.
  - Plan a move to post-quantum cryptography, starting with data that must stay secret for years.
  - Make sure you could swap encryption methods quickly if one ever falls.
sources:
  - Craig Gidney (Google), 2025 estimate of the qubits needed to break RSA-2048
  - NIST post-quantum cryptography standards (ML-KEM, ML-DSA, 2024)
  - NIST IR 8547 transition timeline for RSA and elliptic-curve cryptography
---
Every few weeks, a headline claims AI has broken **RSA**, the encryption behind banking, secure websites and private messages. The latest rumour, in late November, named no lab and showed no evidence. Germany's cybersecurity agency said it was reviewing the claim.

So, has AI broken RSA-2048? **No.** There is no public, verified demonstration of an AI factoring a 2048-bit key.

## Why RSA still holds

RSA is safe because factoring a huge number is brutally hard for ordinary computers, and AI doesn't change that maths. What researchers have shown are narrow experiments, like machine learning recovering secrets from small, simplified lattice problems. Impressive, but nowhere near real-world RSA.

## The real deadline: quantum

The real threat comes from a different kind of machine. **Shor's algorithm**, run on a large, fault-tolerant quantum computer, turns factoring from an impossible climb into a solvable calculation.

For years, that looked far off. A 2019 estimate needed **20 million** noisy qubits. Then in 2025, Google researcher **Craig Gidney** showed it might take **fewer than a million**, in under a week. Today's machines have hundreds. These are estimates, not an attack anyone has carried out. But the gap is shrinking.

## Harvest now, decrypt later

Attackers don't need that machine today. They can intercept and store encrypted traffic now (government secrets, intellectual property, long-term financial records) and simply wait. When a quantum computer is strong enough, the old data unlocks.

That's called **harvest now, decrypt later**. If your data has to stay secret for ten or twenty years, it's already exposed today. It's why NIST plans to deprecate RSA and elliptic-curve cryptography after **2030** and disallow them after **2035**.

## The fix

The fix is **post-quantum cryptography**. In 2024, NIST standardised **ML-KEM** for key exchange and **ML-DSA** for signatures. They're built on lattice maths with no known efficient attack, ordinary or quantum.

Researchers keep probing that maths, which is why browsers like Chrome already use **hybrid keys**: elliptic-curve plus post-quantum together, so if one layer falls, the connection still holds.

So, calmly: ignore the panic, find where RSA lives in your systems, and plan the move. And if a lattice scheme falls someday, how fast could your systems swap it out?
