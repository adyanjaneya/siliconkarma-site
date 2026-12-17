# Writing a story

One Markdown file per video: `content/stories/<web-address>.md`, e.g. `canada-family-safe-word.md`.

```
---
title: Canada just told every family to pick a secret word
date: 2026-12-17T15:00:00Z          # when it goes live (UTC). Match the video's publish time.
file: canada_safe_word.txt          # the window name, lower_case.txt
from: Ottawa, Canada                # the inbox "from" line
tag: CANADA                         # short label, capitals
summary: One or two sentences for the home page, Google and link previews.
youtube:                            # video ID once it's live, e.g. dQw4w9WgXcQ. Blank = link to the channel.
subject: Voice clones                # case files edition: "SUBJECT:" line (optional, defaults to tag)
redact:                              # case files edition: phrases from the summary shown as black bars
  - small bills
  - family safe word
video_label: "IT'S YOUR SON."       # big text on the video card when there's no ID yet
steps:                              # optional: what_to_do.txt. Leave it out if the story has no real steps.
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
