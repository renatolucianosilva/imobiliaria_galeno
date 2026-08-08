<script setup lang="ts">
interface Props {
  title: string
  nome: string
  creci: string
  foto: string
  descricao: string
}

defineProps<Props>()
</script>

<template>
  <section id="autoridade" class="bg-brand-dark px-4 py-16 text-brand-cream md:px-16">

    <UiSectionTitle :title="title"/>
    <div class="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-8 text-center md:flex-row md:text-left">

      <NuxtImg
          :src="foto"
          :alt="nome"
          width="500"
          height="667"
          class="mx-auto aspect-[3/4] w-full max-w-sm rounded-2xl object-cover shadow-lg"
      />

      <div>
        <p class="text-2xl font-bold text-brand-gold-light md:text-3xl">{{ nome }}</p>
        <p class="mt-1 text-sm font-medium text-brand-gold">CRECI {{ creci }}</p>
        <div class="mx-auto my-4 h-px w-16 bg-brand-gold md:mx-0" />
        <p class="text-brand-muted">{{ descricao }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
</style>


<style scoped>
</style>