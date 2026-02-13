<template>
  <div class="bg-gray-50 min-h-screen">
    <header class="bg-gradient-to-r from-indigo-700 via-blue-600 to-purple-600 py-6 shadow-md">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-white">
            <h1 class="text-3xl font-extrabold tracking-tight">Gestion des Questions</h1>
            <p class="text-blue-100 font-medium">Ajoutez, modifiez ou supprimez les questions du formulaire</p>
          </div>
          <div class="flex items-center gap-3">
            <NuxtLink to="/analytics" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Dashboard
            </NuxtLink>
            <NuxtLink to="/analytics/responses" class="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              Réponses
            </NuxtLink>
            <button @click="openCreateDialog" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-bold shadow-lg shadow-green-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
              Nouvelle question
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8 space-y-6">
      <!-- Loading -->
      <div v-if="loading" class="flex items-center justify-center py-16">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>

      <!-- Questions par section -->
      <template v-else>
        <div v-for="section in sections" :key="section" class="space-y-3">
          <h2 class="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span class="w-3 h-3 rounded-full" :class="sectionColor(section)"></span>
            {{ section }}
            <span class="text-sm font-normal text-gray-400">({{ questionsBySection(section).length }})</span>
          </h2>

          <div class="space-y-2">
            <div v-for="q in questionsBySection(section)" :key="q.id"
                 class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md"
                 :class="{ 'opacity-50': !q.active }">
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <span class="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider" :class="typeBadge(q.type)">{{ q.type }}</span>
                  <span class="text-xs text-gray-400 font-mono">{{ q.key }}</span>
                  <span v-if="q.required" class="text-xs text-red-500 font-bold">requis</span>
                  <span v-if="!q.active" class="px-2 py-0.5 rounded text-xs font-bold bg-gray-200 text-gray-500">désactivé</span>
                </div>
                <p class="font-semibold text-gray-800 truncate">{{ q.label }}</p>
                <div v-if="q.options && q.options.length" class="flex flex-wrap gap-1 mt-2">
                  <span v-for="opt in q.options" :key="opt.id" class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{{ opt.label }}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button @click="toggleActive(q)" class="p-2 rounded-lg transition-all" :class="q.active ? 'text-green-600 hover:bg-green-50' : 'text-gray-400 hover:bg-gray-50'" :title="q.active ? 'Désactiver' : 'Activer'">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                </button>
                <button @click="openEditDialog(q)" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Modifier">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                </button>
                <button @click="confirmDelete(q)" class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Supprimer">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Vide -->
        <div v-if="!questions.length" class="text-center py-16">
          <p class="text-gray-500 font-medium">Aucune question trouvée</p>
          <button @click="openCreateDialog" class="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">Créer la première question</button>
        </div>
      </template>
    </main>

    <!-- Modal Créer/Modifier -->
    <div v-if="showDialog" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="showDialog = false">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-100">
          <h3 class="text-xl font-bold text-gray-800">{{ editingQuestion ? 'Modifier la question' : 'Nouvelle question' }}</h3>
        </div>
        <div class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Clé technique</label>
              <input v-model="formData.key" type="text" placeholder="ex: mainProductCategory" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" :disabled="!!editingQuestion" />
            </div>
            <div>
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Section</label>
              <select v-model="formData.section" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="Informations Générales">Informations Générales</option>
                <option value="Sélection des Produits">Sélection des Produits</option>
                <option value="Sourcing et Fournisseurs">Sourcing et Fournisseurs</option>
              </select>
            </div>
          </div>

          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Libellé de la question</label>
            <input v-model="formData.label" type="text" placeholder="ex: Catégorie principale de produits" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</label>
              <select v-model="formData.type" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500">
                <option value="select">Select (liste déroulante)</option>
                <option value="radio">Radio (choix unique)</option>
                <option value="checkbox">Checkbox (choix multiple)</option>
                <option value="text">Texte court</option>
                <option value="textarea">Texte long</option>
                <option value="email">Email</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Ordre</label>
              <input v-model.number="formData.sortOrder" type="number" min="0" class="w-full mt-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div class="flex items-end gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="formData.required" type="checkbox" class="rounded text-blue-600 focus:ring-blue-500" />
                <span class="text-sm font-medium text-gray-700">Requis</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="formData.active" type="checkbox" class="rounded text-green-600 focus:ring-green-500" />
                <span class="text-sm font-medium text-gray-700">Actif</span>
              </label>
            </div>
          </div>

          <!-- Options (pour select, radio, checkbox avec options) -->
          <div v-if="['select', 'radio'].includes(formData.type) || (formData.type === 'checkbox' && formData.key !== 'highMarginPotential' && formData.key !== 'manageableShippingCosts' && formData.key !== 'followsCurrentTrend' && formData.key !== 'acceptableCompetition')">
            <div class="flex items-center justify-between mb-2">
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Options de réponse</label>
              <button @click="addOption" class="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                Ajouter
              </button>
            </div>
            <div class="space-y-2">
              <div v-for="(opt, idx) in formData.options" :key="idx" class="flex items-center gap-2">
                <input v-model="opt.label" type="text" placeholder="Libellé" class="flex-1 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" @input="opt.value = opt.label" />
                <input v-model.number="opt.sortOrder" type="number" min="0" class="w-16 rounded-lg border-gray-200 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="#" />
                <button @click="removeOption(idx)" class="p-1 text-red-400 hover:text-red-600">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
          </div>

          <div v-if="formError" class="bg-red-50 text-red-700 p-3 rounded-lg text-sm font-medium">{{ formError }}</div>
        </div>
        <div class="p-6 border-t border-gray-100 flex justify-end gap-3">
          <button @click="showDialog = false" class="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all">Annuler</button>
          <button @click="saveQuestion" :disabled="saving" class="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2">
            <div v-if="saving" class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            {{ editingQuestion ? 'Enregistrer' : 'Créer' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Confirmation suppression -->
    <div v-if="showDeleteDialog" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="showDeleteDialog = false">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-800">Supprimer cette question ?</h3>
            <p class="text-sm text-gray-500">{{ deletingQuestion?.label }}</p>
          </div>
        </div>
        <p class="text-sm text-gray-600">Cette action est irréversible. Les options associées seront également supprimées.</p>
        <div class="flex justify-end gap-3">
          <button @click="showDeleteDialog = false" class="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Annuler</button>
          <button @click="deleteQuestion" :disabled="saving" class="px-6 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 disabled:opacity-50">Supprimer</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

const { $api } = useNuxtApp()

const loading = ref(false)
const saving = ref(false)
const questions = ref([])
const showDialog = ref(false)
const showDeleteDialog = ref(false)
const editingQuestion = ref(null)
const deletingQuestion = ref(null)
const formError = ref('')

const formData = reactive({
  key: '',
  label: '',
  section: 'Informations Générales',
  type: 'select',
  sortOrder: 0,
  required: true,
  active: true,
  options: [],
})

const sections = computed(() => {
  const order = ['Informations Générales', 'Sélection des Produits', 'Sourcing et Fournisseurs']
  const found = [...new Set(questions.value.map((q) => q.section))]
  return order.filter((s) => found.includes(s)).concat(found.filter((s) => !order.includes(s)))
})

function questionsBySection(section) {
  return questions.value.filter((q) => q.section === section).sort((a, b) => a.sortOrder - b.sortOrder)
}

function sectionColor(section) {
  if (section === 'Informations Générales') return 'bg-blue-600'
  if (section === 'Sélection des Produits') return 'bg-green-600'
  return 'bg-purple-600'
}

function typeBadge(type) {
  const map = {
    select: 'bg-blue-100 text-blue-700',
    radio: 'bg-orange-100 text-orange-700',
    checkbox: 'bg-green-100 text-green-700',
    text: 'bg-gray-100 text-gray-700',
    textarea: 'bg-gray-100 text-gray-700',
    email: 'bg-purple-100 text-purple-700',
  }
  return map[type] || 'bg-gray-100 text-gray-700'
}

onMounted(() => fetchQuestions())

async function fetchQuestions() {
  loading.value = true
  try {
    const res = await $api('/questions')
    if (res.status === 'success') questions.value = res.data
  } catch (err) {
    console.error('Erreur chargement questions:', err)
  } finally {
    loading.value = false
  }
}

function resetForm() {
  formData.key = ''
  formData.label = ''
  formData.section = 'Informations Générales'
  formData.type = 'select'
  formData.sortOrder = questions.value.length + 1
  formData.required = true
  formData.active = true
  formData.options = []
  formError.value = ''
}

function openCreateDialog() {
  editingQuestion.value = null
  resetForm()
  showDialog.value = true
}

function openEditDialog(q) {
  editingQuestion.value = q
  formData.key = q.key
  formData.label = q.label
  formData.section = q.section
  formData.type = q.type
  formData.sortOrder = q.sortOrder
  formData.required = !!q.required
  formData.active = !!q.active
  formData.options = (q.options || []).map((o) => ({ label: o.label, value: o.value, sortOrder: o.sortOrder }))
  formError.value = ''
  showDialog.value = true
}

function addOption() {
  formData.options.push({ label: '', value: '', sortOrder: formData.options.length })
}

function removeOption(idx) {
  formData.options.splice(idx, 1)
}

async function saveQuestion() {
  formError.value = ''
  if (!formData.key.trim()) { formError.value = 'La clé technique est requise'; return }
  if (!formData.label.trim()) { formError.value = 'Le libellé est requis'; return }

  saving.value = true
  try {
    const payload = {
      key: formData.key,
      label: formData.label,
      section: formData.section,
      type: formData.type,
      sortOrder: formData.sortOrder,
      required: formData.required,
      active: formData.active,
      options: formData.options.filter((o) => o.label.trim()),
    }

    if (editingQuestion.value) {
      await $api(`/questions/${editingQuestion.value.id}`, { method: 'PUT', body: payload })
    } else {
      await $api('/questions', { method: 'POST', body: payload })
    }

    showDialog.value = false
    await fetchQuestions()
  } catch (err) {
    formError.value = err?.data?.message || 'Erreur lors de la sauvegarde'
  } finally {
    saving.value = false
  }
}

function confirmDelete(q) {
  deletingQuestion.value = q
  showDeleteDialog.value = true
}

async function deleteQuestion() {
  if (!deletingQuestion.value) return
  saving.value = true
  try {
    await $api(`/questions/${deletingQuestion.value.id}`, { method: 'DELETE' })
    showDeleteDialog.value = false
    deletingQuestion.value = null
    await fetchQuestions()
  } catch (err) {
    console.error('Erreur suppression:', err)
  } finally {
    saving.value = false
  }
}

async function toggleActive(q) {
  try {
    await $api(`/questions/${q.id}`, { method: 'PUT', body: { active: !q.active } })
    await fetchQuestions()
  } catch (err) {
    console.error('Erreur toggle:', err)
  }
}
</script>
