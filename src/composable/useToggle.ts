import { ref } from 'vue'

export const useToggle = (initialValue: boolean = false) => {
  const value = ref<boolean>(initialValue)

  const toggle = () => {
    value.value = !value.value
    return value.value
  }

  return { value, toggle }
}
