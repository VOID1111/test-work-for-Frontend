<template>
  <v-card class="mt-6">
    <v-card-text>
      <p v-for="stat in statistics" :key="stat.key">
        {{ stat.label }}:
        {{ stat.key === 'percentage' ? `${stat.value}%` : stat.value }}
      </p>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import type { TaskStatistics } from '@/types'

defineProps<{ statistics: TaskStatistics[] }>()
</script>
