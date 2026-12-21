import { describe, expect, it } from 'vitest'
import { distance, formatKm } from '../src/lib/geo'

describe('distance', () => {
  it('is zero for the same point', () => {
    expect(distance({ lat: 45.8, lon: 6.8 }, { lat: 45.8, lon: 6.8 })).toBe(0)
  })

  it('measures Chamonix to Courmayeur', () => {
    expect(distance({ lat: 45.92, lon: 6.87 }, { lat: 45.79, lon: 6.97 })).toBeCloseTo(16.4, 0)
  })
})

describe('formatKm', () => {
  it('rounds to whole kilometres', () => {
    expect(formatKm(16.24)).toBe('16 km')
  })
})
