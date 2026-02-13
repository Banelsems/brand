// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: true },
  compatibilityDate: '2026-02-08',
  
  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
  ],
  
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api',
    },
  },

  // Configuration du proxy pour l'API (dev uniquement)
  nitro: {
    devProxy: {
      '/api': {
        target: 'http://localhost:3333/api',
        changeOrigin: true,
      },
    },
  },
  
  // Configuration de l'application
  app: {
    baseURL: '/',
    head: {
      title: 'BrandSourcing - Questionnaire Fournisseur',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'Plateforme de gestion des questionnaires fournisseurs' }
      ]
    }
  },
  
  // Configuration de TailwindCSS
  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: '~/tailwind.config.js',
    exposeConfig: false,
    injectPosition: 0,
    viewer: true,
  },
  
  // Configuration des composants
  components: {
    dirs: [
      '~/components'
    ]
  },
  
  // Configuration des plugins
  plugins: [
    './plugins/api.js'
  ],
})
