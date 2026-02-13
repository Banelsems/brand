<template>
  <div class="max-w-5xl mx-auto px-4 py-12 bg-gray-50 min-h-screen">
    <div class="text-center mb-10">
      <h1 class="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">Questionnaire Fournisseur</h1>
      <p class="text-lg text-gray-600 max-w-2xl mx-auto">Complétez ce formulaire pour nous aider à mieux comprendre vos besoins en matière de sourcing et d'approvisionnement</p>
    </div>

    <!-- Chargement des questions -->
    <div v-if="loadingQuestions" class="flex flex-col items-center justify-center py-24">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      <p class="text-gray-500 mt-4">Chargement du formulaire...</p>
    </div>

    <form v-else @submit.prevent="submitForm" class="space-y-8">
      <!-- Indicateur de soumission -->
      <div v-if="isSubmitting" class="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
        <div class="bg-white p-8 rounded-xl shadow-2xl flex flex-col items-center transform transition-all duration-300 ease-in-out">
          <div class="relative">
            <div class="animate-spin rounded-full h-16 w-16 border-4 border-gray-200"></div>
            <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 absolute top-0 left-0"></div>
          </div>
          <p class="text-gray-800 font-medium mt-4 text-lg">Envoi en cours...</p>
          <p class="text-gray-500 text-sm mt-2">Veuillez patienter pendant le traitement de votre demande</p>
        </div>
      </div>

      <!-- Sections dynamiques -->
      <div v-for="(section, sIdx) in sections" :key="section.name"
           class="bg-white rounded-xl shadow-lg p-8 relative overflow-hidden"
           :class="sectionBorderClass(sIdx)">
        <div class="absolute top-0 right-0 w-40 h-40 rounded-full -mr-20 -mt-20 opacity-50" :class="sectionBgClass(sIdx)"></div>
        <div class="relative z-10">
          <div class="flex items-center mb-6">
            <div class="rounded-full w-10 h-10 flex items-center justify-center mr-4" :class="sectionIconClass(sIdx)">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="sIdx === 0" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path v-else-if="sIdx === 1" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800">{{ sIdx + 1 }}. {{ section.name }}</h2>
          </div>

          <div class="space-y-4">
            <div v-for="q in section.questions" :key="q.id">
              <!-- SELECT -->
              <div v-if="q.type === 'select'">
                <label :for="q.key" class="block text-sm font-medium text-gray-700 mb-1">
                  {{ q.label }} <span v-if="q.required" class="text-red-500">*</span>
                </label>
                <select
                  :id="q.key"
                  v-model="form[q.key]"
                  class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                  :class="{ 'border-red-500': errors[q.key] }"
                >
                  <option value="" disabled>Sélectionnez une option</option>
                  <option v-for="opt in q.options" :key="opt.id" :value="opt.value">{{ opt.label }}</option>
                </select>
                <p v-if="errors[q.key]" class="mt-1 text-sm text-red-600">{{ errors[q.key] }}</p>
              </div>

              <!-- RADIO -->
              <div v-else-if="q.type === 'radio'">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ q.label }} <span v-if="q.required" class="text-red-500">*</span>
                </label>
                <div class="space-y-2">
                  <div v-for="(opt, oIdx) in q.options" :key="opt.id" class="flex items-start">
                    <input type="radio" :id="q.key + oIdx" :value="opt.value" v-model="form[q.key]" class="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500" />
                    <label :for="q.key + oIdx" class="ml-2 block text-sm text-gray-700">{{ opt.label }}</label>
                  </div>
                </div>
                <p v-if="errors[q.key]" class="mt-1 text-sm text-red-600">{{ errors[q.key] }}</p>
              </div>

              <!-- CHECKBOX with options (multi-select like sourcingPlatforms) -->
              <div v-else-if="q.type === 'checkbox' && q.options && q.options.length > 0">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ q.label }} <span v-if="q.required" class="text-red-500">*</span>
                </label>
                <div class="space-y-2 bg-gray-50 p-4 rounded-md">
                  <div v-for="(opt, oIdx) in q.options" :key="opt.id" class="flex items-start">
                    <input type="checkbox" :id="q.key + oIdx" :value="opt.value" v-model="form[q.key]" class="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500" />
                    <label :for="q.key + oIdx" class="ml-2 block text-sm text-gray-700">{{ opt.label }}</label>
                  </div>
                </div>
                <p v-if="errors[q.key]" class="mt-1 text-sm text-red-600">{{ errors[q.key] }}</p>
              </div>

              <!-- CHECKBOX standalone (boolean toggle like highMarginPotential) -->
              <div v-else-if="q.type === 'checkbox' && (!q.options || q.options.length === 0)">
                <div class="flex items-start bg-gray-50 p-3 rounded-md">
                  <input type="checkbox" :id="q.key" v-model="form[q.key]" class="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500" />
                  <label :for="q.key" class="ml-2 block text-sm text-gray-700">{{ q.label }}</label>
                </div>
              </div>

              <!-- EMAIL -->
              <div v-else-if="q.type === 'email'">
                <label :for="q.key" class="block text-sm font-medium text-gray-700 mb-1">
                  {{ q.label }}
                </label>
                <input type="email" :id="q.key" v-model="form[q.key]" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50" placeholder="votre@email.com" />
                <p class="mt-1 text-xs text-gray-500">Laissez vide si vous ne souhaitez pas recevoir de résumé par email</p>
                <p v-if="errors[q.key]" class="mt-1 text-sm text-red-600">{{ errors[q.key] }}</p>
              </div>

              <!-- TEXTAREA -->
              <div v-else-if="q.type === 'textarea'">
                <label :for="q.key" class="block text-sm font-medium text-gray-700 mb-1">
                  {{ q.label }}
                </label>
                <textarea :id="q.key" v-model="form[q.key]" rows="3" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50" placeholder="Informations complémentaires..."></textarea>
              </div>

              <!-- TEXT -->
              <div v-else-if="q.type === 'text'">
                <label :for="q.key" class="block text-sm font-medium text-gray-700 mb-1">
                  {{ q.label }} <span v-if="q.required" class="text-red-500">*</span>
                </label>
                <input type="text" :id="q.key" v-model="form[q.key]" class="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring focus:ring-primary-200 focus:ring-opacity-50" />
                <p v-if="errors[q.key]" class="mt-1 text-sm text-red-600">{{ errors[q.key] }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bouton de soumission -->
      <div class="flex flex-col items-center mt-12">
        <button
          type="submit"
          class="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
          :disabled="isSubmitting"
        >
          <span class="relative z-10 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Soumettre le questionnaire</span>
          </span>
          <span class="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
        </button>
        <p class="text-gray-500 mt-4 text-sm">Vos données seront traitées conformément à notre politique de confidentialité</p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { z } from 'zod'

const toast = inject<any>('toast')
const { $api } = useNuxtApp()
const router = useRouter()

const loadingQuestions = ref(true)
const isSubmitting = ref(false)
const errors = reactive<Record<string, string>>({})
const allQuestions = ref<any[]>([])
const form = reactive<Record<string, any>>({})

// Section styling helpers — static classes so Tailwind can detect them
const sectionStyles = [
  { border: 'border-t-4 border-blue-600', bg: 'bg-blue-50', icon: 'bg-blue-600' },
  { border: 'border-t-4 border-green-600', bg: 'bg-green-50', icon: 'bg-green-600' },
  { border: 'border-t-4 border-purple-600', bg: 'bg-purple-50', icon: 'bg-purple-600' },
  { border: 'border-t-4 border-orange-600', bg: 'bg-orange-50', icon: 'bg-orange-600' },
  { border: 'border-t-4 border-teal-600', bg: 'bg-teal-50', icon: 'bg-teal-600' },
]
function sectionBorderClass(idx: number) { return sectionStyles[idx % sectionStyles.length]!.border }
function sectionBgClass(idx: number) { return sectionStyles[idx % sectionStyles.length]!.bg }
function sectionIconClass(idx: number) { return sectionStyles[idx % sectionStyles.length]!.icon }

// Group questions by section
const sections = computed(() => {
  const order = ['Informations Générales', 'Sélection des Produits', 'Sourcing et Fournisseurs']
  const grouped: Record<string, any[]> = {}
  for (const q of allQuestions.value) {
    if (!q.active) continue
    if (!grouped[q.section]) grouped[q.section] = []
    grouped[q.section]!.push(q)
  }
  // Sort sections by predefined order, then any extras
  const sortedKeys = order.filter((s) => grouped[s]).concat(Object.keys(grouped).filter((s) => !order.includes(s)))
  return sortedKeys.map((name) => ({
    name,
    questions: (grouped[name] || []).sort((a: any, b: any) => a.sortOrder - b.sortOrder),
  }))
})

// Load questions from API
onMounted(async () => {
  try {
    const res = await $api('/questions') as any
    if (res.status === 'success') {
      allQuestions.value = res.data
      // Initialize form fields based on question types
      for (const q of res.data) {
        if (!q.active) continue
        if (q.type === 'checkbox' && q.options && q.options.length > 0) {
          form[q.key] = []
        } else if (q.type === 'checkbox') {
          form[q.key] = false
        } else {
          form[q.key] = ''
        }
      }
    }
  } catch (err) {
    console.error('Erreur chargement questions:', err)
  } finally {
    loadingQuestions.value = false
  }
})

// Build Zod schema dynamically
function buildSchema() {
  const shape: Record<string, z.ZodTypeAny> = {}
  for (const q of allQuestions.value) {
    if (!q.active) continue
    if (q.type === 'checkbox' && q.options && q.options.length > 0) {
      shape[q.key] = q.required
        ? z.array(z.string()).min(1, `Veuillez sélectionner au moins une option`)
        : z.array(z.string())
    } else if (q.type === 'checkbox') {
      shape[q.key] = z.boolean()
    } else if (q.type === 'email') {
      shape[q.key] = z.string().email('Veuillez entrer une adresse email valide').optional().or(z.literal(''))
    } else if (q.type === 'textarea' || q.type === 'text') {
      shape[q.key] = q.required ? z.string().min(1, 'Ce champ est requis') : z.string().optional()
    } else {
      // select, radio
      shape[q.key] = q.required ? z.string().min(1, 'Veuillez sélectionner une option') : z.string().optional()
    }
  }
  return z.object(shape)
}

function clearErrors() {
  Object.keys(errors).forEach((key) => delete errors[key])
}

function validate(): boolean {
  clearErrors()
  const schema = buildSchema()
  const result = schema.safeParse(form)
  if (result.success) return true

  for (const issue of result.error.issues) {
    const field = issue.path[0] as string
    if (!errors[field]) {
      errors[field] = issue.message
    }
  }
  return false
}

async function submitForm() {
  if (!validate()) return

  try {
    isSubmitting.value = true

    await $api('/questionnaires', {
      method: 'POST',
      body: { ...form },
    })

    toast?.success('Succès !', 'Votre questionnaire a été soumis avec succès.')
    await router.push('/merci')
  } catch (error: any) {
    console.error('Erreur lors de la soumission:', error)

    if (error?.data?.status === 'error' && error?.data?.errors) {
      toast?.error('Erreur de validation', 'Veuillez corriger les erreurs dans le formulaire.')
    } else {
      toast?.error('Erreur', 'Une erreur est survenue lors de la soumission. Veuillez réessayer.')
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Styles spécifiques au composant si nécessaire */
</style>
