<script setup lang="ts">
useSeoMeta({
  title: 'Nome do Negócio — Proposta de valor em poucas palavras',
  description: 'Descrição curta e persuasiva da oferta, até uns 155 caracteres pra não cortar no Google.',
  ogTitle: 'Nome do Negócio — Proposta de valor em poucas palavras',
  ogDescription: 'Mesma descrição persuasiva, usada quando o link é compartilhado no WhatsApp/Facebook.',
  ogImage: 'https://media.istockphoto.com/id/1501103626/pt/foto/defocused-background-image-of-a-spacious-hallway-in-a-modern-office.jpg?s=612x612&w=0&k=20&c=sfd7Rf6Vjsx3Mx0PnaAA-iBPRBicW8raXj5xlVPzrUA=',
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
    descricao: 'Cassa 3 quartos, condominio fechado',
    fotos: [
      'https://i.pravatar.cc/600?img=11',
      'https://i.pravatar.cc/600?img=12',
      'https://i.pravatar.cc/600?img=13',
    ],
  },
  {
    nome: 'Apartamento Jerdim das Flores',
    tipo: 'Compra',
    descricao: 'Apt 2 quartos, 65m², varanda gourmet',
    fotos: [
      'https://i.pravatar.cc/600?img=21',
      'https://i.pravatar.cc/600?img=22'
    ],
  },
  {
    nome: 'Escritorio no Centro',
    tipo: 'Aluguel',
    descricao: 'Escritorio mobiliado, no centro da cidade',
    fotos:[
        'https://i.pravatar.cc/600?img=31',
        'https://i.pravatar.cc/600?img=32',
        'https://i.pravatar.cc/600?img=33',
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
        background-image="/imagens/hero_image.png"
        background-image-mobile="/imagens/hero_image_mobile.png"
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

    <SectionsProvaSocial
        title="Quem já confiou, aprova"
        :depoimentos="[
    { nome: 'Ana Costa', cargo: 'Dona, Salão Bella', foto: 'https://i.pravatar.cc/150?img=1', texto: 'Triplicamos os agendamentos em 2 semanas.', nota: 5 },
    { nome: 'Marcos Lima', cargo: 'Gestor de Tráfego', foto: 'https://i.pravatar.cc/150?img=2', texto: 'A LP converteu muito mais que a anterior.', nota: 5 },
    { nome: 'Julia Prado', cargo: 'Dona, Studio Fit', foto: 'https://i.pravatar.cc/150?img=3', texto: 'Carregamento rápido fez diferença nos anúncios.', nota: 4 },
  ]"
    />
    <SectionsAutoridade
        title="Por que confiar na gente?"
        descricao="Já ajudamos dezenas de negócios locais a transformar tráfego pago em clientes reais."
        :estatisticas="[
    { valor: '150+', label: 'Clientes atendidos' },
    { valor: '5 anos', label: 'De mercado' },
    { valor: '4.9/5', label: 'Avaliação média' },
  ]"
    />
    <SectionsFaq
        title="Perguntas Frequentes"
        :perguntas="[
    { pergunta: 'Quanto tempo leva pra ficar pronta?', resposta: 'Em média 3 a 5 dias úteis, dependendo do escopo.' },
    { pergunta: 'Preciso ter hospedagem própria?', resposta: 'Não, o deploy é feito na Vercel, com plano gratuito.' },
    { pergunta: 'A LP funciona bem no celular?', resposta: 'Sim, é construída mobile-first desde a base.' },
  ]"
    />
    <SectionsCta
        title="Pronto pra sua LP começar a converter?"
        sub-title="Fale agora e receba uma proposta personalizada pro seu negócio."
        cta-text="Falar no WhatsApp"
        cta-link="https://wa.me/5500000000000"
    />
    <UiFooter/>
  </div>
</template>
