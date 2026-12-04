<script setup lang="ts">
defineProps<{ tone?: 'info' | 'warn' }>()
</script>

<template>
  <span class="badge" :data-tone="tone ?? 'info'"><slot /></span>
</template>

<style scoped>
.badge {
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  font-size: 0.75rem;
}
.badge[data-tone='warn'] {
  background: #fde68a;
}
</style>
