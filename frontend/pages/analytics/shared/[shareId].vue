<template>
  <div class="bg-gray-50 min-h-screen py-12">
    <div class="container mx-auto px-4">
      <div v-if="loading" class="flex flex-col items-center justify-center py-24">
        <div class="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
        <p class="text-xl text-gray-600">Chargement de l'analyse partagée...</p>
      </div>
      
      <div v-else-if="analysis" class="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div class="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div class="flex justify-between items-start">
            <div>
              <h1 class="text-3xl font-bold mb-2">{{ analysis.name }}</h1>
              <p class="text-blue-100 opacity-90">{{ analysis.description }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm opacity-75">Partagé le {{ formatDate(analysis.createdAt) }}</p>
              <NuxtLink to="/analytics" class="inline-block mt-4 text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
                Voir toutes les analyses
              </NuxtLink>
            </div>
          </div>
        </div>
        
        <div class="p-8">
          <!-- Ici on réutilise la logique de visualisation de la page principale -->
          <div v-if="stats" class="space-y-12">
             <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-blue-50 p-6 rounded-xl border border-blue-100">
                  <p class="text-sm text-blue-600 font-medium">Réponses analysées</p>
                  <p class="text-3xl font-bold text-blue-900">{{ stats.total }}</p>
                </div>
                <div class="bg-green-50 p-6 rounded-xl border border-green-100">
                  <p class="text-sm text-green-600 font-medium">Score moyen global</p>
                  <p class="text-3xl font-bold text-green-900">{{ calculateAverageScore() }}/4</p>
                </div>
                <div class="bg-purple-50 p-6 rounded-xl border border-purple-100">
                  <p class="text-sm text-purple-600 font-medium">Potentiel élevé</p>
                  <p class="text-3xl font-bold text-purple-900">
                    {{ stats.potentialProducts.find(p => p.name === 'Potentiel élevé')?.count || 0 }}
                  </p>
                </div>
             </div>

             <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 class="font-bold text-gray-800 mb-4">Répartition par Catégorie</h3>
                  <div class="h-64">
                    <PieChart :chart-data="getCategoryData()" />
                  </div>
                </div>
                <div class="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 class="font-bold text-gray-800 mb-4">Potentiel Produits</h3>
                  <div class="h-64">
                    <DoughnutChart :chart-data="getPotentialData()" />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-24">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <p class="text-xl text-gray-600">Analyse introuvable ou lien expiré.</p>
        <NuxtLink to="/analytics" class="mt-8 inline-block text-blue-600 hover:underline">
          Retour au tableau de bord
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

const PieChart = defineAsyncComponent(() => import('~/components/charts/PieChart.vue'))
const DoughnutChart = defineAsyncComponent(() => import('~/components/charts/DoughnutChart.vue'))

const route = useRoute()
const { $api } = useNuxtApp()

const loading = ref(true)
const analysis = ref(null)
const stats = ref(null)

onMounted(async () => {
  try {
    const res = await $api(`/analytics/saved/${route.params.shareId}`)
    if (res.status === 'success') {
      analysis.value = res.data
      const statsRes = await $api('/analytics/stats', { query: res.data.config })
      stats.value = statsRes.data
    }
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
})

function formatDate(date) {
  return format(new Date(date), 'dd MMMM yyyy', { locale: fr })
}

function calculateAverageScore() {
  if (!stats.value || !stats.value.distributions) return 0
  const total = stats.value.total
  const sum = stats.value.distributions.reduce((acc, d) => acc + (d.score * d.count), 0)
  return (sum / total).toFixed(1)
}

function getCategoryData() {
  return {
    labels: stats.value.byCategory.map(c => c.name),
    datasets: [{
      data: stats.value.byCategory.map(c => c.count),
      backgroundColor: ['#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B']
    }]
  }
}

function getPotentialData() {
  return {
    labels: stats.value.potentialProducts.map(p => p.name),
    datasets: [{
      data: stats.value.potentialProducts.map(p => p.count),
      backgroundColor: ['#10B981', '#F59E0B', '#EF4444']
    }]
  }
}
</script>
