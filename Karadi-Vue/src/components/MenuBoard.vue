<script setup>
import { board, contact, menuImage } from '../data/site'
import BrewingScroll from './BrewingScroll.vue'
</script>

<template>
  <section id="menu" class="bg-ink px-6 py-20 md:px-10 md:py-28">
    <div class="mx-auto max-w-7xl">
      <!-- Featured card: photo left, the board right -->
      <div class="rounded-[2.5rem] bg-cream p-2.5 shadow-editorial-lg md:p-3">
        <div class="grid gap-2.5 lg:grid-cols-12 lg:gap-3">
          <div class="photo-frame h-72 rounded-[2rem] bg-ink sm:h-96 lg:col-span-5 lg:h-auto lg:min-h-[36rem]">
            <img :src="menuImage.src" :alt="menuImage.alt" :style="{ objectPosition: menuImage.position }" loading="lazy" />
          </div>

          <div class="flex flex-col p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <p class="eyebrow">04 / On the counter</p>
            <h2 class="display mt-4 text-5xl leading-[.92] tracking-[-.05em] text-ink md:text-6xl">
              What's usually<br /><i class="text-clay">brewing.</i>
            </h2>
            <p class="mt-5 max-w-md text-sm leading-6 text-muted">
              A rough guide to the counter — the everyday line-up shifts, so the current board in-store (or Instagram) always has the last word.
            </p>

            <ul class="mt-8 gap-x-10 border-t border-clay/25 pt-2 sm:columns-2" aria-label="Coffee board">
              <li
                v-for="item in board"
                :key="item.name"
                class="flex break-inside-avoid items-baseline gap-3 py-2.5"
              >
                <span class="text-[11px] font-bold uppercase tracking-[.14em] text-ink">{{ item.name }}</span>
                <span class="mb-1 min-w-4 flex-1 border-b border-dotted border-ink/25" aria-hidden="true"></span>
                <span class="text-sm tabular-nums text-body">{{ item.price ? `₹${item.price}` : '—' }}</span>
              </li>
            </ul>

            <div class="mt-auto pt-8">
              <a :href="contact.instagramUrl" target="_blank" rel="noreferrer" class="knob-pill knob-pill--dark w-fit">
                Find more Here
                <span class="knob"><i class="pi pi-arrow-up-right"></i></span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- What's Brewing — scrolling card marquee -->
      <BrewingScroll />
    </div>
  </section>
</template>
