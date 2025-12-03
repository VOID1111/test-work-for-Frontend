<template>
<v-list lines="two" class="elevation-1 rounded">
  <Item
    v-for="task in filteredTasks"
    :key="task.id"
    :task="task"
    @deleteTask="tasksStore.deleteTask(task.id)" />
</v-list>
</template>

<script lang='ts' setup>
import { storeToRefs } from 'pinia'
import { useTasksStore } from '@/store/tasksStore'

import Item from './item.vue'
const tasksStore = useTasksStore()

const {
  filteredTasks,
} = storeToRefs(tasksStore)
</script>
