import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Badge from '../web/components/Badge.vue'

it('defaults to the info tone', () => {
  expect(mount(Badge).attributes('data-tone')).toBe('info')
})
