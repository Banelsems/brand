<template>
  <div>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js'

// Enregistrer les composants nécessaires pour le graphique en anneau
Chart.register(DoughnutController, ArcElement, Tooltip, Legend)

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
  cutout: '60%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        font: {
          size: 12
        },
        padding: 20
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.label || ''
          const value = context.raw || 0
          const total = context.chart.data.datasets[0].data.reduce((a, b) => a + b, 0)
          const percentage = Math.round((value / total) * 100)
          return `${label}: ${value} (${percentage}%)`
        }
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
    type: 'doughnut',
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
