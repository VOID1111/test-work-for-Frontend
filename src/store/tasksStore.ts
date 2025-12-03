import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import MockDataTasks from './MockDataTasks.json'
import type { Task, TaskStatistics, TaskHistoryAction, TaskHistoryRecord } from '@/types'
import { FILTER_NAMES } from '@/constants/tasks'
import { ERROR_MESSAGES } from '@/constants/main'

export const useTasksStore = defineStore('tasks', () => {
  const serverData = ref<Task[]>([])
  const userLocalData = ref<Task[]>([])
  const currentFilter = ref<string>(FILTER_NAMES[0]?.key || 'all')
  const newTaskTitle = ref<string>('')
  const taskHistory = ref<TaskHistoryRecord[]>([])

  const allTasks = computed(() => serverData.value.concat(userLocalData.value))
  const filteredTasks = computed<Task[]>(() => getTasksByFilter(currentFilter.value))
  const taskStatistics = computed<TaskStatistics[]>(() => {
    const total = allTasks.value.length
    const active = allTasks.value.filter(filterActive).length
    const completed = allTasks.value.filter(filterCompleted).length
    const percentage = total === 0 || completed === 0
      ? 0
      : Number(((completed / total) * 100).toFixed(1))

    return [
      {
        label: 'Всего задач',
        key: 'total',
        value: total
      },
      {
        label: 'Активных',
        key: 'active',
        value: active
      },
      {
        label: 'Завершенных',
        key: 'completed',
        value: completed
      },
      {
        label: 'Процент завершения',
        key: 'percentage',
        value: percentage
      }
    ] as TaskStatistics[]
  })

  const filterActive = (task: Task) => !task.completed
  const filterCompleted = (task: Task) => task.completed
  const getTasksCount = (filter: string) => getTasksByFilter(filter).length
  const getTasksByFilter = (filter: string) => {
    switch (filter) {
      case 'active':
        return allTasks.value.filter(filterActive)
      case 'completed':
        return allTasks.value.filter(filterCompleted)
      default:
        return allTasks.value
    }
  }

  const addHistoryRecord = (action: TaskHistoryAction, task: Task) => {
    const shortenedTitle =
      task.title.length > 30 ? `${task.title.slice(0, 27)}...` : task.title

    const record: TaskHistoryRecord = {
      id: Date.now(),
      action,
      taskTitle: shortenedTitle,
      createdAt: new Date()
    }

    taskHistory.value = [record, ...taskHistory.value]
    localStorage.setItem('taskHistory', JSON.stringify(taskHistory.value))
  }

  const addTask = async (): Promise<void> => {
    if (!newTaskTitle.value?.trim()) return

    const newTask = {
      id: Date.now(),
      title: newTaskTitle.value,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      completedAt: null
    }

    userLocalData.value.push(newTask)
    localStorage.setItem('userTasks', JSON.stringify(userLocalData.value))

    addHistoryRecord('created', newTask)

    newTaskTitle.value = ''
  }

  const deleteTask = (id: number): void => {
    const serverTask = serverData.value.find(task => task.id === id)
    const userTask = userLocalData.value.find(task => task.id === id)

    if (serverTask) {
      serverData.value = serverData.value.filter(task => task.id !== id)
    }
    if (userTask) {
      userLocalData.value = userLocalData.value.filter(task => task.id !== id)
      localStorage.setItem('userTasks', JSON.stringify(userLocalData.value))
      if (userLocalData.value.length === 0) {
        localStorage.removeItem('userTasks')
      }
    }

    const historyTask = userTask || serverTask
    if (historyTask) {
      addHistoryRecord('deleted', historyTask)
    }
  }

  const toggleTaskCompleted = (id: number): void => {
    const serverTask = serverData.value.find(task => task.id === id)
    const userTask = userLocalData.value.find(task => task.id === id)

    const targetTask = userTask || serverTask
    if (!targetTask) return

    const wasCompleted = targetTask.completed

    targetTask.completed = !targetTask.completed
    targetTask.updatedAt = new Date()
    targetTask.completedAt = targetTask.completed ? new Date() : null

    if (userTask) {
      localStorage.setItem('userTasks', JSON.stringify(userLocalData.value))
    }

    addHistoryRecord(targetTask.completed ? 'completed' : 'reopened', targetTask)
  }

  const loadTasks = async (): Promise<void> => {
    try {
      const dataTasks: Task[] = await new Promise(resolve =>
        setTimeout(() => resolve(MockDataTasks.tasks as unknown as Task[]), 300));
        serverData.value = dataTasks
    } catch (error) {
      console.error(ERROR_MESSAGES.LOADING_TASKS, error)
      serverData.value = []
    }

    try {
      const userTasks = await getUserTasks()
      userLocalData.value = userTasks
    } catch (error) {
      userLocalData.value = []
    }

    try {
      const rawHistory = localStorage.getItem('taskHistory')
      if (rawHistory) {
        const parsedHistory = JSON.parse(rawHistory)
        if (Array.isArray(parsedHistory)) {
          taskHistory.value = parsedHistory as TaskHistoryRecord[]
        }
      }
    } catch (error) {
      taskHistory.value = []
    }
  }

  const getUserTasks = async (): Promise<Task[]> => {
    try {
      const rawData = localStorage.getItem('userTasks')
      if (!rawData) {
        return Promise.reject(new Error('Invalid data'))
      }

      const parsedData = JSON.parse(rawData)

      if (!Array.isArray(parsedData)) {
        return Promise.reject(new Error('Invalid data'))
      }

      return Promise.resolve(parsedData)

    } catch (error) {
      userLocalData.value = []
      return Promise.reject(error)
    }
  }

  return {
    allTasks,
    serverData,
    userLocalData,
    filteredTasks,
    currentFilter,
    newTaskTitle,
    taskStatistics,
    taskHistory,
    addTask,
    deleteTask,
    toggleTaskCompleted,
    getTasksByFilter,
    getTasksCount,
    loadTasks
  }
})
