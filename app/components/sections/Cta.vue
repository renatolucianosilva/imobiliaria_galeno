<script setup lang="ts">

interface Props {
  title: string
  subTitle: string
  ctaText: string
  ctaLink?: string
}

withDefaults(defineProps<Props>(),
    {
      ctaLink:'#hero'
    })

</script>

<template>
  <section id="contato" class="bg-brand-dark px-4 py-16 text-center text-brand-cream md:px-16">
    <UiSectionTitle :title="title" />
    <p class="mx-auto mt-4 max-w-xl text-brand-muted md:text-lg">
      {{ subTitle }}
    </p>
    <a
        :href="ctaLink"
        class="mt-8 inline-block rounded-lg bg-brand-gold px-8 py-4 text-lg font-semibold text-brand-dark transition hover:bg-brand-gold-light"
    >
      {{ ctaText }}
    </a>
  </section>
</template>

<style scoped>

</style>