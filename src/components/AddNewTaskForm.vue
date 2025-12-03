<template>
<v-form @submit.prevent="onSubmit" class="mb-6">
  <v-text-field
    v-model="model"
    :label="LOCAL_TEXTS.NEW_TASK_LABEL"
    :rules="[value => !!value || LOCAL_TEXTS.NEW_TASK_RULES]"
    variant="outlined"
    density="comfortable"
  />
  <v-btn type="submit" color="primary" class="mt-2">{{ LOCAL_TEXTS.ADD_TASK_BUTTON }}</v-btn>
</v-form>
</template>

<script lang='ts' setup>
import { LOCAL_TEXTS } from '@/constants/main'

const model = defineModel<string>()
const emit = defineEmits<{
  (e: 'onSubmit'): void
}>()

const onSubmit = (): void => {
  if (!model.value?.trim()) return
  emit('onSubmit')
  model.value = ''
}

</script>
