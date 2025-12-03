<template>
<div v-if="isStarted" class="deletion-pending">
  <v-chip color="error" size="small" class="mr-2">
    {{ LOCAL_TEXTS.DELETE_TIMER }} {{ deletionTimer }}
  </v-chip>
  <v-btn
    @click="cancelDeletion"
    variant="text"
    color="warning"
    size="small"
  >
    {{ LOCAL_TEXTS.CANCEL }}
  </v-btn>
</div>
<v-btn
  v-else
  icon
  @click="startDeletion(id)"
  variant="text"
  color="error"
  size="small"
>
  <v-icon>mdi-delete</v-icon>
</v-btn>
</template>

<script lang='ts' setup>
import { onBeforeUnmount, ref } from 'vue'
import { useToggle } from '@/composable/useToggle'
import { LOCAL_TEXTS } from '@/constants/main'

interface Props {
  id: number
  timeLeft?: number
}

const props = withDefaults(defineProps<Props>(), {
  timeLeft: 10
})

const emit = defineEmits<{
  (e: 'deleteItem', id: number): void
}>()

const {
  value: isStarted,
  toggle: toggleDeletion
} = useToggle(false)

const deletionTimer = ref<number>(props.timeLeft)
const timerId = ref<ReturnType<typeof setInterval> | null>(null)

const startDeletion = (id: number) => {
  toggleDeletion()

  if (timerId.value) clearInterval(timerId.value)

  timerId.value = setInterval(() => {
    if (deletionTimer.value > 0) {
      deletionTimer.value--
    } else {
      emit('deleteItem', id)
      if (timerId.value) {
        clearInterval(timerId.value)
        timerId.value = null
      }
      toggleDeletion()
    }
  }, 1000)
}

const cancelDeletion = () => {
  if (timerId.value) {
    clearInterval(timerId.value)
    timerId.value = null
  }
  deletionTimer.value = props.timeLeft
  toggleDeletion()
}

onBeforeUnmount(() => {
  if (timerId.value) {
    clearInterval(timerId.value)
    timerId.value = null
  }
})
</script>

<style scoped>
.deletion-pending {
  display: flex;
  align-items: center;
}
</style>
