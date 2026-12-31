export default defineNuxtConfig({
  compatibilityDate: '2026-12-31',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant' },
      title: 'ACE 2027｜企業 AI 工作力學習地圖',
      meta: [
        { name: 'theme-color', content: '#622ab2' },
        { name: 'description', content: '昕力資訊 ACE 企業 AI 工作力學習地圖，從核心技能到職能實戰與流程陪跑。' },
      ],
    },
  },
})
