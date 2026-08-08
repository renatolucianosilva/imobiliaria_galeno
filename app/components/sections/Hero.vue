<script setup lang="ts">
const img = useImage()

interface Props {
  title: string
  subTitle: string
  ctaText: string
  ctaLink?: string
  backgroundImage: string
  backgroundImageMobile?: string
}

withDefaults(defineProps<Props>(), {
  ctaLink: '#contato'
})
</script>

<template>
  <section id="hero"
  class="flex flex-col items-center overflow-hidden bg-brand-dark
  px-4 text-center md:text-left">
    <picture class="block w-full">
      <source
          v-if="backgroundImageMobile"
          media="(max-width: 767px)"
          :srcset="img(backgroundImageMobile, { width: 800 })"
      >
      <img
          :src="img(backgroundImage, { width: 1600 })"
          alt=""
          class="aspect-[864/1821] w-full object-cover md:aspect-[3/2]"
          fetchpriority="high"
      >
    </picture>
    <div v-if="title || subTitle" class="max-w-xl pt-8">
      <h1 v-if="title" class="text-3xl font-bold leading-tight text-brand-cream md:text-5xl">
      {{ title }}
      </h1>
      <p v-if="subTitle" class="mt-4 text-lg text-brand-muted md:text-xl">
        {{ subTitle }}
      </p>
    </div>
    <a
        :href="ctaLink"
        class="my-8 inline-block rounded-lg
        bg-brand-gold px-8 py-4 text-lg font-semibold text-brand-dark
        transition hover:bg-brand-gold-light"
    >
      {{ ctaText }}
    </a>
  </section>

</template>

<style scoped>

</style>