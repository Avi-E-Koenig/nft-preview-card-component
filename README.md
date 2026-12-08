# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [How the CSS is organised: CUBE CSS](#how-the-css-is-organised-cube-css)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Checks](#checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A preview card for one NFT, its price, the time left and its creator. Built as the first challenge of Frontend Mentor's Advanced CSS techniques path, to practise a CSS methodology: the styles follow CUBE CSS.

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Screenshot

![The NFT card centred on a dark page at desktop width](./screenshot.jpg)

<img src="./screenshot-mobile.jpg" alt="The NFT card on a 375px phone" width="375">

### Links

- Solution URL: [NFT preview card on Frontend Mentor](https://www.frontendmentor.io/solutions/nft-preview-card-with-cube-css-sass-and-keyboard-matched-hovers-2Cs9xF6XU7)
- Repository URL: [github.com/Avi-E-Koenig/nft-preview-card-component](https://github.com/Avi-E-Koenig/nft-preview-card-component)
- Live Site URL: [avi-e-koenig.github.io/nft-preview-card-component](https://avi-e-koenig.github.io/nft-preview-card-component/)

## My process

Colours, type, spacing and the hover state come from the Figma file. Element positions were compared with the Figma frames at 375px and 1440px: the card is 350×596 and every section sits at its designed offset.

### Built with

- Semantic HTML5: one `<article>` with an `<h1>` title and three links (image, title, creator)
- Sass modules, organised by CUBE CSS layer
- Stylelint (`stylelint-config-standard-scss`) and Prettier
- The Outfit variable font, self-hosted (SIL OFL, from `@fontsource-variable/outfit`)
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS goes to `build/`, which the supplied `.gitignore` ignores, so build it first:

```bash
npm ci
npm run build
npm run lint:css
npm run serve
```

### How the CSS is organised: CUBE CSS

I picked CUBE CSS (Andy Bell's Composition, Utility, Block, Exception) over BEM, which I'd used on earlier challenges, to try a methodology where most styling happens before any component class. `scss/main.scss` loads the layers in cascade order:

```scss
@use 'global/fonts';
@use 'global/reset';
@use 'global/global';
@use 'composition/stack';
@use 'composition/cluster';
@use 'composition/repel';
@use 'utilities/utilities';
@use 'blocks/card';
@use 'blocks/attribution';
```

- **Global** sets the font, the body text size and colour, the `h1` style and link reset. The description paragraph needs no class at all.
- **Composition** has three layout primitives from Every Layout and Piccalilli: `stack` (column with a gap), `cluster` (wrapping row, centred) and `repel` (two groups pushed apart: price and time left). They don't know what they hold.
- **Utilities** apply one token each: `gap-s`, `text-s`, `text-accent`, `font-semibold`. They load after composition, so `[ stack ] [ gap-s ]` overrides the default 24px gap with 16px.
- **Blocks**: `card` keeps only what is left: its surface, the image clip and overlay, the divider, the avatar ring and the hover colours.
- **Exceptions**: none were needed. The card has no variant; a reversed or sold-out card would be `data-state="…"` on the block.

The HTML groups classes with CUBE's bracket notation, e.g. `class="[ card ] [ stack ]"`. The brackets do nothing in CSS, they only show which class belongs to which layer. Stylelint's class pattern is loosened to allow BEM-style `card__title` names inside blocks.

### Decisions the design left open

- **Three focusable links.** The design gives the image, the title and the creator their own hover, so each is its own link. The image link is named by its alt text, "View Equilibrium #3429"; the icons are decorative (`alt=""`).
- **Focus matches hover.** The design has no focus state. Each link gets its hover style on `:focus-visible` too, plus a cyan focus ring (12:1 on the card).
- **The overlay is two layers.** Cyan at 50% and the eye icon are separate pseudo-elements, so the icon stays fully opaque.
- **The avatar's white ring is a CSS border**, as the starter PNG has none.
- **Transitions only run with `prefers-reduced-motion: no-preference`.**

### What I learned

**Most of the card needs no block styles.** With the font, colours and text sizes in global styles and spacing in composition, the `card` block only holds what is specific to this card: its surface, the image overlay, the divider and the avatar. The title, description, price row and creator row get their look from global styles, composition and utilities. In BEM, each of those would have needed its own class and rules.

**Utility order matters.** A utility only overrides a composition default because it loads later with the same specificity. Keeping the `@use` order equal to the CUBE layer order makes that explicit.

### What tripped me up

- **The focus ring sat on the word "of".** Around the creator link the ring touched "Creation of". The real cause was spacing: a plain word space is about 4px, while Figma has 8px between the two texts. A small margin on the link fixed the gap and the ring together.
- **The hover overlay faded the icon too.** One element with 50% opacity would also fade the eye icon, so the cyan layer and the icon are separate pseudo-elements.
- **Validators flag CUBE's brackets.** html-validate reports `[` and `]` as duplicate classes. I kept the notation because it shows the layers at a glance, and turned that one rule off in my local check.

### Checks

- Every text colour passes WCAG AA; the lowest is 6.52:1 (the blue description on the card).
- Keyboard only: Tab reaches the image, the title and the creator in order, and each shows its hover style plus the focus ring.
- axe-core (WCAG 2.2 A/AA and best practices): no violations.
- A sweep from 320px to 1920px in Chromium, Firefox and WebKit, with landscape phones, 200% and 400% zoom and a 32px root font: no overflow or hidden links.
- Stylelint: no errors.

### Continued development

- Try the same card with CSS cascade layers (`@layer global, composition, utilities, blocks, exceptions`) instead of relying on the `@use` order.
- Use CUBE CSS on a larger page, where composition and utilities pay off more than on one card.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose CUBE CSS, Sass and the three-link structure. Claude read the values from the Figma file and drafted the markup, Sass and this README.
- Scripted checks compared the build with the Figma frames, ran axe-core, and swept screen sizes, zoom and text size in three browser engines.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
