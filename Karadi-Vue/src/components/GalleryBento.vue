<script setup>
import { contact, gallery } from '../data/site'
</script>

<template>
  <section id="gallery" class="bg-cream px-6 pb-24 pt-10 md:px-10 md:pb-32">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
      <!-- Label cell -->
      <div class="col-span-2 flex flex-col justify-center pb-4 lg:col-span-1 lg:pb-0 lg:pr-4">
        <p class="eyebrow">03 / Around the den</p>
        <h3 class="display mt-3 text-3xl leading-[.95] tracking-[-.04em] text-ink md:text-4xl">
          A few frames<br />from the <i class="text-clay">den.</i>
        </h3>
      </div>

      <!-- Tiles 1–3 -->
      <div v-for="(tile, i) in gallery.slice(0, 3)" :key="'a' + i" class="photo-frame !rounded-[1.5rem] aspect-[4/5]">
        <img :src="tile.src" :alt="tile.alt" :style="{ objectPosition: tile.position }" loading="lazy" />
      </div>

      <!-- Tiles 4–5 -->
      <div v-for="(tile, i) in gallery.slice(3, 5)" :key="'b' + i" class="photo-frame !rounded-[1.5rem] aspect-[4/5]">
        <img :src="tile.src" :alt="tile.alt" :style="{ objectPosition: tile.position }" loading="lazy" />
      </div>

      <!-- Instagram cell -->
      <div class="col-span-2 order-last flex flex-col justify-center pt-4 lg:order-none lg:col-span-1 lg:items-start lg:px-4 lg:pt-0">
        <p class="eyebrow">Follow along</p>
        <p class="display mt-3 text-2xl leading-tight text-ink md:text-3xl">{{ contact.instagramHandle }}</p>
        <a :href="contact.instagramUrl" target="_blank" rel="noreferrer" class="knob-pill knob-pill--dark mt-5 w-fit">
          Instagram
          <span class="knob"><i class="pi pi-arrow-up-right"></i></span>
        </a>
      </div>

      <!-- Tile 6 -->
      <div class="photo-frame !rounded-[1.5rem] aspect-[4/5]">
        <img :src="gallery[5].src" :alt="gallery[5].alt" :style="{ objectPosition: gallery[5].position }" loading="lazy" />
      </div>
    </div>
  </section>
</template>
