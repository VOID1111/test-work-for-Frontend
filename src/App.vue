<template>
  <v-app>
    <v-app-bar color="white" density="compact">
      <object
        class="logo ml-12 mr-4"
        data="https://storage.yandexcloud.net/forlogo/logo.svg"
      />
      <v-app-bar-title>{{ LOCAL_TEXTS.APP_TITLE }}</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12" md="8">
            <v-container>
              <v-row>
                <v-col cols="12">
                  <h1 class="text-h4 mb-4">{{ LOCAL_TEXTS.MY_TASKS }}</h1>
                  <TaskFilters />
                  <AddNewTaskForm
                    @on-submit="tasksStore.addTask"
                    v-model="newTaskTitle"
                  />
                  <TaskList v-if="allTasks.length > 0" />
                  <p v-else class="text-center">{{ LOCAL_TEXTS.NO_TASKS }}</p>

                  <TaskStatistics :statistics="taskStatistics" />
                </v-col>
              </v-row>
            </v-container>
          </v-col>
          <v-col cols="12" md="4">
            <TaskHistory />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { LOCAL_TEXTS } from '@/constants/main'
import { useTasksStore } from '@/store/tasksStore'

import TaskFilters from '@/components/TaskFilters.vue'
import { TaskList } from '@/components/TaskList'
import TaskHistory from '@/components/TaskHistory.vue'

const tasksStore = useTasksStore()

const {
  newTaskTitle,
  taskStatistics,
  allTasks,
} = storeToRefs(tasksStore)

onMounted(() => {
  tasksStore.loadTasks()
})
</script>

<style scoped>
.logo {
  width: 50px;
  height: 50px;
}
</style>
