import { computed } from 'vue'

export function useMovement(character) {
  return computed(() => {
    const speed = character.value.speed ?? 0
    return {
      Move: speed,
      Charge: Math.ceil(speed / 2),
      Run: speed * 2,
    }
  })
}
