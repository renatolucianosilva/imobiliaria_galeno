import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/app.vue',
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#171819',
        'brand-darker': '#111213',
        'brand-charcoal': '#242526',
        'brand-card': '#303132',
        'brand-gold': '#C9A15A',
        'brand-gold-light': '#E4C98A',
        'brand-gold-dark': '#8D6B35',
        'brand-cream': '#F3EFE7',
        'brand-muted': '#B8B5AF',
        'brand-muted-dark': '#777773',
        'brand-light': '#F5F3EF',
        'brand-text': '#555553',
        'brand-border': '#DDD8CE',
      },
    },
  },
}
