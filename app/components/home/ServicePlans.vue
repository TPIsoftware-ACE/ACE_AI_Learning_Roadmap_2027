<script setup lang="ts">
import type { PlanKey } from '~/types'

const services: { plan: PlanKey, category: string, title: string, description: string, items: string[], action: string, featured?: boolean }[] = [
  {
    plan: 'core',
    category: '核心能力系列',
    title: '從零到企業共通能力',
    description: '7 週｜5 堂核心課程 + 2 堂 Office Hours。讓不同部門建立一致的 AI 工作方法。',
    items: ['基礎與進階任務協作', '研究、分析與內容產製', '實務問題交流與回饋'],
    action: '選擇核心系列',
  },
  {
    plan: 'role',
    category: '職能主題課程',
    title: '讓學習貼近部門任務',
    description: '依照職能、實際產出、工作情境，規劃企業專屬課程。',
    items: ['針對部門的高頻工作', '設計可帶回工作的範例', '從單堂或系列課程開始'],
    action: '選擇主題課程',
  },
  {
    plan: 'coach',
    category: 'AI 教練陪跑',
    title: '讓 AI 用進工作流程',
    description: '聚焦一個明確問題，從需求訪談到客製實作、教練交流與成果回顧。',
    items: ['確認問題與驗證方式', '共同設計可測試的工作方法', '評估後續擴散與系統建置機會'],
    action: '選擇教練陪跑',
    featured: true,
  },
]

const { goal } = useLearningPath()

function choose(plan: PlanKey) {
  goal.value = plan
  document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' })
  document.getElementById('goal')?.focus({ preventScroll: true })
}
</script>

<template>
  <section id="plans" class="band">
    <div class="container section">
      <p class="eyebrow">HOW WE WORK</p>
      <h2>三種服務，對應不同成熟度</h2>
      <p class="sub">從一堂課、完整能力系列，到真實工作流程的驗證，依照企業目標靈活組合。</p>
      <div class="plans">
        <article v-for="service in services" :key="service.plan" :class="{ featured: service.featured }">
          <span class="category">{{ service.category }}</span>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <ul>
            <li v-for="item in service.items" :key="item">{{ item }}</li>
          </ul>
          <button type="button" @click="choose(service.plan)">{{ service.action }}</button>
        </article>
      </div>
      <div class="note">
        <b>加值企業導入服務</b>
        <p>可依需求規劃決策者訪談、基礎 PoC、Train the Trainer 種子培訓與 Admin 管理者訓練。涉及正式系統建置時，再由適合的技術團隊評估。</p>
      </div>
    </div>
  </section>
</template>
