import { learningPlans } from '~/data/plans'
import { roles } from '~/data/roles'
import type { PlanKey } from '~/types'

/** 學習路徑的條件與建議，由職能探索、企業方案與路徑規劃共用。 */
export function useLearningPath() {
  const dept = useState('path-dept', () => 0)
  const goal = useState<PlanKey>('path-goal', () => 'core')
  const stage = useState('path-stage', () => '初步探索')

  const role = computed(() => roles[dept.value] ?? roles[0]!)
  const plan = computed(() => learningPlans[goal.value])

  const advice = computed(() => {
    if (goal.value === 'role' || goal.value === 'coach') {
      const example = role.value.cases[0]!
      return `建議先討論「${example.title}」，產出「${example.output}」。`
    }
    return stage.value === '初步探索'
      ? '建議由基礎能力與核准的樣本開始。'
      : '依現有使用經驗及內部管理規範調整。'
  })

  const summary = computed(() => [
    'ACE 企業 AI 學習路徑（初步建議）',
    `部門：${role.value.name}`,
    `現況：${stage.value}`,
    `方案：${plan.value.title}`,
    advice.value,
    ...plan.value.items.map((item, index) => `${index + 1}. ${item}`),
    '實際課程、服務範圍與費用依需求確認。',
  ].join('\n'))

  return { dept, goal, stage, role, plan, advice, summary }
}
