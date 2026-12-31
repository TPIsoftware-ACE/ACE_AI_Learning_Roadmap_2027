<script setup lang="ts">
import { roles } from '~/data/roles'

const stages = ['初步探索', '已有部分同仁使用', '已規劃企業導入', '已全面導入']

const { dept, goal, stage, role, plan, advice, summary } = useLearningPath()
const feedback = ref('')

watch([dept, goal, stage], () => {
  feedback.value = ''
})

async function copy() {
  try {
    await navigator.clipboard.writeText(summary.value)
    feedback.value = '已複製規劃摘要。'
  }
  catch {
    feedback.value = '無法直接複製，請使用下載文字摘要。'
  }
}

function download() {
  downloadText('ACE_企業AI學習路徑.txt', summary.value)
  feedback.value = '已產生文字摘要。'
}
</script>

<template>
  <section id="builder" class="container section">
    <p class="eyebrow">BUILD YOUR LEARNING PATH</p>
    <h2>為您的企業規劃學習路徑</h2>
    <p class="sub">選擇職能與需求，立即取得初步課程方向。此工具不會蒐集或送出您的資料。</p>
    <div class="builder">
      <form @submit.prevent="feedback = '已更新您的建議路徑。'">
        <label for="dept">主要部門</label>
        <select id="dept" v-model="dept" required>
          <option v-for="(item, index) in roles" :key="item.name" :value="index">{{ item.name }}</option>
        </select>
        <label for="goal">目前最想解決的問題</label>
        <select id="goal" v-model="goal">
          <option value="core">建立團隊共同 AI 基礎</option>
          <option value="role">改善特定部門的工作產出</option>
          <option value="coach">針對明確流程驗證與陪跑</option>
          <option value="admin">企業導入／管理與種子培訓</option>
        </select>
        <label for="stage">目前的 AI 使用情形</label>
        <select id="stage" v-model="stage">
          <option v-for="item in stages" :key="item" :value="item">{{ item }}</option>
        </select>
        <button class="button" type="submit">產生建議路徑</button>
      </form>
      <div class="recommend" aria-live="polite">
        <p class="eyebrow">您的初步學習規劃</p>
        <h3>{{ plan.title }}</h3>
        <p>{{ role.name }}｜{{ stage }}。{{ advice }}</p>
        <ol>
          <li v-for="item in plan.items" :key="item">{{ item }}</li>
        </ol>
        <button class="button secondary" type="button" @click="copy">複製規劃摘要</button>
        <button class="button secondary" type="button" @click="download">下載文字摘要</button>
        <p id="feedback" role="status">{{ feedback }}</p>
      </div>
    </div>
  </section>
</template>
