<template>
  <div>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'

// Enregistrer les composants nécessaires pour le graphique à barres
Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

// Props pour les données du graphique
const props = defineProps({
  chartData: {
    type: Object,
    required: true
  },
  options: {
    type: Object,
    default: () => ({})
  }
})

// Référence au canvas
const chartCanvas = ref(null)
let chart = null

// Options par défaut
const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.dataset.label || ''
          const value = context.raw || 0
          return `${label}: ${value}`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        precision: 0
      }
    }
  }
}

// Créer le graphique
function createChart() {
  if (chart) {
    chart.destroy()
  }

  if (!chartCanvas.value) return

  const ctx = chartCanvas.value.getContext('2d')
  chart = new Chart(ctx, {
    type: 'bar',
    data: props.chartData,
    options: { ...defaultOptions, ...props.options }
  })
}

// Mettre à jour le graphique lorsque les données changent
watch(() => props.chartData, () => {
  createChart()
}, { deep: true })

// Initialiser le graphique au montage du composant
onMounted(() => {
  createChart()
})
</script>
