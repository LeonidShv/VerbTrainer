import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCounterStore } from '../store/counter'

describe('useCounterStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts with a count of zero', () => {
    const counter = useCounterStore()

    expect(counter.count).toBe(0)
  })

  it('increments the count', () => {
    const counter = useCounterStore()
    counter.increment()

    expect(counter.count).toBe(1)
  })
})
