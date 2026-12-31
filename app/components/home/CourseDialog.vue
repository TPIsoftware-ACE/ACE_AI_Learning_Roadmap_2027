<script setup lang="ts">
import { courseTypeLabels } from '~/data/courses'
import type { Course } from '~/types'

const course = defineModel<Course | null>('course', { required: true })

const dialog = ref<HTMLDialogElement | null>(null)
const { isSelected, toggle } = useProposal()
const selected = computed(() => !!course.value && isSelected(course.value.id))

// 等內容渲染完成再開啟，讓瀏覽器能正確設定焦點
watch(course, (value) => {
  if (value && !dialog.value?.open) dialog.value?.showModal()
}, { flush: 'post' })
</script>

<template>
  <dialog ref="dialog" aria-labelledby="dialogTitle" @close="course = null">
    <div v-if="course" class="dialog-shell">
      <button type="button" class="close-dialog" aria-label="關閉課程詳細介紹" @click="dialog?.close()">×</button>
      <p class="eyebrow">{{ courseTypeLabels[course.type] }} · {{ course.role }}</p>
      <h2 id="dialogTitle">{{ course.title }}</h2>
      <div id="dialogContent">
        <h3>課程介紹</h3>
        <p>{{ course.description }}</p>
        <p>適用對象：{{ course.audience }}。示範情境：{{ course.scenario }}。預期產出：{{ course.output }}。實際內容依客戶情境確認。</p>
        <h3>課程亮點</h3>
        <ul>
          <li v-for="item in getHighlightDetails(course)" :key="item.name"><b>{{ item.name }}：</b>{{ item.description }}</li>
        </ul>
        <h3>預期學習成效</h3>
        <ul>
          <li v-for="outcome in course.outcomes" :key="outcome">{{ outcome }}</li>
        </ul>
        <p class="small-info">實際課程安排與服務規格依需求評估。</p>
      </div>
      <div class="dialog-actions">
        <button class="button" type="button" :aria-pressed="selected" @click="toggle(course.id)">
          {{ selected ? '移除已選課程' : '加入提案' }}
        </button>
        <button class="button secondary" type="button" @click="dialog?.close()">返回課程目錄</button>
      </div>
    </div>
  </dialog>
</template>
