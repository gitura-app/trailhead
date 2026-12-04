import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TripCard from '../web/components/TripCard.vue'

const trip = { id: 'tmb', name: 'Tour du Mont Blanc', stages: [{ from: 'Les Houches', to: 'Les Contamines', km: 16.2 }] }

describe('TripCard', () => {
  it('lists every stage', () => {
    expect(mount(TripCard, { props: { trip } }).findAll('li')).toHaveLength(1)
  })

  it('flags stages over 20 km', () => {
    const long = { ...trip, stages: [{ from: 'Drymen', to: 'Rowardennan', km: 24.1 }] }
    expect(mount(TripCard, { props: { trip: long } }).text()).toContain('Long stage')
  })
})
