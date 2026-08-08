<script setup lang="ts">
const { app } = useRuntimeConfig()
const asset = (path: string) => app.baseURL.replace(/\/$/, '') + path

useSeoMeta({
  title: 'Galeno Corretor — Compre, Venda e Alugue seu Imóvel com Segurança',
  description: 'Encontre o lar ideal para sua família ou faça o melhor negócio ao vender e alugar seu imóvel. Atendimento especializado e assessoria completa.',
  ogTitle: 'Galeno Corretor — Compre, Venda e Alugue seu Imóvel com Segurança',
  ogDescription: 'Encontre o lar ideal para sua família ou faça o melhor negócio ao vender e alugar seu imóvel. Atendimento especializado e assessoria completa.',
  ogImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
  twitterCard: 'summary_large_image',
})

interface Imovel {
  nome: string
  tipo: 'Compra' | 'Aluguel'
  descricao: string
  fotos: string[]
}

const imoveis: Imovel [] = [
  {
    nome: 'Residencial Vista Verde',
    tipo: 'Compra',
    descricao: 'Casa alto padrão.',
    fotos: [
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/40/20/41/76/1200x1200/6938498745.jpg?isFirstImage=true',
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/40/20/41/76/1200x1200/6938498741.jpg',
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/40/20/41/76/1200x1200/6938498738.jpg',
        'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/40/20/41/76/1200x1200/6938498731.jpg'
    ],
  },
  {
    nome: 'Apartamento Jardim das Flores',
    tipo: 'Compra',
    descricao: 'Apt 2 quartos, 65m², varanda gourmet',
    fotos: [
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/15/34/94/18/1200x1200/5766313353.jpg?isFirstImage=true',
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/15/34/94/18/1200x1200/5766313354.jpg',
      'https://imgbr.imovelwebcdn.com/avisos/resize/2/30/15/34/94/18/1200x1200/5766313377.jpg'
    ],
  },
  {
    nome: 'Escritorio no Centro',
    tipo: 'Aluguel',
    descricao: 'Escritorio mobiliado, no centro da cidade',
    fotos: [
      'https://evc.work/assets/uploads/photo-57.jpg',
      'https://evc.work/assets/uploads/photo-58.jpg',
      'https://evc.work/assets/uploads/photo-82.jpg',
    ]
  }
]
</script>
<template>
  <div>
    <SectionsHero
        title=""
        sub-title=""
        cta-text="Quero encontrar meu imóvel!"
        :background-image="asset('/imagens/hero_image.png')"
        :background-image-mobile="asset('/imagens/hero_image_mobile.png')"
    />
    <SectionsProblema
        title="Cansado de perder oportunidades no mercado imobiliário?"
        :items="[
          'Seu imóvel está anunciado mas não gera visitas?',
          'Busca o lar ideal, mas perde tempo com sites desatualizados?',
          'Processo de venda ou locação lento e cheio de burocracia?'
      ]"
    />
    <SectionsSolucao
        title="A solução completa para o seu negócio imobiliário"
        :pilares="[
          { icone: '🔑', titulo: 'Compra & Venda', descricao: 'Anúncios de alto impacto que conectam proprietários a compradores qualificados' },
          { icone: '🏠', titulo: 'Locação Ágil', descricao: 'Processo simplificado e seguro para proprietários e inquilinos' },
          { icone: '🚀', titulo: 'Gestão Imobiliária', descricao: 'Atendimento especializado para transformar seu patrimônio em renda ou lar' },
      ]"
    />

    <SectionsImoveis
        title="Nossos Imóveis"
        :imoveis="imoveis"
    />
    <SectionsAutoridade
        title="Conheça seu corretor."
        nome="Rômulo Cordeiro Galeno"
        creci="CRECI - 0125554"
        :foto="asset('/imagens/imagem_pessoal.png')"
        descricao="Conectando pessoas ao imóvel certo, com atendimento próximo e transparente do início ao fim."

    />
    <SectionsFaq
        title="Perguntas Frequentes"
        :perguntas="[
          { pergunta: 'Como faço para colocar meu imóvel para vender, alugar ou avaliar?', resposta: 'Basta clicar no botão do WhatsApp e falar diretamente com nossa equipe. Realizamos uma avaliação sem compromisso.' },
          { pergunta: 'Vocês cuidam de toda a documentação da compra e venda?', resposta: 'Sim, oferecemos assessoria jurídica completa para garantir segurança em todas as etapas do contrato.' },
          { pergunta: 'Como funcionam as visitas aos imóveis?', resposta: 'Você pode agendar presencialmente com um corretor ou solicitar um tour virtual guiado de forma rápida e prática.' },
      ]"
    />
    <SectionsCta
        title="Pronto para fazer o melhor negócio imobiliário?"
        sub-title="Fale agora com nossa equipe para comprar, vender ou alugar com total segurança."
        cta-text="Falar no WhatsApp"
        cta-link="https://wa.me/5500000000000"
    />
    <UiFooter/>
  </div>
</template>
