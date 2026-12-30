import assert from 'node:assert/strict'
import test from 'node:test'
import { ref } from 'vue'
import { useMovement } from '../src/composables/useMovement.js'

test('movement follows Speed edits and rounds odd charges up like the PDF', () => {
  const character = ref({ speed: 10 })
  const movement = useMovement(character)
  assert.deepEqual(movement.value, { Move: 10, Charge: 5, Run: 20 })
  character.value.speed = 11
  assert.deepEqual(movement.value, { Move: 11, Charge: 6, Run: 22 })
  character.value.speed = 0
  assert.deepEqual(movement.value, { Move: 0, Charge: 0, Run: 0 })
})

test('loading a character or clearing Speed leaves no stale distances', () => {
  const character = ref({})
  const movement = useMovement(character)
  assert.deepEqual(movement.value, { Move: 0, Charge: 0, Run: 0 })
  character.value = { speed: 7 }
  assert.deepEqual(movement.value, { Move: 7, Charge: 4, Run: 14 })
  character.value.speed = null
  assert.deepEqual(movement.value, { Move: 0, Charge: 0, Run: 0 })
})
