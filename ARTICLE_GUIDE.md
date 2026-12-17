# Writing a story

One Markdown file per video: `content/stories/<web-address>.md`, e.g. `canada-family-safe-word.md`.

```
---
title: Canada just told every family to pick a secret word
date: 2026-12-17T15:00:00Z          # when it goes live (UTC). Match the video's publish time.
tag: CANADA                         # short label, capitals
summary: One or two sentences for the home page, Google and link previews.
youtube:                            # video ID once it's live, e.g. dQw4w9WgXcQ. Blank = link to the channel.
video_format: wide                   # only for long-form (16:9) videos; leave out for Shorts
subject: Voice clones                # the "TYPE:" line on the report (optional, defaults to tag)
status: Advisory                     # the stamp (optional): Advisory if there are steps, else Logged. Calm words only, e.g. Monitoring, Resolved.
video_label: "IT'S YOUR SON."       # big text on the briefing card when there's no ID yet
steps:                              # optional: the Standing orders box. Leave it out if the story has no real steps.
  - One calm, practical thing a viewer can do.
sources:
  - Label for the source | https://link
  - Label without a link (for paywalled or copied articles)
---
Story text in Markdown: paragraphs, ## headings, **bold**, *italic*, [links](https://…), - lists.
```

The `# …` notes above are explanations only: don't put them in a real file (they would become part of the value).

## Rules

- Write from the video's script and its checked facts. **No new facts, numbers or quotes** that aren't in the script notes or the sources.
- Same voice as the videos: talk to "you", explain terms plainly, say caveats out loud, calm tone. Humans stay in control.
- Never invent a source's headline. If you don't have the exact title, describe it ("Global News report on …").
- Only add `steps` when the story genuinely has things a viewer can do. Don't force them.
- About 400–700 words. End on the video's closing question.
- Nothing about religion.
- Check: `node build.mjs --future` must finish without errors.


## Explainers (content/explainers/)

Short, plain-English pages for the concepts behind the stories (prompt injection, least privilege...). One per explainer Short.

```
---
title: How hidden text can hijack an AI agent   # plain-English headline
term: Prompt injection                          # the concept; explainers are listed A-Z by this
date: 2026-12-03T15:00:00Z                      # goes live with its Short
summary: One sentence that defines the term.
youtube: ze2LjxABLlI
steps:                                          # shown as "How to defend"
  - One practical defence.
---
```

Same rules as stories: only what the video says, calm voice, 200-350 words. Link related terms with `[text](../other-slug/)`; links to pages that aren't live yet turn into plain text automatically.
