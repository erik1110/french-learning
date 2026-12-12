// Sidebar / bottom-bar navigation: one entry per top-level view.

export const NAV = [
  {
    title: '學習',
    items: [
      { tab: 'home', path: '/home', icon: '🏠', label: '首頁' },
      { tab: 'course', path: '/course', icon: '🗺️', label: '學習路徑' },
      { tab: 'lessons', path: '/lessons', icon: '📅', label: '課程複習' },
      { tab: 'exchange', path: '/exchange', icon: '🤝', label: 'Language Exchange' },
    ],
  },
  {
    title: '練習',
    items: [
      { tab: 'game', path: '/game', icon: '🎮', label: '巴黎生活' },
      { tab: 'speaking', path: '/speaking', icon: '🗣️', label: '發音練習' },
      { tab: 'review', path: '/review', icon: '🔁', label: '每日複習', badge: 'due' },
      { tab: 'cards', path: '/cards', icon: '📇', label: '單字卡' },
      { tab: 'quiz', path: '/quiz', icon: '✏️', label: '牛刀小試' },
      { tab: 'bank', path: '/bank', icon: '⭐', label: '我的單字庫' },
      { tab: 'sentences', path: '/sentences', icon: '💭', label: '我的句子' },
    ],
  },
  {
    title: '查詢',
    items: [
      { tab: 'search', path: '/search', icon: '🔍', label: '搜尋' },
      { tab: 'units', path: '/units', icon: '🔢', label: '單元主題' },
      { tab: 'grammar', path: '/grammar', icon: '📘', label: '文法教學' },
      { tab: 'verbs', path: '/verbs', icon: '🔧', label: '動詞變化' },
      { tab: 'dialogues', path: '/dialogues', icon: '💬', label: '情境對話' },
    ],
  },
]

export const ALL_NAV = NAV.flatMap((g) => g.items)
export const BOTTOM_NAV = ['home', 'course', 'game', 'review'].map((t) =>
  ALL_NAV.find((i) => i.tab === t),
)
