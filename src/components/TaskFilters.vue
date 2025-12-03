<template>
<div class="filter-section mb-4">
  <v-btn v-for="filter in FILTER_NAMES" :key="filter.key"
    @click="setFilter(filter.key)"
    :class="{ 'bg-primary': currentFilter === filter.key }"
    variant="tonal"
    class="mr-2"
  >
    {{ filter.label }} ({{ tasksStore.getTasksCount(filter.key) }})
  </v-btn>
</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTasksStore } from '@/store/tasksStore'
import { FILTER_NAMES } from '@/constants/tasks'

const tasksStore = useTasksStore()
const { currentFilter } = storeToRefs(tasksStore)

const setFilter = (filter: string) => (currentFilter.value = filter)
</script>

<style scoped>
.filter-section {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .filter-section {
    flex-direction: column;
    align-items: flex-start;
  }

  .filter-section button {
    width: 100%;
    margin-bottom: 8px;
  }
}
</style>
