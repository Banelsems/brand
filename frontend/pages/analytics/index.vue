<template>
  <div class="bg-gray-50 min-h-screen">
    <!-- En-tête de la page -->
    <header class="bg-gradient-to-r from-indigo-700 via-blue-600 to-purple-600 py-6 shadow-md">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-white">
            <h1 class="text-3xl font-extrabold tracking-tight">Business Intel Dashboard</h1>
            <p class="text-blue-100 font-medium flex items-center gap-2">
              <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Analyse décisionnelle en temps réel
            </p>
          </div>
          <div class="flex items-center gap-3">
            <NuxtLink to="/analytics/responses" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Réponses
            </NuxtLink>
            <NuxtLink to="/analytics/questions" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              Questions
            </NuxtLink>
            <button @click="showSaveDialog = true" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
              </svg>
              Partager l'analyse
            </button>
            <div class="flex bg-white/10 rounded-lg p-1 border border-white/20">
              <button @click="exportToExcel" class="p-2 text-white hover:bg-white/10 rounded-md transition-all" title="Exporter en Excel">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
              <button @click="exportToPDF" class="p-2 text-white hover:bg-white/10 rounded-md transition-all" title="Exporter en PDF">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8 space-y-8">
      <!-- Moteur de requêtes / Templates -->
      <section class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-gray-800 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Templates d'Analyse
          </h2>
          <div class="flex gap-2">
            <button v-for="tpl in templates" :key="tpl.name" @click="applyTemplate(tpl)" 
                    class="text-xs font-medium px-3 py-1.5 rounded-full border transition-all"
                    :class="activeTemplate === tpl.name ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300'">
              {{ tpl.name }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Filtre de date -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Période d'analyse</label>
            <div class="flex gap-2">
              <input type="date" v-model="filters.startDate" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
              <input type="date" v-model="filters.endDate" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
          </div>

          <!-- Filtre de catégorie -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Catégorie</label>
            <select v-model="filters.mainProductCategory" class="w-full rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Toutes les catégories</option>
              <option v-for="c in filterOptions.categories" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>

          <!-- Filtre de niche -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Niche / Segment</label>
            <select v-model="filters.specificNiche" class="w-full rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Tous les segments</option>
              <option v-for="n in filterOptions.niches" :key="n" :value="n">{{ n }}</option>
            </select>
          </div>

          <!-- Filtre méthode recherche -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Méthode recherche</label>
            <select v-model="filters.preferredSearchMethod" class="w-full rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Toutes</option>
              <option v-for="m in filterOptions.searchMethods" :key="m" :value="m">{{ m }}</option>
            </select>
          </div>

          <!-- Filtre critère fournisseur -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Critère fournisseur</label>
            <select v-model="filters.mostImportantSupplierCriteria" class="w-full rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Tous</option>
              <option v-for="s in filterOptions.supplierCriteria" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>

          <!-- Filtre potentiel -->
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Potentiel</label>
            <select v-model="filters.hasPotential" class="w-full rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Tous</option>
              <option value="true">Élevé (≥3/4)</option>
              <option value="false">Standard (&lt;3/4)</option>
            </select>
          </div>

          <div class="flex items-end gap-2">
            <button @click="fetchStats" class="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
              Analyser
            </button>
            <button @click="resetFilters" class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-all" title="Réinitialiser">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <!-- Dashboard Grid -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-24">
        <div class="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
        <p class="text-xl text-gray-600">Calcul des indicateurs en cours...</p>
      </div>

      <div v-else-if="stats" id="dashboard-content" class="space-y-8">
        <!-- KPIs Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="kpi in kpis" :key="kpi.label" class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
            <div class="flex justify-between items-start mb-2">
              <div :class="`p-2 rounded-lg ${kpi.bgColor}`">
                <component :is="kpi.icon" class="h-6 w-6" :class="kpi.iconColor" />
              </div>
              <span class="text-xs font-bold text-gray-400">{{ kpi.trend }}</span>
            </div>
            <p class="text-sm font-medium text-gray-500">{{ kpi.label }}</p>
            <p class="text-2xl font-black text-gray-800">{{ kpi.value }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Charts Main Column -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Time Series -->
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
              <div class="flex justify-between items-center mb-6">
                <h3 class="font-bold text-gray-800">Tendances Temporelles</h3>
                <div class="flex gap-2">
                  <button class="text-xs bg-gray-50 px-2 py-1 rounded border">Mensuel</button>
                  <button class="text-xs text-gray-400 px-2 py-1 rounded">Hebdo</button>
                </div>
              </div>
              <div class="h-[300px]">
                <LineChart :chart-data="trendsChartData" />
              </div>
            </div>

            <!-- Correlations Scatter -->
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
              <h3 class="font-bold text-gray-800 mb-6">Corrélation : Volume vs Qualité (Score Moyen)</h3>
              <div class="h-[300px]">
                <ScatterChart :chart-data="correlationChartData" />
              </div>
            </div>

            <!-- Score Distribution -->
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 class="font-bold text-gray-800 mb-6 text-center">Répartition Précise des Scores (0-4)</h3>
              <div class="h-64">
                <BarChart :chart-data="scoreDistChartData" />
              </div>
            </div>
          </div>

          <!-- Sidebar Charts -->
          <div class="space-y-8">
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 class="font-bold text-gray-800 mb-6 text-center">Distribution des Scores</h3>
              <div class="h-64">
                <DoughnutChart :chart-data="potentialChartData" />
              </div>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 class="font-bold text-gray-800 mb-6">Top Sources</h3>
              <div class="h-64">
                <BarChart :chart-data="platformChartData" />
              </div>
            </div>
          </div>
        </div>

        <!-- Detailed Data Table -->
        <section class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div class="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 class="font-bold text-gray-800">Détails des Segments</h3>
            <button class="text-sm text-blue-600 font-semibold hover:underline">Voir tout</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-gray-50/50">
                <tr>
                  <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Segment</th>
                  <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Réponses</th>
                  <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Score Moyen</th>
                  <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Part de Marché</th>
                  <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Indice Potentiel</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                <tr v-for="item in segmentDetails" :key="item.name" class="hover:bg-gray-50/50 transition-colors">
                  <td class="px-6 py-4 font-bold text-gray-700">{{ item.name }}</td>
                  <td class="px-6 py-4 text-gray-600">{{ item.count }}</td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                      <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div class="h-full bg-blue-500" :style="`width: ${(item.avgScore / 4) * 100}%`"></div>
                      </div>
                      <span class="text-xs font-bold text-gray-500">{{ item.avgScore }}</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-gray-600">{{ ((item.count / stats.total) * 100).toFixed(1) }}%</td>
                  <td class="px-6 py-4">
                    <span :class="`px-2 py-1 rounded text-[10px] font-black uppercase ${item.avgScore > 3 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`">
                      {{ item.avgScore > 3 ? 'Stratégique' : 'Standard' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <!-- Save Analysis Dialog -->
      <div v-if="showSaveDialog" class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl transform transition-all scale-100">
          <h3 class="text-2xl font-black text-gray-800 mb-2">Partager cette analyse</h3>
          <p class="text-gray-500 text-sm mb-6">Enregistrez cette configuration pour y accéder plus tard via un lien unique.</p>
          
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Nom de l'analyse</label>
              <input v-model="saveConfig.name" type="text" class="w-full rounded-xl border-gray-200 focus:ring-blue-500" placeholder="Ex: Rapport Q1 - Électronique" />
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Description</label>
              <textarea v-model="saveConfig.description" rows="3" class="w-full rounded-xl border-gray-200 focus:ring-blue-500" placeholder="Analyse approfondie du segment..."></textarea>
            </div>
          </div>

          <div class="flex gap-3 mt-8">
            <button @click="showSaveDialog = false" class="flex-1 px-4 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl transition-all">Annuler</button>
            <button @click="saveAnalysis" class="flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
              Générer le lien
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, defineAsyncComponent, inject } from 'vue'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import html2canvas from 'html2canvas'

import { ChartBarIcon, StarIcon, LightBulbIcon, ClockIcon } from '@heroicons/vue/24/outline'

// Components
const LineChart = defineAsyncComponent(() => import('~/components/charts/LineChart.vue'))
const BarChart = defineAsyncComponent(() => import('~/components/charts/BarChart.vue'))
const PieChart = defineAsyncComponent(() => import('~/components/charts/PieChart.vue'))
const DoughnutChart = defineAsyncComponent(() => import('~/components/charts/DoughnutChart.vue'))
const ScatterChart = defineAsyncComponent(() => import('~/components/charts/ScatterChart.vue'))

// State
const loading = ref(false)
const stats = ref(null)
const filterOptions = reactive({ categories: [], niches: [], criteria: [], searchMethods: [], supplierCriteria: [] })
const filters = reactive({ startDate: '', endDate: '', mainProductCategory: '', specificNiche: '', preferredSearchMethod: '', mostImportantSupplierCriteria: '', hasPotential: '' })
const activeTemplate = ref('')
const showSaveDialog = ref(false)
const saveConfig = reactive({ name: '', description: '' })

const { $api } = useNuxtApp()
const toast = inject('toast')

// Templates definitions
const templates = [
  { name: 'Vue Globale', filters: { mainProductCategory: '', specificNiche: '' } },
  { name: 'Top Potentiel', filters: { hasPotential: 'true' } },
  { name: 'Dernier Mois', filters: { startDate: format(new Date().setDate(new Date().getDate() - 30), 'yyyy-MM-dd') } }
]

onMounted(() => {
  fetchFilterOptions()
  fetchStats()
})

async function fetchFilterOptions() {
  const res = await $api('/analytics/filter-options')
  if (res.status === 'success') Object.assign(filterOptions, res.data)
}

async function fetchStats() {
  loading.value = true
  try {
    const res = await $api('/analytics/stats', { query: filters })
    if (res.status === 'success') stats.value = res.data
  } catch (err) {
    toast.error('Erreur', 'Impossible de charger les données')
  } finally {
    loading.value = false
  }
}

function applyTemplate(tpl) {
  activeTemplate.value = tpl.name
  Object.assign(filters, tpl.filters)
  fetchStats()
}

function resetFilters() {
  activeTemplate.value = ''
  Object.keys(filters).forEach(k => filters[k] = '')
  fetchStats()
}

// KPIs computation
const kpis = computed(() => {
  if (!stats.value) return []
  return [
    { label: 'Réponses Total', value: stats.value.total, trend: '+12%', bgColor: 'bg-blue-50', iconColor: 'text-blue-600', icon: ChartBarIcon },
    { label: 'Score Moyen', value: calculateAverageScore(), trend: '+0.4', bgColor: 'bg-green-50', iconColor: 'text-green-600', icon: StarIcon },
    { label: 'Taux de Potentiel', value: calculatePotentialRate(), trend: 'Stable', bgColor: 'bg-purple-50', iconColor: 'text-purple-600', icon: LightBulbIcon },
    { label: 'Délai Sourcing', value: '4.2j', trend: '-0.5j', bgColor: 'bg-orange-50', iconColor: 'text-orange-600', icon: ClockIcon }
  ]
})

function calculateAverageScore() {
  const sum = stats.value.distributions.reduce((acc, d) => acc + (d.score * d.count), 0)
  return (sum / stats.value.total).toFixed(1)
}

function calculatePotentialRate() {
  const high = stats.value.potentialProducts.find(p => p.name === 'Potentiel élevé')?.count || 0
  return ((high / stats.value.total) * 100).toFixed(0) + '%'
}

const segmentDetails = computed(() => stats.value?.correlations || [])

// Chart Data Computations
const trendsChartData = computed(() => {
  const sorted = [...stats.value.trendsOverTime].sort((a, b) => a.date.localeCompare(b.date))
  return {
    labels: sorted.map(i => format(new Date(i.date + '-01'), 'MMM yy', { locale: fr })),
    datasets: [{
      label: 'Volume',
      data: sorted.map(i => i.count),
      borderColor: '#3B82F6',
      backgroundColor: 'rgba(59, 130, 246, 0.05)',
      fill: true,
      tension: 0.4
    }]
  }
})

const correlationChartData = computed(() => ({
  datasets: [{
    label: 'Catégories',
    data: stats.value.correlations.map(c => ({ x: c.count, y: c.avgScore })),
    backgroundColor: '#3B82F6',
    pointRadius: 8,
    pointHoverRadius: 10
  }]
}))

const potentialChartData = computed(() => ({
  labels: stats.value.potentialProducts.map(p => p.name),
  datasets: [{
    data: stats.value.potentialProducts.map(p => p.count),
    backgroundColor: ['#10B981', '#F59E0B', '#EF4444']
  }]
}))

const platformChartData = computed(() => ({
  labels: stats.value.sourcingPlatforms.map(p => p.name),
  datasets: [{
    label: 'Utilisation',
    data: stats.value.sourcingPlatforms.map(p => p.count),
    backgroundColor: '#8B5CF6'
  }]
}))

const scoreDistChartData = computed(() => ({
  labels: stats.value.distributions.map(d => `Score ${d.score}`),
  datasets: [{
    label: 'Nombre de réponses',
    data: stats.value.distributions.map(d => d.count),
    backgroundColor: '#3B82F6'
  }]
}))

// Exports
async function exportToExcel() {
  const ws = XLSX.utils.json_to_sheet(stats.value.correlations)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Détails Segments")
  XLSX.writeFile(wb, "Rapport_BrandSourcing.xlsx")
}

async function exportToPDF() {
  const doc = new jsPDF()
  doc.text("Rapport d'Analyse BrandSourcing", 20, 20)
  autoTable(doc, {
    head: [['Segment', 'Volume', 'Score Moyen']],
    body: stats.value.correlations.map(c => [c.name, c.count, c.avgScore]),
    startY: 30
  })
  doc.save("Rapport_BrandSourcing.pdf")
}

async function saveAnalysis() {
  try {
    const res = await $api('/analytics/save', {
      method: 'POST',
      body: { ...saveConfig, config: filters }
    })
    if (res.status === 'success') {
      const shareUrl = `${window.location.origin}/analytics/shared/${res.data.shareId}`
      await navigator.clipboard.writeText(shareUrl)
      toast.success('Succès !', 'Lien copié dans le presse-papier')
      showSaveDialog.value = false
    }
  } catch (err) {
    toast.error('Erreur', 'Impossible de générer le lien')
  }
}
</script>

<style scoped>
#dashboard-content {
  animation: fadeIn 0.5s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
