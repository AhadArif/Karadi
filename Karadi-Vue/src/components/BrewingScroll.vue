<script setup>
import counterImg    from '../assets/counter.png'
import foodTableImg  from '../assets/food-table.jpg'
import interiorNight from '../assets/interior-night.png'
import interiorSign  from '../assets/interior-sign.jpg'
import patioImg      from '../assets/patio.jpg'
import storefront2   from '../assets/storefront-2.jpg'

/* ─── Carousel data ─────────────────────────────────────── */
const slides = [
  {
    id: 'work',
    src: interiorSign,
    position: '50% 40%',
    tag: 'Work & focus',
    title: 'Your third\nplace.',
    body: 'Laptops open, deadlines forgotten for a moment. Karadi keeps the Wi-Fi reliable and the refills quiet.',
    alt: 'Guests working at tables inside Karadi Coffee, brick wall and Kannada signage',
  },
  {
    id: 'patio',
    src: patioImg,
    position: '50% 50%',
    tag: 'Community',
    title: 'Good tables,\nbetter people.',
    body: 'The open-air patio fills up fast on weekends — impromptu meetups, study circles, and slow Sunday conversations.',
    alt: 'Open-air patio at Karadi Coffee with people seated among plants',
  },
  {
    id: 'moment',
    src: interiorNight,
    position: '50% 55%',
    tag: 'Everyday ritual',
    title: 'One cup,\nevery morning.',
    body: 'Filter Kaapi or a flat white — whatever starts your day, Karadi makes it worth sitting down for.',
    alt: 'Latte art on a wooden table inside Karadi Coffee at dusk, warm ambient light',
  },
  {
    id: 'counter',
    src: counterImg,
    position: '50% 33%',
    tag: 'At the bar',
    title: 'Watch it\nbeing made.',
    body: 'Bar seating puts you front-row to every pull — the ritual is part of what you\'re paying for.',
    alt: 'The counter at Karadi Coffee with bar stools and baristas at work',
  },
  {
    id: 'food',
    src: foodTableImg,
    position: '50% 45%',
    tag: 'Eat well',
    title: 'Pasta, fries,\nsomething cold.',
    body: 'The kitchen punches above its weight. Order the iced chocolate with whatever you eat.',
    alt: 'Pasta, spiced fries and an iced chocolate drink on a wooden table at Karadi Coffee',
  },
  {
    id: 'night',
    src: storefront2,
    position: '50% 42%',
    tag: 'After dark',
    title: 'Lit up,\nopen late.',
    body: 'The signage comes alive after sunset. Pull up a chair on 14th Main and stay longer than you planned.',
    alt: 'Karadi Coffee storefront lit up at night, street view from 14th Main',
  },
]

/* ─── Drag logic ─────────────────────────────────────────── */
import { ref, onBeforeUnmount } from 'vue'

const track     = ref(null)
const current   = ref(0)
const total     = slides.length

/* Pointer-based drag (works on touch + mouse) */
let startX = 0
let startScroll = 0
let isDragging = false

function onPointerDown(e) {
  if (!track.value) return
  isDragging = true
  startX = e.clientX ?? e.touches?.[0]?.clientX ?? 0
  startScroll = track.value.scrollLeft
  track.value.style.cursor = 'grabbing'
  track.value.style.scrollSnapType = 'none'
}

function onPointerMove(e) {
  if (!isDragging || !track.value) return
  const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0
  track.value.scrollLeft = startScroll - (x - startX)
}

function onPointerUp() {
  if (!isDragging || !track.value) return
  isDragging = false
  track.value.style.cursor = 'grab'
  track.value.style.scrollSnapType = ''
  syncDots()
}

function syncDots() {
  if (!track.value) return
  const el = track.value
  const card = el.firstElementChild
  const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth
  current.value = Math.min(total - 1, Math.round(el.scrollLeft / step))
}

function goTo(i) {
  if (!track.value) return
  const card = track.value.children[i]
  if (card) track.value.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
  current.value = i
}

onBeforeUnmount(() => {
  isDragging = false
})
</script>

<template>
  <div class="brewing-root mt-14 md:mt-20">

    <!-- ── Header ── -->
    <div class="flex items-end justify-between px-1">
      <div>
        <p class="eyebrow !text-clay">What's Brewing</p>
        <p class="mt-2 text-xs uppercase tracking-[.16em] text-cream/35">
          Drag to experience some moments.
        </p>
      </div>
      <!-- Dot nav — desktop -->
      <div class="hidden items-center gap-2 sm:flex" role="group" aria-label="Slide position">
        <button
          v-for="(s, i) in slides"
          :key="s.id"
          type="button"
          :aria-label="`Go to ${s.tag}`"
          :class="['h-1.5 rounded-full transition-all duration-300', i === current ? 'w-6 bg-clay' : 'w-1.5 bg-cream/25 hover:bg-cream/50']"
          @click="goTo(i)"
        />
      </div>
    </div>

    <!-- ── Carousel track ── -->
    <div
      ref="track"
      class="brewing-track no-scrollbar -mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 md:-mx-10 md:px-10"
      role="region"
      aria-label="What's Brewing carousel"
      style="cursor: grab;"
      @mousedown="onPointerDown"
      @mousemove="onPointerMove"
      @mouseup="onPointerUp"
      @mouseleave="onPointerUp"
      @touchstart.passive="onPointerDown"
      @touchmove.passive="onPointerMove"
      @touchend="onPointerUp"
      @scroll.passive="syncDots"
    >
      <article
        v-for="(slide, i) in slides"
        :key="slide.id"
        class="brewing-card group relative flex-none snap-start overflow-hidden rounded-[2rem] bg-charcoal select-none"
        :aria-label="slide.tag"
      >
        <!-- Photo -->
        <div class="brewing-photo relative h-full w-full overflow-hidden">
          <img
            :src="slide.src"
            :alt="slide.alt"
            :style="{ objectPosition: slide.position }"
            class="brewing-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            draggable="false"
            loading="lazy"
          />
          <!-- Gradient overlay — strong at bottom, fades to mid -->
          <div class="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/30 to-transparent" />
        </div>

        <!-- Caption overlay -->
        <div class="absolute inset-x-0 bottom-0 p-6">
          <!-- Tag chip -->
          <span class="inline-block rounded-full border border-cream/20 bg-ink/40 px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-cream/70 backdrop-blur-sm">
            {{ slide.tag }}
          </span>
          <!-- Title — serif, with pre-wrap for newlines -->
          <h3
            class="display mt-3 whitespace-pre-line text-2xl leading-[1.0] tracking-[-0.03em] text-cream"
            style="text-shadow: 0 2px 12px rgba(18,14,10,.6);"
          >{{ slide.title }}</h3>
          <!-- Body -->
          <p class="mt-2.5 text-[13px] leading-[1.55] text-cream/65">{{ slide.body }}</p>
        </div>

        <!-- Slide index chip — top right -->
        <span
          class="absolute right-4 top-4 rounded-full bg-ink/40 px-2.5 py-1 text-[9px] font-bold tabular-nums tracking-[.12em] text-cream/50 backdrop-blur-sm"
          aria-hidden="true"
        >{{ String(i + 1).padStart(2, '0') }}/{{ String(total).padStart(2, '0') }}</span>
      </article>
    </div>

    <!-- ── Dot nav — mobile ── -->
    <div class="mt-5 flex justify-center gap-2 sm:hidden" role="group" aria-label="Slide position">
      <button
        v-for="(s, i) in slides"
        :key="s.id"
        type="button"
        :aria-label="`Go to ${s.tag}`"
        :class="['h-1.5 rounded-full transition-all duration-300', i === current ? 'w-6 bg-clay' : 'w-1.5 bg-cream/25']"
        @click="goTo(i)"
      />
    </div>

  </div>
</template>

<style scoped>
/* Card sizing — portrait aspect ratio, feels like a phone story */
.brewing-card {
  width: clamp(14rem, 72vw, 22rem);
  height: clamp(22rem, 70vw, 34rem);
}

/* Prevent text selection while dragging */
.brewing-track {
  user-select: none;
  -webkit-user-select: none;
}

/* Ensure the img fills the card fully */
.brewing-img {
  position: absolute;
  inset: 0;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .brewing-img {
    transition: none !important;
  }
}
</style>
