import { ref } from 'vue'

export function useToggle(initial = false) {
  const value = ref(initial)

  function toggle() {
    value.value = !value.value
  }

  return { value, toggle }
}
