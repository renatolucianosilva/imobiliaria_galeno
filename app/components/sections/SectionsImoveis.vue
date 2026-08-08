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

const props = defineProps<Props>()

const imovelAberto = ref<number | null>(null)
const fotoAtual = ref(0)

function abrirImovel(index: number) {
  imovelAberto.value = index
  fotoAtual.value = 0
}

function fecharModal() {
  imovelAberto.value = null
}

const imovelSelecionado = computed(() => imovelAberto.value !== null ? props.imoveis[imovelAberto.value] : null)

</script>

<template>

  <section id="imoveis" class="px-4 py-16 md:px-16">
    <UiSectionTitle :title="title"/>
    <div class="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
      <button
          v-for="(imovel, index) in imoveis"
          :key="index"
          type="button"
          @click="abrirImovel(index)"
          class="overflow-hidden rounded-lg border text-left transition hover:shadow-lg"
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
        <Teleport to="body">
          <div
              v-if="imovelSelecionado"
              class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
              @click.self="fecharModal"
          >
            <div class="relative w-full max-w-2xl rounded-lg bg-white p-4">
              <button
                  type="button"
                  class="absolute right-3 top-3 text-2xl text-gray-500 hover:text-gray-800"
                  @click="fecharModal"
              >
                ×
              </button>

              <NuxtImg
                  :src="imovelSelecionado.fotos[fotoAtual]"
                  :alt="imovelSelecionado.nome"
                  class="mx-auto max-h-[70vh] w-full rounded object-contain"
              />

              <p class="mt-4 text-center font-semibold">
                {{ imovelSelecionado.nome }}
              </p>
            </div>
          </div>
        </Teleport>

      </button>
    </div>

  </section>

</template>

<style scoped>

</style>