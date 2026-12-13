<script setup>
import { computed, ref } from 'vue'
import HeroThumbs from './HeroThumbs.vue'
import { contact, counter, heroSlides } from '../data/site'

const props = defineProps({
  progress: { type: Number, default: 0 },
})

const active = ref(0)
const slide = computed(() => heroSlides[active.value])

/* Gentle parallax — kept small so the photo never reveals its edges */
const imageStyle = computed(() => ({
  transform: `translate3d(0, ${props.progress * 2.5}%, 0) scale(${1.06 + props.progress * 0.04})`,
}))

const contentStyle = computed(() => ({
  transform: `translate3d(0, ${props.progress * -40}px, 0)`,
  opacity: Math.max(1 - props.progress * 0.8, 0),
}))
</script>

<template>
  <section id="hero" class="relative bg-ink px-4 pb-6 pt-24 md:px-8 md:pb-8">
    <div
      class="absolute inset-0 opacity-[.14]"
      style="background-image: radial-gradient(rgb(var(--c-clay)) 1px, transparent 1px); background-size: 22px 22px"
    ></div>

    <div class="relative mx-auto grid max-w-7xl gap-8 lg:min-h-[calc(100vh-7rem)] lg:grid-cols-12 lg:gap-0">
      <!-- Left column: on mobile its blocks are interleaved with the photo panel via `order` -->
      <div
        class="relative z-20 text-cream max-lg:contents lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:py-6 lg:pr-6"
        :style="contentStyle"
      >
        <div class="px-2 max-lg:order-1 lg:px-0">
          <div class="eyebrow reveal !text-clay">ಕರಡಿ · करडी · HSR Layout, Bengaluru</div>
          <h1 class="display reveal mt-5 text-[clamp(3.1rem,5.6vw,5.8rem)] leading-[.88] tracking-[-.05em]">
            A warm den<br />for your <i class="text-clay">coffee</i><br />days.
          </h1>
        </div>

        <HeroThumbs
          v-model="active"
          :slides="heroSlides"
          class="reveal px-2 max-lg:order-3 lg:ml-auto lg:-mr-24 lg:px-0"
        />

        <div class="px-2 max-lg:order-4 lg:px-0">
          <p class="reveal max-w-sm text-sm leading-7 text-cream/75 md:text-base">
            Filter kaapi, cold brew and fresh bakes, poured out from a plant-filled corner of Sector 7 built for lingering.
          </p>
          <div class="reveal mt-8 flex flex-wrap items-center gap-4">
            <a href="#menu" class="clay-button">See the counter <i class="pi pi-arrow-right text-xs"></i></a>
            <a href="#story" class="ghost-button">Our story ↓</a>
          </div>
        </div>
      </div>

      <!-- Photo panel -->
      <div class="relative max-lg:order-2 lg:col-span-7">
        <div class="relative h-[26rem] overflow-hidden rounded-editorial-lg bg-charcoal sm:h-[32rem] lg:h-full">
          <div class="hero-image-element absolute inset-0" :style="imageStyle">
            <img
              v-for="(s, i) in heroSlides"
              :key="s.id"
              :src="s.src"
              :alt="s.alt"
              :aria-hidden="i !== active"
              :fetchpriority="i === 0 ? 'high' : undefined"
              :class="[
                'absolute inset-0 size-full object-cover transition-opacity duration-700',
                i === active ? 'opacity-100' : 'opacity-0',
              ]"
              :style="{ objectPosition: s.position }"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/25"></div>
        </div>

        <!-- Floating details -->
        <a
          :href="contact.instagramUrl"
          target="_blank"
          rel="noreferrer"
          class="knob-pill absolute right-4 top-4 md:right-5 md:top-5"
        >
          {{ contact.instagramHandle }}
          <span class="knob"><i class="pi pi-arrow-up-right"></i></span>
        </a>

        <div class="absolute right-4 top-[34%] hidden flex-col items-end gap-2.5 sm:flex md:right-6">
          <span class="chip chip--glass">{{ slide.label }}</span>
          <span class="chip chip--glass">Sector 7</span>
        </div>

        <div class="absolute inset-x-4 bottom-4 flex flex-wrap justify-end gap-2 md:inset-x-6 md:bottom-6 lg:left-auto lg:max-w-md">
          <a v-for="item in counter" :key="item.title" href="#menu" class="chip">{{ item.title }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
