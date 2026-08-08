<script setup lang="ts">

interface Imovel {
  nome: string
  tipo: 'Compra' | 'Aluguel'
  descricao: string
  fotos: string[]
}

interface Props {
  title: string
  imoveis: Imovel[]
}

defineProps<Props>()

</script>

<template>

  <section id="imoveis" class="px4 py-16 md:px-16">
    <UiSectionTitle :title="title"/>
    <div class="mx-auto mt-10 grid max-w5xl gap-6 md:grid-cols-3">
      <button
          v-for="(imovel, index) in imoveis"
          :key="index"
          type="button"
          class="overflow-hidden rounded-log border text-left transition hover:shadow-lg"
      >
        <div class="relative">
          <NuxtImg
              :src="imovel.fotos[0]"
              :alt="imovel.nome"
              width="400"
              height="300"
              class="h-56 w-full object-cover "
          />
          <span
              class="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white"
              :class="imovel.tipo === 'Compra' ? 'bg-blue-600' : 'bg-emerald-600'"
          >
              {{ imovel.tipo }}
            </span>
        </div>
        <div class="p-4">
          <p class="font-semibold">{{ imovel.nome }}</p>
          <p class="mt-1 text-sm text-gray-500">{{ imovel.descricao }}</p>
        </div>


      </button>
    </div>
  </section>

</template>

<style scoped>

</style>