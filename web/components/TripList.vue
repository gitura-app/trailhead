<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Trip } from '../../src/store/trips'
import TripCard from './TripCard.vue'
import { loadOffline, saveOffline } from '../lib/offline'

const trips = ref<Trip[]>([])

onMounted(async () => {
  try {
    trips.value = await (await fetch('/api/trips')).json()
    saveOffline(trips.value)
  } catch {
    trips.value = loadOffline()
  }
})
</script>

<template>
  <section>
    <TripCard v-for="trip in trips" :key="trip.id" :trip="trip" />
  </section>
</template>
