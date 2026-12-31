<script setup lang="ts">
const steps = [
  { stage: '核心課程', title: '整理資訊', description: '從模擬逐字稿整理決策、待辦、負責人與期限；缺失資訊標記待確認。', output: '一份待辦清單' },
  { stage: '職能主題', title: '建立方法', description: '用另一種會議格式測試同一套規則，建立可供團隊共用的追蹤範本。', output: '範本與人工核對規則' },
  { stage: '陪跑服務', title: '驗證成果', description: '以核准的樣本驗證正確性、耗時與修正次數，由部門確認是否適合擴散。', output: '驗證紀錄與下一步建議' },
]
</script>

<template>
  <section id="example" class="container section">
    <p class="eyebrow">FROM LEARNING TO OUTCOME</p>
    <h2>以一個工作情境，看見能力如何落地</h2>
    <p class="sub">示範情境｜把一份例會紀錄變成可重複使用的追蹤流程。</p>
    <div class="steps">
      <article v-for="step in steps" :key="step.stage">
        <span>{{ step.stage }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.description }}</p>
        <strong>產出：{{ step.output }}</strong>
      </article>
    </div>
  </section>
</template>
