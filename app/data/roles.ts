import type { Role } from '~/types'

export const roles: Role[] = [
  {
    name: '經營管理',
    focus: '從資訊到決策，建立可查核的管理摘要。',
    cases: [
      {
        title: '策略研究',
        description: '公開市場資料、競品觀察及策略議題彙整',
        output: '決策議題摘要',
      },
      {
        title: '經營數據',
        description: '從模擬營運數據辨識趨勢及待查核異常',
        output: '經營分析初稿',
      },
      {
        title: '會議決策',
        description: '整理決策、待辦、負責人及時間',
        output: '決策追蹤範本',
      },
    ],
  },
  {
    name: '業務與行銷',
    focus: '讓客戶理解價值，縮短從研究到內容初稿的準備時間。',
    cases: [
      {
        title: '客戶研究',
        description: '公開資訊整理與客戶情境需求假設',
        output: '客戶訪談提綱',
      },
      {
        title: '銷售提案',
        description: '將需求轉成價值主張與提案架構',
        output: '可編輯提案初稿',
      },
      {
        title: '內容行銷',
        description: '多受眾文案及視覺簡報規劃',
        output: '品牌內容草稿',
      },
    ],
  },
  {
    name: '專案與營運',
    focus: '讓工作進度、例外與待辦能被團隊共同追蹤。',
    cases: [
      {
        title: '專案會議',
        description: '將紀錄轉成決策、問題及行動清單',
        output: '會議追蹤範本',
      },
      {
        title: '流程診斷',
        description: '盤點高頻任務與人工確認節點',
        output: '流程改善地圖',
      },
      {
        title: '週報與回報',
        description: '從多來源進度資料整理管理摘要',
        output: '進度報告初稿',
      },
    ],
  },
  {
    name: '行政與人資',
    focus: '將重複性的文件作業整理為一致的方法。',
    cases: [
      {
        title: '知識整理',
        description: '以核准的員工手冊樣本整理常見問答',
        output: '附來源 FAQ',
      },
      {
        title: '培訓規劃',
        description: '依職能彙整學習需求、課程與評估方式',
        output: '學習地圖初稿',
      },
      {
        title: '行政文件',
        description: '建立文件草稿、分類與人工核對規則',
        output: '共用文件範本',
      },
    ],
  },
  {
    name: '財務與法務',
    focus: '強化資訊整理與查核，而非讓 AI 取代專業判斷。',
    cases: [
      {
        title: '費用資料',
        description: '整理模擬報表與異常金額',
        output: '待核對清單',
      },
      {
        title: '條款比對',
        description: '依核准的示範文件標記文字差異',
        output: '差異摘要及來源',
      },
      {
        title: '管理回報',
        description: '將核對結果轉為結構化摘要',
        output: '審閱用報告初稿',
      },
    ],
  },
  {
    name: '資訊與研發',
    focus: '從文件、知識到技術協作，建立安全且可驗證的 AI 工作方法。',
    cases: [
      {
        title: '技術文件',
        description: '彙整規格與待確認事項',
        output: '技術文件初稿',
      },
      {
        title: '知識查詢',
        description: '對核准的樣本資料建立引用與查核方法',
        output: '知識查詢示範',
      },
      {
        title: '開發協作',
        description: '以模擬程式情境整理測試需求與文件',
        output: '測試案例草稿',
      },
    ],
  },
]
