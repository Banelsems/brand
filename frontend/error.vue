<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
    <div class="text-center">
      <h1 class="text-9xl font-black text-blue-600 opacity-20">404</h1>
      <div class="relative -mt-20">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Page introuvable</h2>
        <p class="text-gray-600 mb-8 max-w-md mx-auto">
          Désolé, la page que vous recherchez semble introuvable ou a été déplacée.
        </p>
        <div class="flex justify-center gap-4">
          <button @click="handleError" class="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
            Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  error: Object
})

const handleError = () => clearError({ redirect: '/' })
</script>
