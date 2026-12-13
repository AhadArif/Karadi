# Karadi Coffee — Vue landing page

Run `npm install` then `npm run dev`. Stack: Vue 3, Vite, Tailwind CSS, PrimeVue.

## Structure

```
src/
  App.vue                 page composition (section order lives here)
  main.js
  style.css               colour tokens (:root) + shared component classes
  data/site.js            ALL copy, links, photos and the menu board
  composables/
    useScrollState.js     scroll position / header state / hero parallax progress
    useActiveSection.js   scroll-spy for nav highlighting
  components/
    SiteHeader.vue        floating pill nav + mobile drawer
    HeroSection.vue       dark hero, photo panel, floating pills
    HeroThumbs.vue        3-thumbnail photo switcher
    DenShowcase.vue       "The den" — staggered cards (swipe row on mobile)
    SectionStrip.vue      four-pill section index
    StorySection.vue      "The Karadi way"
    GalleryBento.vue      bento photo grid
    MenuBoard.vue         featured card + coffee board + counter notes
    SiteFooter.vue        links, invitation panel, details + wordmark
  assets/                 photos + logo
```

## Re-theming
Colours are CSS variables at the top of `src/style.css` (`--c-cream`, `--c-ink`, `--c-clay` …).
Tailwind reads them, so changing the palette is a one-file edit.

## Editing content
- Menu prices: `board` in `src/data/site.js`. `price: null` renders "—".
  Espresso and Long Black are null because the numbers were hidden by a plant in the board photo.
- Photos: swap files in `src/assets` or change the imports at the top of `src/data/site.js`.
