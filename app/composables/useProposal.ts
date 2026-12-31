import { coursesById } from '~/data/courses'
import type { Course } from '~/types'

const STORAGE_KEY = 'ace-selected-course-ids-v2'

/** 選課清單與提案資訊，由頁首、課程目錄與提案區共用。 */
export function useProposal() {
  const selectedIds = useState<string[]>('proposal-course-ids', () => [])
  const client = useState('proposal-client', () => ({ name: '', audience: '', goal: '' }))

  const selectedCourses = computed(() =>
    selectedIds.value.map(id => coursesById.get(id)).filter((course): course is Course => !!course),
  )
  const count = computed(() => selectedIds.value.length)

  const info = computed(() => [
    { label: '客戶／公司名稱', value: client.value.name.trim() || '待確認' },
    { label: '預計培訓對象／人數', value: client.value.audience.trim() || '待確認' },
    { label: '核心目標', value: client.value.goal.trim() || '待確認' },
  ])

  const text = computed(() => [
    'TPIsoftware ACE｜企業 AI 培訓提案（初步規劃）',
    info.value.map(({ label, value }) => `${label}：${value}`).join('\n'),
    `選課內容：${count.value} 項\n${selectedCourses.value.map((course, index) => [
      `${index + 1}. ${course.title}`,
      `適用對象：${course.audience}`,
      `課程介紹：${course.description}`,
      `預期學習成效：${course.outcomes.join('；')}`,
      `預期產出：${course.output}`,
    ].join('\n')).join('\n\n')}`,
    '備註：本提案為初步規劃；職能主題為客製方向示例，實際課程範圍、時數、費用、授權與時程需另行確認。',
  ].join('\n\n'))

  function save() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds.value))
    }
    catch { /* 瀏覽器停用儲存空間時，僅保留在記憶體 */ }
  }

  /** 還原同一分頁先前的選課，只能在瀏覽器端呼叫。 */
  function restore() {
    try {
      const cached: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(cached)) selectedIds.value = [...new Set(cached.filter(id => coursesById.has(id)))]
    }
    catch { /* 忽略無法讀取或損毀的資料 */ }
  }

  function isSelected(id: string) {
    return selectedIds.value.includes(id)
  }

  function toggle(id: string) {
    if (isSelected(id)) selectedIds.value = selectedIds.value.filter(selected => selected !== id)
    else if (coursesById.has(id)) selectedIds.value = [...selectedIds.value, id]
    save()
  }

  function clear() {
    selectedIds.value = []
    save()
  }

  return { client, selectedIds, selectedCourses, count, info, text, isSelected, toggle, clear, restore }
}
