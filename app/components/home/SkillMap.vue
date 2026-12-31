<script setup lang="ts">
import { skills } from '~/data/skills'

const activeIndex = ref(0)
const skill = computed(() => skills[activeIndex.value]!)
</script>

<template>
  <section id="map" class="band">
    <div class="container section">
      <p class="eyebrow">LEARNING MAP</p>
      <h2>五大核心能力，建立共通 AI 語言</h2>
      <p class="sub">點選能力卡片，探索課程主題、實作情境與學習產出。</p>
      <div class="skills" role="group" aria-label="核心能力">
        <button
          v-for="(item, index) in skills"
          :key="item.en"
          type="button"
          class="skill"
          :aria-pressed="index === activeIndex"
          @click="activeIndex = index"
        >
          <i aria-hidden="true">{{ item.icon }}</i><strong>{{ item.name }}</strong><small>{{ item.en }}</small>
        </button>
      </div>
      <article class="detail" aria-live="polite">
        <div>
          <p class="tag">{{ skill.en }}</p>
          <h3>{{ skill.name }}</h3>
          <p>{{ skill.desc }}</p>
        </div>
        <div class="output">
          <p class="tag">課程情境示例</p>
          <p>{{ skill.example }}</p>
          <p class="tag" style="margin-top: 18px">學習產出</p>
          <p>{{ skill.output }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
