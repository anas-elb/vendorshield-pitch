# VendorShield — Pitch deck (9 slides)

Plain HTML/CSS/JS, no build step and no dependencies.

## Launch

- **Quickest:** double-click `index.html` (Chrome, Edge, Safari or Firefox).
- **Recommended for the event** (avoids any local-file restriction):
  ```bash
  cd vendorshield-pitch
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```

Fonts (Inter, Manrope, Geist Mono) load from Google Fonts. If the venue is offline, the deck falls back to system fonts; everything else is local.

## Presenting

Slide 1 is the title slide (VendorShield, presented by Trio Infernal). The pitch itself starts on slide 2.

| Action | Keys |
|---|---|
| Next slide | → ↓ Space Enter PageDown, or swipe left |
| Previous slide | ← ↑ Backspace PageUp, or swipe right |
| First / last | Home / End |
| Jump to a slide | 1 – 9 |
| Full screen | F (or the button bottom-right) |

- **Slide 4 advances in steps.** Each "next" moves the €48,000 payment one checkpoint (start → email filter → bank check → manual verification → fraudulent account). Only the following "next" goes to slide 5. "Previous" moves it back. Coming back from slide 5 shows the payment already arrived.
- The ‹ › and full-screen buttons are hidden. They appear only while the mouse is in the bottom-right corner, so the projected slides stay clean.
- The deck is a fixed 1920×1080 (16:9) stage scaled to fit any screen, so projector resolution doesn't change the layout.
- Each slide's animations restart when you arrive on it.
- Deep links: `index.html#slide-5` opens slide 5.
- `index.html?static` shows every animation in its final state (for screenshots, PDF export via the browser's print, or rehearsing).
- Animations are reduced automatically when the OS "reduce motion" setting is on.

## Before you present — content to check

These are flagged on the slides themselves, on purpose:

1. **Slide 3 statistics.** Source: Allianz Trade × Odoxa, *Baromètre Fraude 2026*, published 16 June 2026 (https://www.allianz-trade.fr/actualites/etude-fraude-2026.html), cited on the slide. Say them exactly as written:
   - **60%** applies to **PME only** ("60 % des PME … ont subi au moins une tentative de fraude l'an dernier"). The same sentence gives 85% for ETI and large companies. Don't apply 60% to all companies.
   - **42%**: "Parmi les fraudes externes les plus fréquentes, la fraude au faux fournisseur (42 %) …". It is the most frequent external fraud among the surveyed companies that faced an attempted fraud. It is **not** "42% of all companies", and the page doesn't present it as a share of fraud cases.
   - **59%** of companies don't call back the supplier or customer when bank details change. This is our complement of the source's figure: "41 % des entreprises rappellent le client ou le fournisseur en cas de modification des coordonnées bancaires". The footnote shows the calculation.
2. **Slide 2 scenario.** Atelier Moreau SAS, Claire, and both IBANs are fictional. The footnote says so.
3. **Slide 5 dashboard.** This is a mock-up labelled "Demo scenario". It shows a HIGH RISK level, not a numeric score, because no documented scoring output backs a number. It recommends verification and never claims to block a transfer. If you have real product screenshots, swap them in. Keep the label for anything the app doesn't do yet.
4. **Slide 7.** Trustpair and Sis ID are named only as examples of enterprise-oriented players. The footnote says this is not a feature audit.
5. **Slide 8.** No prices, client counts or partnerships are stated. The footnote marks the model as a hypothesis.

## Optional: a real photo on slide 2

The opening scene is drawn in CSS, so it never fails to load. To use a licensed photograph instead, such as an accountant at her desk from Unsplash or Pexels (check the licence):

1. Save it as `assets/hook.jpg` (≥ 1920 px wide).
2. In `styles.css`, add this as the first layer of `.room`'s `background`:
   `linear-gradient(90deg,rgba(8,13,24,.95) 35%,rgba(8,13,24,.55)), url(assets/hook.jpg) center/cover,`

## Files

```
index.html      slides + inline icon sprite (Lucide-style paths, ISC licence)
styles.css      design system and per-slide layouts
script.js       navigation, scaling, progress, slide-specific visuals
assets/logo.svg VendorShield logo
```
