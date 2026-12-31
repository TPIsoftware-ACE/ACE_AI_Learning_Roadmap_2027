<script setup lang="ts">
import { roles } from '~/data/roles'

const activeIndex = ref(0)
const role = computed(() => roles[activeIndex.value]!)
const { dept } = useLearningPath()

function select(index: number) {
  activeIndex.value = index
  dept.value = index // 同步帶入下方「規劃學習路徑」的部門
}
</script>

<template>
  <section id="roles" class="container section">
    <p class="eyebrow">ROLE-BASED LEARNING</p>
    <h2>不同職能，從自己的工作開始</h2>
    <p class="sub">選擇部門，探索可客製化的工作情境。以下為課程規劃示例，可依企業需求調整。</p>
    <div class="pills" role="group" aria-label="職能分類">
      <button
        v-for="(item, index) in roles"
        :key="item.name"
        type="button"
        :aria-pressed="index === activeIndex"
        @click="select(index)"
      >
        {{ item.name }}
      </button>
    </div>
    <div class="role-detail" aria-live="polite">
      <h3>{{ role.name }}</h3>
      <p>{{ role.focus }}</p>
      <div class="role-grid">
        <article v-for="item in role.cases" :key="item.title" class="scenario">
          <h4>{{ item.title }}</h4>
          <p>{{ item.description }}</p>
          <b>產出：{{ item.output }}</b>
        </article>
      </div>
    </div>
  </section>
</template>
