<script setup lang="ts">
const { count } = useProposal()

const links = [
  { href: '#map', label: '學習地圖' },
  { href: '#roles', label: '職能探索' },
  { href: '#catalog', label: '課程目錄' },
  { href: '#plans', label: '企業方案' },
  { href: '#results', label: '培訓成果' },
]
</script>

<template>
  <header>
    <a class="brand" href="#top">
      <span class="logo-lockup"><img src="~/assets/images/tpi-brand-color.png" alt="TPI SOFTWARE 昕力資訊"></span>
      <span class="brand-text">ACE<small>AI Consulting &amp; Enablement</small></span>
    </a>
    <nav aria-label="主選單">
      <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
    </nav>
    <a class="button small" href="#proposal">我的選課 <span class="count-badge">{{ count }}</span></a>
  </header>
</template>
