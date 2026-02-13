<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-gradient-to-r from-blue-600 to-purple-600 py-6">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-3xl font-extrabold text-white tracking-tight">BrandSourcing</h1>
        <p class="text-blue-100 mt-1">Plateforme de gestion des fournisseurs</p>
      </div>
    </header>

    <main class="flex-1">
      <QuestionnaireForm />
    </main>

    <footer class="bg-gray-800 text-gray-400 py-6 mt-16">
      <div class="container mx-auto px-4 text-center text-sm">
        <p>&copy; 2026 BrandSourcing. Tous droits réservés. Réalisé par <a :href="`https://wa.me/2290162843585?text=${encodeURIComponent('Cc, j\'ai trouvé votre contact dans le footer du site ' + (typeof window !== 'undefined' ? window.location.href : ''))}`" target="_blank" class="text-blue-400 hover:text-blue-300">Banelsem's</a></p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import QuestionnaireForm from '~/components/QuestionnaireForm.vue'
</script>
