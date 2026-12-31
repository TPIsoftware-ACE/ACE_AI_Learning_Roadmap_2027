<script setup lang="ts">
import { courseRoles, courses, courseTypeLabels } from '~/data/courses'
import type { Course, CourseType } from '~/types'

const COMMON_ROLE = '全員共通'

const search = ref('')
const type = ref<CourseType | 'all'>('core')
const role = ref('all')
const activeCourse = ref<Course | null>(null)
const { count } = useProposal()

const filteredCourses = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  return courses.filter((course) => {
    if (type.value !== 'all' && course.type !== type.value) return false
    // 全員共通課程適用於任何職能
    if (role.value !== 'all' && course.role !== role.value && course.role !== COMMON_ROLE) return false
    return !keyword || [
      course.title, course.description, course.role, course.scenario,
      course.output, course.audience, ...course.highlights, course.id,
    ].join(' ').toLowerCase().includes(keyword)
  })
})

function resetFilters() {
  search.value = ''
  type.value = 'core'
  role.value = 'all'
}
</script>

<template>
  <section id="catalog" class="catalog-band">
    <div class="container section">
      <p class="eyebrow">COURSE CATALOG</p>
      <h2>探索 ACE 企業課程</h2>
      <p class="sub">從共通核心課程到部門實戰，選擇最符合企業目標的學習主題。點開每門課可查看介紹、五個亮點與預期學習成效，再加入提案清單。</p>
      <div class="catalog-controls">
        <label class="field"><span>搜尋課程或工作情境</span>
          <!-- 用 :value 而非 v-model，中文輸入法組字期間也能即時篩選 -->
          <input
            :value="search"
            type="search"
            placeholder="例：ChatGPT、數據分析、會議、客服"
            @input="search = ($event.target as HTMLInputElement).value"
          >
        </label>
        <label class="field"><span>課程類型</span>
          <select v-model="type">
            <option value="all">全部類型</option>
            <option v-for="(label, key) in courseTypeLabels" :key="key" :value="key">{{ label }}</option>
          </select>
        </label>
        <label class="field"><span>適用職能</span>
          <select v-model="role">
            <option value="all">全部職能</option>
            <option v-for="name in courseRoles" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
        <button class="button secondary" type="button" @click="resetFilters">重設篩選</button>
      </div>
      <div class="catalog-summary">
        <p aria-live="polite">顯示 {{ filteredCourses.length }} / {{ courses.length }} 項課程與服務</p>
        <a href="#proposal" class="button small">查看選課提案 <span class="count-badge">{{ count }}</span></a>
      </div>
      <div class="catalog-grid">
        <CourseCard
          v-for="course in filteredCourses"
          :key="course.id"
          :course="course"
          @show-detail="activeCourse = course"
        />
        <div v-if="!filteredCourses.length" class="empty-state">沒有符合條件的課程。請調整搜尋字詞或篩選。</div>
      </div>
      <p class="fine catalog-note">核心課程依 ACE 系列規劃；職能主題為可客製的課程方向示例，實際授課範圍、時間及費用需依需求確認。</p>
    </div>
    <CourseDialog v-model:course="activeCourse" />
  </section>
</template>
