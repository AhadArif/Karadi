<script setup>
/* Three-thumbnail tray + dot indicator that drives the hero photo. */
defineProps({
  slides: { type: Array, required: true },
  modelValue: { type: Number, default: 0 },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="w-fit">
    <div
      class="no-scrollbar flex max-w-[calc(100vw-2rem)] gap-2 overflow-x-auto rounded-[1.7rem] border-2 border-ink bg-ink p-2 shadow-editorial-lg lg:max-w-none"
      role="group"
      aria-label="Choose a photo"
    >
      <button
        v-for="(slide, i) in slides"
        :key="slide.id"
        type="button"
        :aria-label="`Show photo: ${slide.label}`"
        :aria-pressed="i === modelValue"
        :class="[
          'size-[4.25rem] shrink-0 overflow-hidden rounded-[1.15rem] outline-none ring-2 ring-offset-2 ring-offset-ink transition duration-300 focus-visible:ring-cream md:size-[5.25rem]',
          i === modelValue ? 'ring-clay' : 'opacity-70 ring-transparent hover:opacity-100',
        ]"
        @click="$emit('update:modelValue', i)"
      >
        <img :src="slide.src" :alt="slide.alt" class="size-full object-cover" :style="{ objectPosition: slide.position }" loading="lazy" />
      </button>
    </div>

    <div class="mt-3 flex gap-1.5 pl-3" aria-hidden="true">
      <span
        v-for="(slide, i) in slides"
        :key="slide.id"
        :class="['h-1.5 rounded-full transition-all duration-300', i === modelValue ? 'w-6 bg-clay' : 'w-1.5 bg-cream/40']"
      ></span>
    </div>
  </div>
</template>
