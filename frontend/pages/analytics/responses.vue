<template>
  <div class="bg-gray-50 min-h-screen">
    <header class="bg-gradient-to-r from-indigo-700 via-blue-600 to-purple-600 py-6 shadow-md">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-white">
            <h1 class="text-3xl font-extrabold tracking-tight">Réponses Détaillées</h1>
            <p class="text-blue-100 font-medium">Consultez et exportez chaque réponse individuellement</p>
          </div>
          <div class="flex items-center gap-3">
            <NuxtLink to="/analytics" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Dashboard
            </NuxtLink>
            <button @click="exportCsv" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-bold shadow-lg shadow-green-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Exporter CSV
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8 space-y-6">
      <!-- Filtres avancés -->
      <section class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-gray-800 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filtres avancés
          </h2>
          <button @click="resetFilters" class="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Réinitialiser
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Recherche texte -->
          <div class="lg:col-span-2">
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recherche</label>
            <input v-model="filters.search" type="text" placeholder="Email, notes, catégorie..." class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" @input="debouncedFetch" />
          </div>
          <!-- Période -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date début</label>
            <input v-model="filters.startDate" type="date" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Date fin</label>
            <input v-model="filters.endDate" type="date" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <!-- Catégorie -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Catégorie</label>
            <select v-model="filters.mainProductCategory" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Toutes</option>
              <option v-for="c in filterOptions.categories" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>
          <!-- Niche -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Niche</label>
            <select v-model="filters.specificNiche" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Toutes</option>
              <option v-for="n in filterOptions.niches" :key="n" :value="n">{{ n }}</option>
            </select>
          </div>
          <!-- Critère sélection -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Critère sélection</label>
            <select v-model="filters.criticalSelectionCriteria" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Tous</option>
              <option v-for="c in filterOptions.criteria" :key="c" :value="c">{{ c }}</option>
            </select>
          </div>
          <!-- Méthode recherche -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Méthode recherche</label>
            <select v-model="filters.preferredSearchMethod" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Toutes</option>
              <option v-for="m in filterOptions.searchMethods" :key="m" :value="m">{{ m }}</option>
            </select>
          </div>
          <!-- Critère fournisseur -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Critère fournisseur</label>
            <select v-model="filters.mostImportantSupplierCriteria" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
              <option value="">Tous</option>
              <option v-for="s in filterOptions.supplierCriteria" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <!-- Score min/max -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Score potentiel</label>
            <div class="flex gap-2 mt-1">
              <select v-model="filters.minScore" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="">Min</option>
                <option v-for="s in [0,1,2,3,4]" :key="s" :value="s">{{ s }}</option>
              </select>
              <select v-model="filters.maxScore" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="">Max</option>
                <option v-for="s in [0,1,2,3,4]" :key="s" :value="s">{{ s }}</option>
              </select>
            </div>
          </div>
          <!-- Tri -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Trier par</label>
            <div class="flex gap-2 mt-1">
              <select v-model="filters.sortBy" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="created_at">Date</option>
                <option value="main_product_category">Catégorie</option>
                <option value="specific_niche">Niche</option>
              </select>
              <select v-model="filters.sortOrder" class="w-20 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="desc">Desc</option>
                <option value="asc">Asc</option>
              </select>
            </div>
          </div>
        </div>

        <div class="mt-4 flex justify-end">
          <button @click="fetchResponses" class="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
            Appliquer les filtres
          </button>
        </div>
      </section>

      <!-- Résultats -->
      <div class="flex items-center justify-between">
        <p class="text-sm text-gray-500">
          <span class="font-bold text-gray-800">{{ meta.total }}</span> réponse(s) trouvée(s)
        </p>
        <div class="flex items-center gap-2 text-sm text-gray-500">
          <span>Page {{ meta.currentPage }} / {{ meta.lastPage || 1 }}</span>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex items-center justify-center py-16">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>

      <!-- Liste des réponses -->
      <div v-else-if="responses.length" class="space-y-4">
        <div v-for="r in responses" :key="r.id" class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
          <div class="p-6 cursor-pointer" @click="toggleDetail(r.id)">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg" :class="scoreClass(r)">
                  {{ getScore(r) }}/4
                </div>
                <div>
                  <p class="font-bold text-gray-800">{{ r.mainProductCategory }} — {{ r.specificNiche }}</p>
                  <p class="text-sm text-gray-500">{{ formatDate(r.createdAt) }} {{ r.email ? `· ${r.email}` : '' }}</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold" :class="scoreBadge(r)">
                  {{ scoreLabel(r) }}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 transition-transform" :class="{ 'rotate-180': expandedId === r.id }" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          <!-- Détail expansible -->
          <div v-if="expandedId === r.id" class="border-t border-gray-100 bg-gray-50/50 p-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <DetailItem label="Catégorie" :value="r.mainProductCategory" />
              <DetailItem label="Niche" :value="r.specificNiche" />
              <DetailItem label="Critère de sélection" :value="r.criticalSelectionCriteria" />
              <DetailItem label="Méthode de recherche" :value="r.preferredSearchMethod" />
              <DetailItem label="Critère fournisseur" :value="r.mostImportantSupplierCriteria" />
              <DetailItem label="Email" :value="r.email || '—'" />
            </div>

            <div>
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Validation du potentiel produit</p>
              <div class="flex flex-wrap gap-2">
                <PotentialBadge label="Marge élevée" :active="r.highMarginPotential" />
                <PotentialBadge label="Frais port gérables" :active="r.manageableShippingCosts" />
                <PotentialBadge label="Tendance actuelle" :active="r.followsCurrentTrend" />
                <PotentialBadge label="Concurrence acceptable" :active="r.acceptableCompetition" />
              </div>
            </div>

            <div v-if="r.sourcingPlatforms?.length">
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Plateformes de sourcing</p>
              <div class="flex flex-wrap gap-2">
                <span v-for="p in r.sourcingPlatforms" :key="p" class="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-bold">{{ p }}</span>
              </div>
            </div>

            <div v-if="r.notes">
              <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Notes</p>
              <p class="text-sm text-gray-600 bg-white p-3 rounded-lg border border-gray-100">{{ r.notes }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Vide -->
      <div v-else class="text-center py-16">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        <p class="text-gray-500 font-medium">Aucune réponse trouvée</p>
        <p class="text-gray-400 text-sm mt-1">Modifiez vos filtres ou attendez de nouvelles soumissions</p>
      </div>

      <!-- Pagination -->
      <div v-if="meta.lastPage > 1" class="flex items-center justify-center gap-2 pt-4">
        <button @click="goToPage(meta.currentPage - 1)" :disabled="meta.currentPage <= 1" class="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-all">
          Précédent
        </button>
        <template v-for="p in paginationPages" :key="p">
          <button v-if="p !== '...'" @click="goToPage(p)" class="w-10 h-10 rounded-lg text-sm font-bold transition-all" :class="p === meta.currentPage ? 'bg-blue-600 text-white shadow-md' : 'border border-gray-200 hover:bg-gray-50'">
            {{ p }}
          </button>
          <span v-else class="text-gray-400">...</span>
        </template>
        <button @click="goToPage(meta.currentPage + 1)" :disabled="meta.currentPage >= meta.lastPage" class="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-all">
          Suivant
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

const { $api } = useNuxtApp()

const loading = ref(false)
const responses = ref([])
const expandedId = ref(null)
const meta = reactive({ total: 0, perPage: 20, currentPage: 1, lastPage: 1 })
const filterOptions = reactive({ categories: [], niches: [], criteria: [], searchMethods: [], supplierCriteria: [] })

const filters = reactive({
  search: '',
  startDate: '',
  endDate: '',
  mainProductCategory: '',
  specificNiche: '',
  criticalSelectionCriteria: '',
  preferredSearchMethod: '',
  mostImportantSupplierCriteria: '',
  minScore: '',
  maxScore: '',
  sortBy: 'created_at',
  sortOrder: 'desc',
})

let debounceTimer = null
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => fetchResponses(), 400)
}

onMounted(() => {
  fetchFilterOptions()
  fetchResponses()
})

async function fetchFilterOptions() {
  try {
    const res = await $api('/analytics/filter-options')
    if (res.status === 'success') Object.assign(filterOptions, res.data)
  } catch {}
}

async function fetchResponses(page = 1) {
  loading.value = true
  try {
    const query = { ...filters, page, limit: 20 }
    // Remove empty values
    Object.keys(query).forEach((k) => { if (query[k] === '') delete query[k] })
    const res = await $api('/questionnaires', { query })
    if (res.status === 'success') {
      responses.value = res.data
      Object.assign(meta, res.meta)
    }
  } catch (err) {
    console.error('Erreur chargement réponses:', err)
  } finally {
    loading.value = false
  }
}

function goToPage(p) {
  if (p >= 1 && p <= meta.lastPage) fetchResponses(p)
}

function resetFilters() {
  Object.keys(filters).forEach((k) => {
    if (k === 'sortBy') filters[k] = 'created_at'
    else if (k === 'sortOrder') filters[k] = 'desc'
    else filters[k] = ''
  })
  fetchResponses()
}

function toggleDetail(id) {
  expandedId.value = expandedId.value === id ? null : id
}

function getScore(r) {
  return [r.highMarginPotential, r.manageableShippingCosts, r.followsCurrentTrend, r.acceptableCompetition].filter(Boolean).length
}

function scoreClass(r) {
  const s = getScore(r)
  if (s >= 3) return 'bg-green-100 text-green-700'
  if (s >= 2) return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

function scoreBadge(r) {
  const s = getScore(r)
  if (s >= 3) return 'bg-green-100 text-green-700'
  if (s >= 2) return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

function scoreLabel(r) {
  const s = getScore(r)
  if (s >= 3) return 'Potentiel élevé'
  if (s >= 2) return 'Potentiel moyen'
  return 'Potentiel faible'
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function exportCsv() {
  const query = { ...filters }
  Object.keys(query).forEach((k) => { if (query[k] === '') delete query[k] })
  const params = new URLSearchParams(query).toString()
  window.open(`/api/questionnaires/export/csv${params ? '?' + params : ''}`, '_blank')
}

const paginationPages = computed(() => {
  const pages = []
  const total = meta.lastPage
  const current = meta.currentPage
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push('...')
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i)
    if (current < total - 2) pages.push('...')
    pages.push(total)
  }
  return pages
})

// Sub-components
const DetailItem = defineComponent({
  props: { label: String, value: String },
  template: `<div><p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">{{ label }}</p><p class="text-sm font-medium text-gray-800 mt-0.5">{{ value }}</p></div>`
})

const PotentialBadge = defineComponent({
  props: { label: String, active: Boolean },
  template: `<span class="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1" :class="active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'">
    <svg v-if="active" xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
    {{ label }}
  </span>`
})
</script>
