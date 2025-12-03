<template>
  <v-card class="mt-6">
    <v-card-title>{{ LOCAL_TEXTS.HISTORY_TITLE }}</v-card-title>

    <v-card-text v-if="taskHistory.length">
      <v-list density="compact">
        <v-list-item
          v-for="entry in taskHistory"
          :key="entry.id"
        >
          <v-list-item-title>
            {{ getActionLabel(entry.action) }}
            «{{ entry.taskTitle }}»
          </v-list-item-title>
          <v-list-item-subtitle>
            {{ formatDateTime(entry.createdAt) }}
          </v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-card-text>

    <v-card-text v-else>
      {{ LOCAL_TEXTS.HISTORY_EMPTY }}
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useTasksStore } from '@/store/tasksStore'
import { LOCAL_TEXTS } from '@/constants/main'
import { formatDateTime } from '@/utils/date'
import type { TaskHistoryRecord } from '@/types'

const tasksStore = useTasksStore()

const { taskHistory } = storeToRefs(tasksStore)

const getActionLabel = (action: TaskHistoryRecord['action']): string => {
  switch (action) {
    case 'created':
      return LOCAL_TEXTS.HISTORY_ACTION_CREATED
    case 'completed':
      return LOCAL_TEXTS.HISTORY_ACTION_COMPLETED
    case 'reopened':
      return LOCAL_TEXTS.HISTORY_ACTION_REOPENED
    case 'deleted':
      return LOCAL_TEXTS.HISTORY_ACTION_DELETED
    default:
      return ''
  }
}
</script>


