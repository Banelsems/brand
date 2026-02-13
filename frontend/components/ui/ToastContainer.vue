<template>
  <div aria-live="assertive" class="pointer-events-none fixed inset-0 flex items-end px-4 py-6 sm:items-start sm:p-6 z-50">
    <div class="flex w-full flex-col items-center space-y-4 sm:items-end">
      <Toast
        v-for="toast in toasts"
        :key="toast.id"
        :title="toast.title"
        :message="toast.message"
        :type="toast.type"
        :duration="toast.duration"
        :auto-close="toast.autoClose"
        @close="removeToast(toast.id)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'
import Toast from './Toast.vue'

const toasts = ref([])
let nextId = 0

function addToast(toast) {
  const id = nextId++
  toasts.value.push({
    id,
    title: toast.title,
    message: toast.message || '',
    type: toast.type || 'info',
    duration: toast.duration || 5000,
    autoClose: toast.autoClose !== false
  })
  
  return id
}

function removeToast(id) {
  const index = toasts.value.findIndex(toast => toast.id === id)
  if (index !== -1) {
    toasts.value.splice(index, 1)
  }
}

// Provide the toast functions to all components
provide('toast', {
  success: (title, message, options = {}) => addToast({ title, message, type: 'success', ...options }),
  error: (title, message, options = {}) => addToast({ title, message, type: 'error', ...options }),
  info: (title, message, options = {}) => addToast({ title, message, type: 'info', ...options }),
  warning: (title, message, options = {}) => addToast({ title, message, type: 'warning', ...options }),
})
</script>
