# Kali Kofi — mobile web design

**Handoff:** Nandus → Kimi 3 (component development) → Astra (integration and visual review) → Dot (approved Lovable handoff).  
**Status:** Design and implementation brief, 15 December 2026. Not a release approval. Do not open another Lovable project, send a build instruction to Lovable, spend Lovable credits, merge, or publish based on this file alone.

## 1. The design problem

The first site could take an order but looked like a generic template: repetitive sections, disconnected images, brand assets applied as decoration, and no idea tying the experience together. Fix that without making it harder to buy coffee.

Kali Kofi is an attainable-luxury Malawian coffee brand, roasted in South Africa. Coffee gives people a reason to connect. The evergreen home should build that relationship; the seasonal page should sell a specific offer. Don’t turn the home into a Christmas advert or the campaign into a general brand explainer.

**KVART is the benchmark, not the template.** Learn from its use of loading, motion, object placement, transitions and scroll continuity. Translate those principles into Kali Kofi’s own geometry, products and story rather than copying its layouts, motion files or code. Astra also referenced Tabasco for dimensional product storytelling, KAFE for kinetic type and Lusion for spatial transitions. These are references, not dependencies.

### What is a rule, and what is a working proposal?

| Status | Direction |
| --- | --- |
| **Owner requirement** | Mobile and desktop each get deliberate art direction. Motion tells the story; it isn’t decoration. Preserve original marks, type, packaging, verified product info and the existing WhatsApp route. Keep brand and seasonal work distinct. Work privately. |
| **Observed in Astra’s prototype** | A four-scene, mobile-first Christmas sequence: Duo → Medium → Dark → brand close. Scroll, swipe/drag, buttons and keyboard move through it. Canvas layers, a procedural red ribbon, colour wipes and a Four-Leaf photo mask provide depth. Astra used GSAP/ScrollTrigger and reported browser-emulation tests, not a deployed iPhone test. |
| **Owner correction after that prototype** | Close on **Kali Kofi**, not “Malawi”. Keep Malawi in the origin story where it belongs. Make the action explicit. The standalone HTML opened on the user’s phone but didn’t move or respond, so do not present a local file as a tested mobile site. The separate social-video pacing is not a web timing spec. |
| **Recommended for Kimi to implement** | A plain Ivory-led evergreen system, a small reusable component set and progressive enhancement. Show one real mobile section before multiplying it across routes. The evergreen homepage has not been built or approved. |

## 2. Route map and what each page must do

| Route | Purpose | Mobile sequence |
| --- | --- | --- |
| `/` | **Brand and community home.** Make people want to know and return to Kali Kofi. | Brand promise and one strong image → the Malawi–South Africa story and connection → a genuine way to join or follow → coffee discovery → optional seasonal entry point. Home must still make sense with Christmas removed. |
| `/christmas` | **Pull the Ribbon.** Explain and sell the Christmas Duo. | Duo and a visible order action → meet Medium → meet Dark → Kali Kofi close and order action. Smooth continuity between scenes, but all important information is present without motion. No separate mandatory “experience” before purchase. |
| `/shop` | Retail coffee and repeat orders. | Choose size/roast → see whole bean or ground → quantity and total → checkout options that are actually enabled. Christmas is an entry point, not the site’s taxonomy. |
| `/phoka-misuku` | Proposed QR/product detail destination. | Product identity and origin → useful brewing guidance → reorder. Confirm the actual printed QR destination before routing or replacing anything. |
| `/trade` | Separate wholesale path. | Who it’s for → roasted / green coffee → enquiry. Don’t expose provisional trade pricing or route a trade request through retail checkout. |

Retain Nandus’s supplied site copy as written unless he requests changes. The labels, draft copy and inherited data have conflicting elevation/tasting detail in places. Don’t resolve that by choosing the most persuasive claim. Use verified source copy and flag contradictions. Don’t invent events, social handles, a mailing-list destination, a cafe location, stock or a nationwide delivery promise. A community CTA needs a real destination before it can ship.

## 3. Brand elements and visual tokens

| Element | Use it like this |
| --- | --- |
| **Original Kali Kofi wordmark** | Use the supplied SVG at native proportions, not typeset text or an AI redraw. Full lockup in the masthead; the final campaign card must read **Kali Kofi**. Use text only for supporting copy. |
| **Four-Leaf K** | The real geometry can mask one origin photograph, frame a reveal or carry a transition. Keep all four parts and their spacing intact. Don’t use it as background decoration on every section. |
| **Typography** | Preserve proprietary Kali Kofi Display (prototype family alias: `Kali`) for selected oversized moments. Use Urbanist for body/control labels and Epilogue for restrained micro-labels, following the prototype implementation. Use supplied font files, check their web-use rights, and keep fallbacks. Display may break deliberately; body and purchasing controls must not depend on it. |
| **Core palette** | Mineral Ivory `#F3F2EE`, Moss `#5C6B4D`, Ink `#111111`. Ivory is the suggested evergreen canvas, Ink the reading colour, Moss the brand accent. Moss Medium and Ink Dark are the current Christmas visual cues; use actual pack art, not recoloured substitutes. |
| **Seasonal palette** | The prototype uses crimson `#A61E2F` for the physical ribbon and seasonal accents. Keep it scoped to the campaign; do not promote it to the evergreen primary palette. |
| **Photography and packs** | Use exact owner-supplied photography and corrected artwork. Lock label-to-pack scale and product geometry. A 250 g render is not a 1 kg pouch with a small label. The real 250 g Pick-A-Pouch is 130 W × 200 H × 75 gusset mm. Both Christmas hero packs are 250 g. Keep press artwork separate from any styled image. |
| **Product stage** | Prioritise depth through occlusion, real shadows and layered crop: background field → shadow → rear ribbon/props → pack(s) → foreground ribbon. Product labels should follow the faces and stay legible. Controlled directional light is useful; no glow, neon or generic AI gloss. |
| **Essential UI** | Clear short labels, real buttons and links, high contrast, visible focus and pressed/selected states. Icons are progressive extras, not a substitute for text. Use only supplied glyphs. |

### Mobile composition contract

- Design the reference at **390 px wide**. Check **320, 360, 375, 390, 414/430 px**, then tablet and desktop. These are test widths, not rigid CSS breakpoints. Strong mobile crop beats scaled-down desktop.
- Use a roughly **16–20 px edge gutter** at phone widths, **16 px or larger body copy** as a starting point and **44 × 44 px minimum interactive targets**. Use fluid display type with deliberate wraps, not arbitrary viewport scaling. These are implementation starting points, not claimed historical brand tokens.
- On the first screen, show what page this is, why it matters, and one obvious next action. On the campaign page the shopper should see the duo and an order action without playing a loader or waiting for a reveal. Don’t let a sticky bar cover the product, labels, last line or mobile keyboard.
- Compose sections as one visual argument: large type anchored to the pack, uneven but resolved margins, a deliberate shift of scale and colour, then enough room to breathe. Use neutral full-width fields when they help cohesion. Don’t repeat a hero-card-grid-card stack or add empty space just to match a design-board crop.
- Reserve full-bleed motion for major scene changes. Keep reading, trade and checkout content stable. Use real mobile safe-area insets and test scrolling after opening/closing the order sheet. Do not trap native vertical scroll; swipe and drag are optional enhancements.

## 4. Component contracts for Kimi 3

| Component | Render / props | Required mobile behaviour |
| --- | --- | --- |
| `BrandHeader` | Official lockup, links or menu, primary action; theme-aware. | One compact row, accessible menu button, no tiny inline navigation. Menu closes with Escape and returns focus. |
| `HeroStage` | Headline, one lead image, optional backdrop/pack/foreground layers, poster fallback, CTA. | Preserve intended crop and text legibility. Static content appears first. Motion never blocks reading or ordering. Avoid text baked into hero assets. |
| `EditorialSection` | Section label, heading, copy, media, optional approved Four-Leaf mask. | One intentional editorial composition per section. The next section may share a shape or edge; body text remains normal HTML. |
| `RoastReveal` | Roast, image, label, facts, action; clear Medium/Dark variants. | Side-to-side or scroll reveal only if it clarifies the comparison. Keep roast selection independent of grind selection. |
| `StickyOrderAction` | Label, price where verified, action or selected configuration. | In campaign, stay visible after the hero action scrolls away. Hide or dock when a dialog is open. Provide bottom space and safe-area padding. |
| `OrderSheet` | Offer, individual roast/grind controls, quantity, total, status. | Accessible dialog or drawer. Native radio semantics; explicit selected, unavailable, disabled and error states. Escape/back, touch, keyboard and focus return work. Do not clear choices on accidental dismissal or orientation change. |
| `OriginStory` / `CommunityEntry` | Approved origin image, supplied copy, verified joining/follow destination. | Reveal optional; content is never locked behind animation. Don’t fake a community form or collect details without a real destination. |
| `TradeEnquiry` / `Footer` | Wholesale route, verified business contact, permanent links. | Make contact tasks actionable, avoid duplicate navigation or false commercial commitments. |

Export typed props and shared tokens. Avoid hard-coded duplicate variants. Keep an evergreen hero slot and seasonal sequence as separate compositions. In the evergreen version, carry the idea of connection through imagery, product pairing or the Four-Leaf geometry; don’t carry over the red ribbon by default.

## 5. Motion and implementation

1. **Reuse the original sequence as a prototype, not as a required technical architecture.** Map its four beats into component state and a normal HTML reading order. Retain the intentional colour changes, ribbon cause-and-effect and depth. Use the final brand card, not the old origin-title ending.
2. **Begin with progressive enhancement.** Semantic DOM and layout are the baseline. CSS/SVG transforms and a few image layers are sufficient for many scenes. Add GSAP/ScrollTrigger if a shared scroll timeline improves fidelity and touch reliability. Don’t add WebGL, Three.js or cloth simulation unless a measured opportunity justifies weight and complexity. The prototype had layered 2D photography and programmed motion, not a production 3D scene.
3. **Avoid a scroll trap.** Native vertical scrolling is primary. If pinning a scene, keep it brief and easy to leave. Keep tap navigation and a persistent order route. Coarse-pointer mobile and reduced-motion users must see equivalent content; reduced-motion should disable scrubbing, parallax and looping reveals, not just shorten them.
4. **Make the first render robust.** Show a branded poster/first section before animation is ready. Preload only the main image and necessary font(s); defer later media. Use sized image slots, optimised responsive photos and local, licensed fonts/assets. If JS, animation, WebGL or an image fails, text and order links stay available. Avoid relying on inline scripts in a file preview or an embedded HTML viewer.
5. **Keep the backend boring.** Inspect the existing Lovable project stack and route structure before coding. Deliver components compatible with it, not a replacement app or a separate framework migration. Note version, licences, dependencies and measured tradeoffs. Do not build checkout with a simulated payment success state.

### Choreography to carry forward

| Beat | What should happen | What must still work with motion off |
| --- | --- | --- |
| Entry / Duo | Make the two bags the hero. One red ribbon links them; large type reads “Two roasts. One gift.” The branded opening can reveal the content, but must not delay it. | Duo image, offer and order action are visible immediately. |
| Medium | The ribbon leads the eye into a lighter reading field; change the crop and scale so the Medium pack has the emphasis. Don’t redraw the label. | A labelled Medium section with the real pack and an actionable next step. |
| Dark | The darker field and opposing movement shift attention to the Dark pack. One controlled shift is stronger than separate animations on every item. | A labelled Dark section with the real pack and an actionable next step. |
| Brand close | Use the intact Four-Leaf as an origin-photo reveal, finish on **Kali Kofi**, and give the CTA enough quiet space. | Brand, offer and “Order on WhatsApp” remain readable and usable. |

### Practical asset checks

Choose an appropriately sized source image for each crop and keep product critical areas in the safe zone across aspect ratios. For private review, label each design artifact with route, viewport, version and test status. If Kimi cannot open the private links below, attach copies of the actual assets and prototype to the Kimi chat. Don’t substitute visuals based on filenames or screenshots.

## 6. Commerce and contact

- **Christmas Duo:** one Medium + one Dark, each **250 g**, **R270** (R30 below two R150 singles). Choose **whole bean or ground independently for both**, then quantity. Singles are secondary on the Christmas page.
- **Retail prices supplied:** **250 g R150; 1 kg R370**. The 1 kg is a shop SKU, not a Christmas Duo pack. Do not reuse the prices from the older exploration screenshots.
- **WhatsApp:** confirmed link `https://wa.me/27760983038`. Use a single editable configuration value. Prefill offer, roast(s), each grind, quantity and subtotal; encode the message so punctuation and line breaks survive. Never send a live test message. Don’t claim delivery or an all-in price without verified delivery rules. On a missing/malformed config, don’t invent a destination.
- The existing prototype is **WhatsApp ordering**, not online checkout. King wants direct site purchasing too; treat that as a separate feature behind verified merchant/payment, stock and fulfilment decisions. WhatsApp stays available. No unverified checkout, delivery quote or trade claim goes live.

## 7. Acceptance and handoff

**Kimi → Astra:** deliver component source, tokens, assets with source attribution, a migration/change list, and run instructions. Show real mobile screenshots of evergreen home and Christmas (default and order sheet), one short device recording, and a checklist with what passed and what didn’t. No new logo, stock pack, generated label, strategy deck or matrix of speculative styles.

**Astra → review:** test a hosted private preview in **real iOS Safari**, not just desktop emulation, ChatGPT’s file viewer or a Canva HTML import. Reproduce Nandus’s reported failure: scroll and tap from the link he can actually open. Check:
- 320 px and 390 px, with no sideways overflow, overlapping type, clipped product or inaccessible CTA; tablet and desktop have intentional composition.
- Motion, touch/keyboard, low-power or slower network, reduced motion, scroll restore and screen-reader/focus order.
- All four Duo grind combinations, single roast/format compatibility, quantity and price, order sheet close/reopen, safe-area clearance, and exact WhatsApp number/message. Do not send a message or charge anyone.
- The evergreen home works with Christmas turned off, and the closing campaign title reads **Kali Kofi**. Verify real QR and links separately. Differentiate emulation from real-device results.

**Dot → Lovable, after explicit approval:** hand the reviewed code/asset package to the **existing private Kali Kofi Visions draft** only, preserving working routes and order logic. Verify the private preview and return its link and comparison screenshots. Do not merge/publish, rename the project or create another copy without separate permission.

## Source references

- [Astra side chat: owner brief and Pull the Ribbon prototype](https://chatgpt.com/c/6b2036e4-b928-83ea-9699-0b1638d47033)
- [KVART, owner’s directional benchmark](https://www.kvartobrenovac.rs/)
- [Pull the Ribbon source HTML](https://chatgpt.com/library?file_id=libfile_b4e420f5d6f081919147ef32f03c1b19&account_id=personal) and [four-scene visual](https://chatgpt.com/library?file_id=libfile_725b2d55ca38819180454a44df5a85b8&account_id=personal). Both are original references and show the superseded “Malawi” end title. They are not the current live site.
- [Owner-corrected Figma artwork](https://www.figma.com/design/NIx99SDlVFNPmoE7DpIsg2/?node-id=584-8335) and [actual 250 g supplier pouch](https://www.pickapouch.co.za/products/coffee-bags-with-valves-3-sizes-matte-black)
- [Existing private Lovable draft — do not modify yet](https://lovable.dev/projects/39a05b25-59e7-45f0-bf02-12870ba6dbd8?thread=thr_wu5tkadnwcnq)
