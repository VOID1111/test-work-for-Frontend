<template>
<v-list-item>
  <template v-slot:prepend>
    <v-checkbox
      :model-value="task.completed"
      @update:model-value="toggleCompleted"
      density="comfortable"
    />
  </template>

  <v-list-item-title
    :class="{ 'text-decoration-line-through text-grey': task.completed }"
    class="font-weight-medium"
  >
    {{ task.title }}
  </v-list-item-title>

  <v-list-item-subtitle>
    {{ LOCAL_TEXTS.CREATED_AT }}: {{ formatDateTime(task.createdAt) }}
    | {{ LOCAL_TEXTS.UPDATED_AT }}: {{ formatDateTime(task.updatedAt) }}
    <span v-if="task.completed">
      | {{ LOCAL_TEXTS.COMPLETED_AT }}: {{ formatDateTime(task.completedAt) }}
    </span>
  </v-list-item-subtitle>

  <template v-slot:append>
    <Delete :id="task.id" @delete-item="emit('deleteTask')" />
  </template>
</v-list-item>
</template>

<script lang='ts' setup>
import { formatDateTime } from '@/utils/date'
import { LOCAL_TEXTS } from '@/constants/main'
import { useTasksStore } from '@/store/tasksStore'
import Delete from './delete.vue'
import type { Task } from '@/types'

interface Props {
  task: Task
}
const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'deleteTask'): void
}>()

const tasksStore = useTasksStore()

const toggleCompleted = (): void => {
  tasksStore.toggleTaskCompleted(props.task.id)
}
</script>

<style scoped>
.text-decoration-line-through {
  text-decoration: line-through;
}
</style>
