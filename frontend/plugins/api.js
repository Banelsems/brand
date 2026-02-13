// plugins/api.js
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const api = $fetch.create({
    baseURL: config.public.apiBase || '/api',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  })

  return {
    provide: {
      api,
    },
  }
})
