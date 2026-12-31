<script setup lang="ts">
const stats = [
  { value: '3,173', unit: '人次', label: '大型金融培訓參與紀錄' },
  { value: '10', unit: '堂', label: '客戶課程實績' },
  { value: '4.44', unit: '/ 5', label: '整體課程滿意度' },
  { value: '2,892', unit: '份', label: '有效問卷回覆' },
]
</script>

<template>
  <section class="statstrip" aria-label="大型金融企業培訓成效">
    <div class="container stats">
      <div v-for="stat in stats" :key="stat.label">
        <strong>{{ stat.value }}<span>&nbsp;{{ stat.unit }}</span></strong>
        <p>{{ stat.label }}</p>
      </div>
    </div>
  </section>
</template>
