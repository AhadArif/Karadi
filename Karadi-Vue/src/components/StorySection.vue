<script setup>
import { storyImage } from '../data/site'
</script>

<template>
  <section id="story" class="bg-cream px-6 pb-12 pt-24 md:px-10 md:pb-16 md:pt-32">
    <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-6">
        <p class="eyebrow">02 / The Karadi way</p>
        <h2 class="display mt-5 text-5xl leading-[.92] tracking-[-.05em] text-ink md:text-7xl">
          Slow mornings,<br /><i class="text-clay">bear</i> hugs<br />in a cup.
        </h2>

        <p class="mt-9 max-w-lg text-[15px] leading-7 text-body">
          Karadi — "bear" — is the name over the door and the spirit inside it: unhurried, a little playful, easy to sink into. Warm concrete, hanging greenery and a wall of Polaroids set the tone the moment you walk in from 14th Main.
        </p>

        <div class="mt-8 flex items-center gap-4">
          <span class="grid size-11 place-items-center rounded-full bg-clay text-cream">✦</span>
          <span class="text-xs uppercase tracking-[.16em] text-muted">Sector 7, HSR Layout</span>
        </div>
      </div>

      <div class="photo-frame soft-shadow h-[26rem] rounded-editorial-lg md:h-[34rem] lg:col-span-6">
        <img :src="storyImage.src" :alt="storyImage.alt" :style="{ objectPosition: storyImage.position }" loading="lazy" />
      </div>
    </div>
  </section>
</template>
