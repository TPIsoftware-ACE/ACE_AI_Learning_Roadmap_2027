import type { LearningPlan, PlanKey } from '~/types'

export const learningPlans: Record<PlanKey, LearningPlan> = {
  core: {
    title: '核心能力系列｜企業共通 AI 工作力',
    items: [
      'AI 101 / 102：建立基礎與多步任務協作能力',
      'Research / Analysis / Writing：練習研究、數據與內容產製',
      '2 堂 Office Hours：針對實際工作困難交流與回顧',
    ],
  },
  role: {
    title: '職能主題課程｜從部門工作情境開始',
    items: ['先確認一個高頻工作情境與目標產出', '依部門需求客製課程及可帶回工作的範例', '透過實作及人工核對建立共用方法'],
  },
  coach: {
    title: 'AI 教練陪跑｜用可驗證流程帶動擴散',
    items: [
      '部門訪談：確認問題、樣本及成果驗證方式',
      '客製實作、Office Hours：持續調整可測試方案',
      '成果回顧：確認正確性、耗時與修正，評估下一步',
    ],
  },
  admin: {
    title: '企業導入與上線培訓｜依環境與需求規劃',
    items: [
      '導入前：決策者訪談、基礎 PoC（依企業環境與範圍評估）',
      '導入後：Train the Trainer 種子培訓、Admin 教育訓練',
      '確認後續核心課程、職能主題及教練陪跑需求',
    ],
  },
}
