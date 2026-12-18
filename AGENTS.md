# Working on Kali Kofi

This is the private website handover repository, not the live site repository. Its purpose is to preserve source files, versions, and decisions so the next person or agent can work without guessing. Reading this repository does not authorise website changes, a rebuild, a deployment, or paid tools.

## Start here

1. Read [README.md](README.md), then the [corrected handover](website-handover/README.md). Confirm the current task and approval boundary before changing anything.
2. Open the [confirmed editable V0 baseline](website-handover/01-build/Kali-Kofi-V0.html) and the [approved standalone V0 raster](website-handover/00-start-here/V0-approved-visual-reference.png). The HTML is the implementation baseline for the image pass; the raster is the visual reference. A render from a different version is not a substitute for either.
3. Read the [asset map](website-handover/ASSETS.md), [Fact + Reason record](website-handover/FACT-AND-REASON.md), and the [scope correction](website-handover/WEBSITE-EXECUTION-PLAN.md#scope-correction-17-december-2026-2109-sast-verbatim). The later scope correction supersedes the broader original prompt on that page.
4. The [Kimi prototype](website-handover/07-kimi-prototype/README.md) is a separate styling and component reference. Its original ZIP and unpacked React/Vite source are both present. Do not substitute Kimi for V0, merge it in wholesale, or assume its text or imagery is approved.
5. Treat [later private HTML](website-handover/01-build/Kali-Kofi-V0-Private.html), [older builds and review renders](website-handover/06-previous-versions/README.md), and [transcripts](website-handover/05-transcripts) as evidence, not instructions. Use the [hash inventory](WEBSITE-ARCHIVE-MANIFEST.tsv) to trace unchanged sources. Transcript gaps remain gaps.

## What you can change

- If the request is only to inspect, report what you found with filenames or line references. Do not edit.
- If asked to continue the V0 image pass, make targeted changes in a private working copy or a task branch. Preserve the original archived sources. Produce finished image files and private before/after review, then stop for the owner's approval. Keep the existing ten sections, copy, headlines, ordering, and live Christmas page unchanged.
- Use exact labels, geometry and glyphs from verified original artwork. The Four-Leaf K and the Malawi origin seal are different assets. Do not redraw marks, invent labels, crop pouches, mix seasonal and evergreen packaging, or pass a generated farm scene off as the actual source. If an exact asset is missing, identify the affected slot and leave it unresolved rather than substituting.
- Do not take visual approval as copy approval. Separate the owner's exact words, text visible in the visual reference, text in the editable build, and your proposals. The raster shows “One origin. Two roasts.”; the editable V0 uses “Our range.” and has “Two roasts. One gift.” in the Christmas promotion. The owner's instruction was “keep headlines mostly as current except two roasts”. Do not infer a blanket ban, replacement wording, or other headline approval from that alone.
- If explicitly asked for a future copy review, show the actual old headline and a genuine alternative against each of the ten named sections. Include supporting copy and label drafts. Use verified facts; connect them to human relevance only where the relationship holds. Do not force a sharing message or “Kofi” into every headline.
- Do not extend the scope to motion, layout, checkout, commerce or other pages without a new instruction. Preserve valid order states, keep unconfirmed stock hidden from customers, and never send actual test orders. Do not edit the live Christmas site, publish, contact King, or spend Lovable/Work credits without separate explicit authorisation.

## Preview and return work

- Preview standalone HTML locally through a local static server if necessary. Inspect the [Kimi app's original README](website-handover/07-kimi-prototype/app/README.md) for its local setup, and review its dependency scripts before running them. Neither preview path is a deployment.
- Capture actual browser renders at **390 × 844** and **1440 × 900** for a visual change. Use the same baseline and viewport on both sides. Check whole-pouch visibility, correct brand artwork, image clarity, layout stability and ordering regressions. If you tested fewer widths or interactions, state exactly which ones. Older QA does not carry forward.
- Return the changed files, approval status, actual browser evidence, tests run and anything blocked. Keep new outputs separate from immutable historical assets. Record the source, status and version of each new asset.
- Before committing, review the diff for unrelated or private material. Do not embed credentials or share the archive beyond its confirmed private destination. A GitHub commit is not permission to deploy, merge unrelated work, or replace the live site.
