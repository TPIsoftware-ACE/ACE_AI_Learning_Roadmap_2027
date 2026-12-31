<script setup lang="ts">
import { courseTypeLabels } from '~/data/courses'

const { client, selectedIds, selectedCourses, count, text, toggle, clear } = useProposal()
const feedback = ref('')

watch(selectedIds, () => {
  feedback.value = ''
})

async function copy() {
  try {
    await navigator.clipboard.writeText(text.value)
    feedback.value = '已複製提案摘要。'
  }
  catch {
    feedback.value = '無法直接複製，請下載文字檔。'
  }
}

function download() {
  // 開頭加上 BOM，避免 Windows 舊版軟體開啟時出現亂碼
  downloadText('ACE_企業培訓初步提案.txt', `\uFEFF${text.value}`)
  feedback.value = '已產生提案文字檔。'
}

function print() {
  window.print()
}
</script>

<template>
  <section id="proposal" class="container section">
    <p class="eyebrow">YOUR PROPOSAL</p>
    <h2>組合您的企業培訓提案</h2>
    <p class="sub">業務可選擇多個課程，為客戶整理初步授課方案，下載文字版或列印為 PDF。內容僅在本頁處理，不送出資料，也不是正式報價。</p>
    <div class="proposal-layout">
      <div class="proposal-config">
        <h3>提案基本資訊</h3>
        <label class="field">客戶／公司名稱（選填）
          <input v-model="client.name" maxlength="100" placeholder="例如：某金融企業">
        </label>
        <label class="field">預計培訓對象／人數（選填）
          <input v-model="client.audience" maxlength="120" placeholder="例如：營運部門 20 人">
        </label>
        <label class="field">核心目標（選填）
          <textarea v-model="client.goal" rows="3" maxlength="600" placeholder="例如：建立管理者共通 AI 工作力" />
        </label>
        <a class="button secondary" href="#catalog">返回課程目錄</a>
      </div>
      <div class="proposal-panel">
        <div class="proposal-heading">
          <h3>已選課程 <span class="count-badge">{{ count }}</span></h3>
          <button class="plain-button" type="button" :disabled="!count" @click="clear">清空清單</button>
        </div>
        <div aria-live="polite">
          <div v-if="!count" class="empty-state">尚未選擇課程。請從課程目錄加入符合客戶需求的主題。</div>
          <div v-for="(course, index) in selectedCourses" :key="course.id" class="selected-item">
            <div>
              <strong>{{ index + 1 }}. {{ course.title }}</strong>
              <span>{{ courseTypeLabels[course.type] }}｜{{ course.role }}</span>
            </div>
            <div class="reorder">
              <button type="button" :aria-label="`移除 ${course.title}`" @click="toggle(course.id)">移除</button>
            </div>
          </div>
        </div>
        <div class="proposal-actions">
          <button class="button secondary" type="button" :disabled="!count" @click="copy">複製提案</button>
          <button class="button" type="button" :disabled="!count" @click="download">下載提案</button>
          <button class="button secondary" type="button" :disabled="!count" @click="print">列印 / 儲存 PDF</button>
        </div>
        <p id="proposalFeedback" role="status">{{ feedback }}</p>
        <p class="fine">課程組合僅為初步建議。正式授課規格、授權、費用與時程另行確認。</p>
      </div>
    </div>
  </section>
</template>
