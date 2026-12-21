<script setup lang="ts">
import { computed } from 'vue'
import type { Trip } from '../../src/store/trips'
import { formatKm } from '../../src/lib/geo'
import Badge from './Badge.vue'

const props = defineProps<{ trip: Trip; selected?: boolean }>()

const total = computed(() => props.trip.stages.reduce((sum, s) => sum + s.km, 0))
const longest = computed(() => Math.max(...props.trip.stages.map((s) => s.km)))
</script>

<template>
  <article class="trip-card" :class="{ selected }">
    <header>
      <h2>{{ trip.name }}</h2>
      <Badge v-if="longest > 20" tone="warn">Long stage</Badge>
    </header>
    <p class="meta">{{ trip.stages.length }} stages · {{ formatKm(total) }}</p>
    <ol class="stages">
      <li v-for="s in trip.stages" :key="s.from">{{ s.from }} → {{ s.to }}</li>
    </ol>
  </article>
</template>

<style scoped>
.trip-card {
  display: grid;
  gap: 0.5rem;
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--surface);
}
.trip-card.selected {
  outline: 2px solid var(--accent);
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.meta {
  color: var(--muted);
}
</style>
