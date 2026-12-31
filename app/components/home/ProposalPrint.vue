<script setup lang="ts">
const { info, count, selectedCourses } = useProposal()
</script>

<!-- 平時隱藏，僅在列印時顯示（見 main.css 的 @media print） -->
<template>
  <div id="printArea" aria-hidden="true">
    <template v-if="count">
      <div class="print-logo"><img src="~/assets/images/tpi-brand-color.png" alt="TPIsoftware"></div>
      <h1>ACE 企業 AI 培訓提案</h1>
      <p>初步課程規劃｜共 {{ count }} 項課程與服務</p>
      <p v-for="item in info" :key="item.label">{{ item.label }}：{{ item.value }}</p>
      <h2>課程組合</h2>
      <article v-for="(course, index) in selectedCourses" :key="course.id" class="print-course">
        <h3>{{ index + 1 }}. {{ course.title }}</h3>
        <p>適用對象：{{ course.audience }}</p>
        <p>{{ course.description }}</p>
        <p>預期學習成效：{{ course.outcomes.join('；') }}</p>
        <p>預期產出：{{ course.output }}</p>
      </article>
      <p class="fine">備註：實際課程範圍、時數、費用、授權及時程需另行確認；本文件非正式報價。</p>
    </template>
  </div>
</template>
