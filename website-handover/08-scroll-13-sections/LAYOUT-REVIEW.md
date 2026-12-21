# Kali Kofi 13-section scroll page: layout review

File: `scroll/index.html` (private, `noindex`). Assets in `scroll/assets/`. Screenshots in `scroll/screenshots/`.

## How the background works

One fixed colour layer sits behind the page. As each section's top reaches the middle of the screen, the ground blends to that section's colour over 40% of a screen. Text flips between ink and ivory in the middle of the blend, so it is never grey on grey. The nav and the main buttons take their colours from the same layer, so the whole page changes as one.

Order: Ivory, Moss, Ink, Ivory, Ink, White, Moss, Ivory, Ink, White, Moss, Ink. This keeps the lock ("A light section is always followed by Moss or Ink. Never Moss then Moss, or Ink then Ink."). The utility bar stays Ink.

## Why each section looks the way it does

| # | Section | Ground | Layout and motion | Why |
|---|---|---|---|---|
| 1 | Utility bar | Ink | One line, can be closed | Seasonal offer, kept apart from the range |
| 2 | Hero | Ivory | Pinned stage. The pack rises and the two lines slide in, then the stage lifts into Moss | The one scroll moment; the real pouch is the subject |
| 3 | Promotion | Moss | Duo photo slides in from the left. The configurator sits beside it | Christmas is the first thing sold. Grind per roast and quantity are inline |
| 4 | Origin | Ink | The Malawi cup turns from −70° to upright | Turns a claim into a picture. Both origin paragraphs are now shown inline |
| 5 | Range | Ivory | Four cards that snap sideways. Medium cards are Moss, Dark cards Ink | Swipeable selection per the brief. Choosing a card sets the order |
| 6 | Order | Ink | Controls with a live price. The photo swaps with the grind | One place to order; the price is always correct |
| 7 | Pairings | White | Hot milk on the left, iced on the right; they move into place | The hot against cold contrast the brief asked for, replacing three similar drinks |
| 8 | Recipes | Moss | Large photo with parallax, three recipe cards | Changes the rhythm: dense, asymmetric |
| 9 | Brewing | Ivory | Photo plus four guides that open and close | Short to scan; detail on demand |
| 10 | Community | Ink | Full-width photo that fades into the text | The quiet, human beat before the asks |
| 11 | Contact and trade | White | Two columns, each with its own button; the mugs drift | Home buyers and trade buyers each get a clear route |
| 12 | Brand | Moss | The K filled with cherries grows as it enters | Closes on the brand mark |
| 13 | Footer | Ink | Links and back to top | |

## Audit fixes built in

1. R300 pairs are no longer live orders. The pair text is kept, with no button.
2. The duo has a quantity. The message reads `2 × Christmas Duo … R540`.
3. The WhatsApp number is set in one place: `<meta name="wa">`.
4. Fonts and images are separate files. Images below the first screen are lazy-loaded.
5. and 6. The WebGL bag and its dead code are gone.
7. Asserts check the single text, mixed grinds in the duo, and R300 at quantity 2. All pass; the console shows no errors.
8. The scroll loop reads all sizes before it writes any styles.
9. `noindex` stays until publish.

Checked in the browser: the duo with Ground and Whole bean at quantity 2 gives R540. Dark Ground at quantity 2 gives R300. Both links open `wa.me/27760983038`.

## Copy changes (before → after, your approval needed)

| Where | Before | After |
|---|---|---|
| Konnect headline | Let’s Konnect over a Kofi. | Lets Konnect over a Kofi. (per your lock) |
| Pairings | Three pairs, each with an order button | Pairs 1 and 2 as text, no buttons. Pair 3 ("Two bags of whole beans") dropped |
| Origin | Panel text behind a button | The same two paragraphs shown inline |
| Range button | Choose | Choose, and ✓ Selected on the chosen card |
| Duo message | "1 × Christmas Duo … includes" | "N × Christmas Duo … Each duo includes" |

## Not done

- Figma SVG export.
- Generated photos for the gaps (a duo without "MALAWI", roasting, a trade counter). These need your go because they spend credits. Those slots are type-led for now, not grey boxes.
- Testing in Safari and on a real phone.
- Known: the Christmas pack art is your existing `xmas-duo` cutout.
