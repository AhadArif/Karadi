<script setup>
import { ref } from 'vue'
import { contact, denCards } from '../data/site'

const scroller = ref(null)
const current = ref(0)

/* Mobile: the cards become a swipe row; keep the dots in sync */
function syncDots() {
  const el = scroller.value
  if (!el) return
  const card = el.firstElementChild
  const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth
  current.value = Math.min(denCards.length - 1, Math.round(el.scrollLeft / step))
}

function goTo(i) {
  const el = scroller.value
  if (!el) return
  const card = el.children[i]
  if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
}
</script>

<template>
  <section id="den" class="bg-paper px-6 py-20 md:px-10 md:py-28">
    <div class="mx-auto max-w-7xl">
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-6">
          <p class="eyebrow">01 / The den</p>
          <h2 class="display mt-5 text-5xl leading-[.92] tracking-[-.05em] text-ink md:text-7xl">
            Built for<br /><i class="text-clay">lingering.</i>
          </h2>
        </div>

        <div class="flex flex-col gap-7 lg:col-span-6 lg:pl-10">
          <p class="max-w-md text-sm leading-7 text-muted">
            Arched windows open the whole front onto 14th Main, backlit signage in Kannada and English marks the door, and inside, hanging plants and a brick wall lined with Polaroids give the room its warmth after dark.
          </p>
          <a :href="contact.mapsUrl" target="_blank" rel="noreferrer" class="knob-pill knob-pill--dark w-fit">
            Get directions
            <span class="knob"><i class="pi pi-arrow-up-right"></i></span>
          </a>
        </div>
      </div>

      <!-- Cards: staggered heights on desktop, swipe row on mobile -->
      <div
        ref="scroller"
        class="no-scrollbar -mx-6 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:-mx-10 md:px-10 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:items-end lg:gap-5 lg:overflow-visible lg:px-0"
        @scroll.passive="syncDots"
      >
        <article
          v-for="card in denCards"
          :key="card.title"
          :class="['photo-frame group h-[26rem] min-w-[78%] snap-start bg-charcoal sm:min-w-[46%] lg:min-w-0', card.height]"
        >
          <img :src="card.src" :alt="card.alt" :style="{ objectPosition: card.position }" loading="lazy" />
          <div class="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-[1.4rem] bg-ink/60 p-3 pl-5 text-cream backdrop-blur-md">
            <div>
              <h3 class="display text-lg leading-tight">{{ card.title }}</h3>
              <p class="mt-0.5 text-xs text-cream/70">{{ card.note }}</p>
            </div>
            <a :href="card.to" class="circle-btn" :aria-label="`Go to ${card.title}`"><i class="pi pi-arrow-up-right"></i></a>
          </div>
        </article>
      </div>

      <div class="mt-6 flex justify-end gap-2 lg:hidden" role="group" aria-label="Card position">
        <button
          v-for="(card, i) in denCards"
          :key="card.title"
          type="button"
          :aria-label="`Show ${card.title}`"
          :class="['size-2.5 rounded-full transition', i === current ? 'bg-clay' : 'bg-ink/25']"
          @click="goTo(i)"
        ></button>
      </div>
    </div>
  </section>
</template>
