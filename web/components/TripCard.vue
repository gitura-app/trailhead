<script setup lang="ts">
import type { Trip } from '../../src/store/trips'
import { formatKm } from '../../src/lib/geo'

const props = defineProps<{ trip: Trip }>()

const total = props.trip.stages.reduce((sum, s) => sum + s.km, 0)
</script>

<template>
  <article class="trip-card">
    <h2>{{ trip.name }}</h2>
    <p>{{ trip.stages.length }} stages · {{ formatKm(total) }}</p>
  </article>
</template>

<style scoped>
.trip-card {
  padding: 1rem;
  border: 1px solid #ddd;
}
</style>
