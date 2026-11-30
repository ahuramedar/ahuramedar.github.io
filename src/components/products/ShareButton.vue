<script setup>
import { ref, onBeforeUnmount } from 'vue'
import BaseButton from '../ui/BaseButton.vue'

const props = defineProps({
  title: { type: String, required: true },
  path: { type: String, required: true },
})

const copied = ref(false)
let timer = null
onBeforeUnmount(() => clearTimeout(timer))

/** Opens the native share sheet, or copies the link where sharing isn't supported. */
async function share() {
  const url = new URL(props.path, window.location.origin).href

  if (navigator.share) {
    try {
      await navigator.share({ title: props.title, url })
      return
    } catch (error) {
      // The user closed the share sheet.
      if (error.name === 'AbortError') return
    }
  }

  try {
    await navigator.clipboard.writeText(url)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.prompt('لینک محصول را کپی کنید:', url)
  }
}
</script>

<template>
  <BaseButton variant="outline" size="sm" class="cursor-pointer" @click="share">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" />
    </svg>
    <span aria-live="polite">{{ copied ? 'لینک کپی شد' : 'اشتراک‌گذاری محصول' }}</span>
  </BaseButton>
</template>
