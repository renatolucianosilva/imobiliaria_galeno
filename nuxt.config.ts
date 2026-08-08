// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],
  image:{
    provider: 'none'
  },
  nitro:{
    preset:'vercel-static'
  },
  app:{
    head:{
      htmlAttrs:{
        lang: 'pt-BR'
      },
      link:[
        { rel: 'icon', type: 'image/png', href: `${(process.env.NUXT_APP_BASE_URL || '/').replace(/\/$/, '')}/imagens/icone_fastcode.png` }
      ]
    }
  }
})