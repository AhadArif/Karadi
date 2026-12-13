<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import { links, logo } from '../data/site'

defineProps({
  scrolled: { type: Boolean, default: false },
  active: { type: String, default: '' },
})

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
    <div
      :class="[
        'mx-auto flex h-[68px] max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 md:px-7',
        scrolled
          ? 'bg-cream/95 shadow-[0_12px_38px_rgba(27,23,18,.14)] backdrop-blur'
          : 'bg-cream/90 backdrop-blur-sm',
      ]"
    >
      <a href="#top" class="flex items-center gap-2.5">
        <span class="brand-mark grid size-11 place-items-center overflow-hidden rounded-full">
          <img :src="logo" alt="Karadi Coffee mark" class="size-full object-contain" />
        </span>
        <span class="text-[11px] font-bold leading-[.85] tracking-[.16em] text-ink">
          KARADI<br /><i class="font-display text-[15px] font-semibold not-italic tracking-normal">COFFEE</i>
        </span>
      </a>

      <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.to"
          :href="link.to"
          class="nav-link"
          :aria-current="active === link.id ? 'true' : undefined"
        >{{ link.label }}</a>
      </nav>

      <a href="#visit" class="clay-button hidden md:inline-flex">
        Find us <i class="pi pi-arrow-up-right text-xs"></i>
      </a>

      <Button
        class="!border-0 !bg-transparent !text-ink lg:!hidden"
        icon="pi pi-bars"
        text
        rounded
        aria-label="Open menu"
        @click="menuOpen = true"
      />
    </div>
  </header>

  <Drawer v-model:visible="menuOpen" position="right" class="!w-[min(88vw,370px)] !bg-cream !text-ink">
    <template #header><span class="font-display text-2xl">Karadi Coffee</span></template>
    <nav class="mt-8 flex flex-col gap-6">
      <a v-for="link in links" :key="link.to" :href="link.to" class="display text-3xl" @click="closeMenu">{{ link.label }}</a>
      <a href="#visit" class="clay-button mt-4 w-fit" @click="closeMenu">
        Plan a visit <i class="pi pi-arrow-up-right"></i>
      </a>
    </nav>
  </Drawer>
</template>
