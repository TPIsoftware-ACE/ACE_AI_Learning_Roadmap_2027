<script setup lang="ts">
import { courseTypeLabels } from '~/data/courses'
import type { Course } from '~/types'

const props = defineProps<{ course: Course }>()
defineEmits<{ showDetail: [] }>()

const { isSelected, toggle } = useProposal()
const selected = computed(() => isSelected(props.course.id))
</script>

<template>
  <article class="course-card" :data-kind="course.type">
    <div class="course-meta">
      <span class="course-tag" :class="course.type">{{ courseTypeLabels[course.type] }}</span>
      <span class="course-tag">{{ course.role }}</span>
    </div>
    <h3>{{ course.title }}</h3>
    <p>{{ course.description }}</p>
    <p class="course-output">預期產出：{{ course.output }}</p>
    <div class="course-buttons">
      <button class="button secondary" type="button" @click="$emit('showDetail')">課程詳情</button>
      <button class="button" :class="{ 'is-selected': selected }" type="button" @click="toggle(course.id)">
        {{ selected ? '已選 · 移除' : '加入提案' }}
      </button>
    </div>
  </article>
</template>
