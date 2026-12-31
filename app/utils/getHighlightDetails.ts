import { highlightDescriptions } from '~/data/highlights'
import type { Course } from '~/types'

/** 取得課程亮點與說明；沒有專屬說明時，依課程情境帶入預設文字。 */
export function getHighlightDetails(course: Course) {
  const fallback = [
    `針對「${course.scenario}」釐清必要資訊與工作目標。`,
    '依課程情境整理輸入條件及示範材料。',
    '以核准範例練習對應方式並建立可重複做法。',
    '對照需求檢查中間結果與待人工確認的資訊。',
    `將學習應用於「${course.output}」的製作與回顧。`,
  ]
  return course.highlights.map((name, index) => ({
    name,
    description: highlightDescriptions[name] || fallback[index],
  }))
}
