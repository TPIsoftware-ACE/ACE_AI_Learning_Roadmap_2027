import type { Phase, PhaseKey } from '~/types'

export const phases: Record<PhaseKey, Phase> = {
  overview: {
    center: 'ACE',
    subtitle: '企業 AI 工作力',
    label: 'INTERACTIVE LEARNING MAP',
    title: '探索您的 AI 學習階段',
    description: '點選三張卡片，了解各階段如何協助企業把 AI 用進工作。',
    link: '查看學習地圖',
    url: '#map',
  },
  foundation: {
    center: '核心能力',
    subtitle: 'Foundation',
    label: '01 · FOUNDATION',
    title: '建立全員共通 AI 工作力',
    description: '5 堂核心課程＋2 次 Office Hours，從基礎到研究、分析及專業寫作。',
    link: '探索核心課程',
    url: '#map',
  },
  application: {
    center: '職能實戰',
    subtitle: 'Application',
    label: '02 · APPLICATION',
    title: '讓 AI 走進各部門的工作',
    description: '依照業務、營運、人資、財務、研發等職能，設計符合實際任務的主題課程。',
    link: '探索職能課程',
    url: '#roles',
  },
  enablement: {
    center: '流程陪跑',
    subtitle: 'Enablement',
    label: '03 · ENABLEMENT',
    title: '將 AI 應用轉為可複製流程',
    description: '透過需求訪談、客製實作、Office Hours 與成果回顧，驗證具體工作痛點。',
    link: '探索陪跑方案',
    url: '#plans',
  },
}
