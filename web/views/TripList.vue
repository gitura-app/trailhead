<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Trip } from '../../src/store/trips'
import TripCard from '../components/TripCard.vue'

const trips = ref<Trip[]>([])

onMounted(async () => {
  trips.value = await (await fetch('/api/trips')).json()
})
</script>

<template>
  <section>
    <TripCard v-for="trip in trips" :key="trip.id" :trip="trip" />
  </section>
</template>
