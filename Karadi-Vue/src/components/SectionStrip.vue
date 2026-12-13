<script setup>
import { links } from '../data/site'

defineProps({
  active: { type: String, default: '' },
})
</script>

<template>
  <nav class="bg-ink px-6 py-5 md:px-10" aria-label="Sections">
    <div class="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
      <a
        v-for="link in links"
        :key="link.to"
        :href="link.to"
        :aria-current="active === link.id ? 'true' : undefined"
        :class="[
          'rounded-full py-3 text-center text-[11px] font-bold uppercase tracking-[.18em] transition-colors duration-300',
          active === link.id ? 'bg-clay text-paper' : 'bg-cream/90 text-ink hover:bg-clay hover:text-paper',
        ]"
      >{{ link.label }}</a>
    </div>
  </nav>
</template>
