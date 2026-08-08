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

function fotoAnterior() {
  if (!imovelSelecionado.value) return
  fotoAtual.value = fotoAtual.value === 0
      ? imovelSelecionado.value.fotos.length - 1
      : fotoAtual.value - 1
}

function proximaFoto() {
  if (!imovelSelecionado.value) return
  fotoAtual.value = fotoAtual.value === imovelSelecionado.value.fotos.length - 1
      ? 0
      : fotoAtual.value + 1
}

</script>

<template>

  <section id="imoveis" class="bg-brand-charcoal px-4 py-16 text-brand-cream md:px-16">
    <UiSectionTitle :title="title"/>
    <div class="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
      <button
          v-for="(imovel, index) in imoveis"
          :key="index"
          type="button"
          @click="abrirImovel(index)"
          class="overflow-hidden rounded-lg bg-brand-card text-left transition hover:shadow-lg"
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
              class="absolute right-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-dark"
          >
              {{ imovel.tipo }}
            </span>
        </div>
        <div class="p-4">
          <p class="font-semibold text-brand-cream">{{ imovel.nome }}</p>
          <p class="mt-1 text-sm text-brand-muted">{{ imovel.descricao }}</p>
        </div>

      </button>
    </div>

    <Teleport to="body">
      <div
          v-if="imovelSelecionado"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          @click.self="fecharModal"
      >
        <div class="relative w-full max-w-2xl rounded-lg bg-brand-card p-4 text-brand-cream">

          <button
              type="button"
              class="absolute right-3 top-3 text-2xl text-brand-muted hover:text-brand-cream"
              @click="fecharModal"
          >
            ×
          </button>


          <div class="relative flex items-center justify-center">

            <button
                v-if="imovelSelecionado.fotos.length > 1"
                type="button"
                class="absolute left-2 rounded-full bg-brand-dark/70 px-3 py-2 text-xl text-brand-gold hover:bg-brand-dark"
                @click="fotoAnterior"
            >
              ‹
            </button>

            <NuxtImg
                :src="imovelSelecionado.fotos[fotoAtual]"
                :alt="imovelSelecionado.nome"
                class="mx-auto max-h-[70vh] w-full rounded object-contain"
            />


            <button
                v-if="imovelSelecionado.fotos.length > 1"
                type="button"
                class="absolute right-2 rounded-full bg-brand-dark/70 px-3 py-2 text-xl text-brand-gold hover:bg-brand-dark"
                @click="proximaFoto"
            >
              ›
            </button>
          </div>

          <p class="mt-4 text-center font-semibold text-brand-cream">
            {{ imovelSelecionado.nome }}
          </p>
        </div>
      </div>
    </Teleport>


  </section>

</template>

<style scoped>

</style>