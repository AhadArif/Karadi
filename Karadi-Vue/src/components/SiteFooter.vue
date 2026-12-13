<script setup>
import { contact, links, logo } from '../data/site'
</script>

<template>
  <div class="bg-cream pt-6 md:pt-10">
    <footer id="visit" class="rounded-t-[2.5rem] bg-abyss px-4 pb-4 pt-8 text-cream/55 md:px-8 md:pb-8 md:pt-10">
      <div class="mx-auto max-w-7xl">
        <!-- Quick links -->
        <nav class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 text-[11px] font-bold uppercase tracking-[.2em] md:px-6" aria-label="Footer">
          <a v-for="link in links" :key="link.to" :href="link.to" class="transition-colors hover:text-clay">{{ link.label }}</a>
        </nav>

        <!-- Panel 1: invitation -->
        <div class="mt-8 flex flex-col gap-8 rounded-[2.5rem] bg-cream px-7 py-9 text-ink md:mt-10 md:flex-row md:items-center md:justify-between md:rounded-[3.5rem] md:px-12 md:py-10">
          <div>
            <p class="eyebrow">05 / Come by</p>
            <h2 class="display mt-4 text-4xl leading-[.95] tracking-[-.05em] md:text-6xl">
              There's always<br />room at <i class="text-clay">Karadi.</i>
            </h2>
          </div>
          <div class="flex flex-wrap gap-4">
            <a :href="contact.mapsUrl" target="_blank" rel="noreferrer" class="clay-button">
              Get directions <i class="pi pi-arrow-up-right"></i>
            </a>
            <a :href="contact.instagramUrl" target="_blank" rel="noreferrer" class="ghost-button !border-ink/25 !text-ink hover:!bg-ink/5">
              Follow along <i class="pi pi-arrow-up-right"></i>
            </a>
          </div>
        </div>

        <!-- Panel 1.5: Google rating tile -->
        <a
          :href="contact.googleReviewsUrl"
          target="_blank"
          rel="noreferrer"
          class="mt-3 flex items-center justify-between gap-4 rounded-[2rem] bg-cream px-7 py-4 text-sm text-ink transition-colors hover:bg-cream/95 md:mt-4 md:rounded-[2.5rem] md:px-12 md:py-5"
        >
          <span class="flex items-center gap-2.5 font-medium text-bark">
            <i class="pi pi-star-fill text-clay" aria-hidden="true"></i>
            <span><strong class="font-bold text-ink">{{ contact.googleRating }} ★</strong> on Google Reviews</span>
          </span>
          <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.15em] text-clay">
            Read reviews <i class="pi pi-arrow-up-right text-[10px]" aria-hidden="true"></i>
          </span>
        </a>

        <!-- Panel 2: details + wordmark -->
        <div class="mt-3 flex flex-col rounded-[2.5rem] bg-cream px-7 py-9 text-ink md:mt-4 md:rounded-[3.5rem] md:px-12 md:py-12">
          <div class="grid gap-8 text-sm leading-6 text-bark md:grid-cols-12">
            <p class="md:col-span-6"><b class="mr-2 block text-clay md:mb-1">Address</b>{{ contact.address }}</p>
            <p class="md:col-span-3"><b class="mr-2 block text-clay md:mb-1">Instagram</b>
              <a :href="contact.instagramUrl" target="_blank" rel="noreferrer" class="hover:text-clay">{{ contact.instagramHandle }}</a>
            </p>
            <div class="flex items-center gap-3 md:col-span-3 md:justify-end">
              <span class="brand-mark grid size-16 place-items-center overflow-hidden rounded-full">
                <img :src="logo" alt="Karadi Coffee mark" class="size-full object-contain" />
              </span>
            </div>
          </div>

          <p class="display mt-12 select-none text-[clamp(3.2rem,13vw,11rem)] leading-[.8] tracking-[-.06em] text-ink md:mt-16" aria-hidden="true">
            Karadi <i class="text-clay">Coffee</i>
          </p>

          <div class="mt-10 flex flex-col justify-between gap-3 border-t border-clay/25 pt-5 text-xs text-bark md:flex-row">
  <span>© 2026 Karadi Coffee · HSR Layout, Bengaluru</span>
  <div class="flex gap-4">
    <!-- <a href="https://www.juxaria.in" target="_blank" rel="noopener noreferrer" class="font-bold text-clay">By Juxaria</a> -->
  </div>
</div>
        </div>
      </div>
    </footer>
  </div>
</template>
