<script setup lang="ts">
import { phases } from '~/data/phases'
import type { PhaseKey } from '~/types'

const nodes: { key: PhaseKey, number: string }[] = [
  { key: 'foundation', number: '01' },
  { key: 'application', number: '02' },
  { key: 'enablement', number: '03' },
]

const active = ref<PhaseKey>('overview')
const phase = computed(() => phases[active.value])

const orbit = ref<HTMLElement | null>(null)
const cards = ref<HTMLElement[]>([])
const panel = ref<HTMLElement | null>(null)
const { ready, paused, setPaused, setHovered, setFocused, toggle, reset } = useOrbitMotion(orbit, cards)
const motionLabel = computed(() => paused.value ? '繼續旋轉' : '暫停旋轉')

function select(key: PhaseKey) {
  active.value = key
  // 移除後隔兩個影格再加回 class，讓進場動畫每次都能重播
  panel.value?.classList.remove('phase-animate')
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  requestAnimationFrame(() => requestAnimationFrame(() => panel.value?.classList.add('phase-animate')))
}

function selectNode(key: PhaseKey) {
  setPaused(true)
  select(key)
}

function showOverview() {
  select('overview')
  reset()
}
</script>

<template>
  <div class="hero-art" aria-label="互動式企業 AI 學習地圖">
    <div
      ref="orbit"
      class="phase-orbit"
      :class="{ 'orbit-ready': ready }"
      :data-active="active"
      :data-motion="paused ? 'paused' : 'running'"
      role="group"
      aria-label="選擇學習階段"
    >
      <div class="orbit o1" aria-hidden="true" />
      <div class="orbit o2" aria-hidden="true" />
      <div class="orbit o3" aria-hidden="true" />
      <button class="central" type="button" aria-label="返回 ACE 學習地圖總覽" @click="showOverview">
        <span>{{ phase.center }}</span><small>{{ phase.subtitle }}</small>
      </button>
      <button
        v-for="(node, index) in nodes"
        :key="node.key"
        ref="cards"
        class="node"
        :class="`n${index + 1}`"
        type="button"
        :aria-pressed="active === node.key"
        aria-controls="phaseDetail"
        @click="selectNode(node.key)"
        @pointerenter="setHovered(true, $event)"
        @pointerleave="setHovered(false, $event)"
        @focus="setFocused(true)"
        @blur="setFocused(false)"
      >
        <b>{{ node.number }}</b>
        <span>{{ phases[node.key].center }}<small>{{ phases[node.key].subtitle }}</small></span>
      </button>
      <div class="orbit-toolbar">
        <span class="hero-note" aria-hidden="true">LEARN · APPLY · SCALE</span>
        <button type="button" class="motion-toggle" :aria-label="motionLabel" :aria-pressed="paused" @click="toggle">
          <span aria-hidden="true">{{ paused ? '▶' : 'Ⅱ' }}</span><span>{{ motionLabel }}</span>
        </button>
      </div>
    </div>
    <div id="phaseDetail" ref="panel" class="phase-detail" aria-live="polite">
      <div class="phase-content">
        <p class="phase-kicker">{{ phase.label }}</p>
        <h3>{{ phase.title }}</h3>
        <p>{{ phase.description }}</p>
      </div>
      <a class="phase-link" :href="phase.url">{{ phase.link }}</a>
    </div>
  </div>
</template>
