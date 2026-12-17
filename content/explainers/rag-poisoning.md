---
title: When the AI's notebook gets poisoned
term: RAG
date: 2026-12-04T21:30:30Z
summary: RAG (retrieval-augmented generation) lets an AI look things up in your documents before answering. If someone slips a malicious line into those documents, the AI hands it straight to the model.
youtube: gyhp6OMRAyI
steps:
  - Lock down who can edit the documents, wikis and tickets the AI searches.
  - Filter untrusted inputs before they're added to the AI's search index.
  - Keep the AI's permissions tight, so a poisoned answer can't trigger big actions.
---
AI doesn't always answer from memory. Sometimes it checks a notebook first, and that notebook can be poisoned.

## What RAG is

**RAG** stands for retrieval-augmented generation. Instead of relying only on what it learned in training, the AI searches your own documents, grabs the most relevant chunks, and uses them to write its answer.

That's why a company's AI assistant can answer questions about its own policies or tickets. It's reading them in the moment.

## The catch

The AI trusts what it finds. If an attacker slips a malicious line into a document, a wiki page or a support ticket that gets indexed, RAG hands that poison straight to the model.

Trusted company notes become an attack path. And because the line arrives looking like part of your own knowledge base, it's easy to miss. It's a close cousin of [prompt injection](../prompt-injection/), arriving through your own documents instead of a web page.

## The calm takeaway

RAG makes AI sharper, but it means your knowledge base is now part of your attack surface. Treat edit access to those documents the way you'd treat access to the AI itself.
