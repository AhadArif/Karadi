<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import DenShowcase from './components/DenShowcase.vue'
import SectionStrip from './components/SectionStrip.vue'
import StorySection from './components/StorySection.vue'
import GalleryBento from './components/GalleryBento.vue'
import MenuBoard from './components/MenuBoard.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useScrollState } from './composables/useScrollState'
import { useActiveSection } from './composables/useActiveSection'
import { sectionIds } from './data/site'

const { scrolled, heroProgress } = useScrollState()
const active = useActiveSection(sectionIds)
</script>

<template>
  <SiteHeader :scrolled="scrolled" :active="active" />

  <main id="top" class="overflow-hidden">
    <HeroSection :progress="heroProgress" />
    <DenShowcase />
    <SectionStrip :active="active" />
    <StorySection />
    <GalleryBento />
    <MenuBoard />
  </main>

  <SiteFooter />
</template>
