<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-700 via-blue-600 to-purple-700 flex items-center justify-center px-4">
    <div class="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
      <div class="p-10 text-center">
        <div class="mx-auto mb-6 w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-green-600" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 10-1.414 1.414L9 13.414l4.707-4.707z" clip-rule="evenodd" />
          </svg>
        </div>
        <h1 class="text-3xl font-black text-gray-900 mb-3">Merci pour votre questionnaire !</h1>
        <p class="text-gray-600 mb-8">
          Nous avons bien reçu vos réponses. Un email de confirmation peut vous être envoyé si vous avez fourni votre adresse. 
          Nous vous contacterons prochainement pour les prochaines étapes.
        </p>
        <div class="flex items-center justify-center gap-3">
          <NuxtLink to="/" class="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition-colors">
            Retour à l’accueil
          </NuxtLink>
          <NuxtLink to="/analytics" class="px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-bold shadow-sm hover:bg-gray-50 transition-colors">
            Voir le tableau d’analyse
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
 </template>

<script setup>
</script>
