/**
 * 作品列表。空数组时，作品区显示「整理中」的版式；
 * 往里加一条，页面就自动变成作品网格，不需要改组件。
 *
 * 一条作品需要的字段：
 *   id        01 / 02 / 03
 *   title     项目名
 *   category  品牌设计 / 版式 / 视觉规范
 *   year      2025
 *   role      你在这件作品里的角色
 *   summary   一句话说清解决了什么问题（≤40 字）
 *   result    可验证的结果（上线后转化 +18% 这类，没有就写学到了什么）
 *   cover     图片路径，放在 public/works/ 下，建议 4:3、WebP
 */
export type Work = {
  id: string
  title: string
  category: string
  year: string
  role: string
  summary: string
  result: string
  cover?: string
}

export const works: Work[] = []

type ShowcaseBase = {
  id: string
  title: string
  subtitle: string
  category: string
  note: string
}

type PhotoShowcase = ShowcaseBase & {
  kind: 'photos'
  slides: { no: string; src: string }[]
}

/** 一组对照：每项是「原稿 + 改后」两张，宽屏左右并排，窄屏上下堆叠 */
type CompareShowcase = ShowcaseBase & {
  kind: 'compare'
  slides: { no: string; before: string; after: string }[]
}

export type Showcase = PhotoShowcase | CompareShowcase

/**
 * 「查看部分作品」弹窗里的内容，加一组就在这里加一条。
 * 图片放在 public/works/<id>/，命名 01、02…（WebP）。
 */
export const showcases: Showcase[] = [
  {
    kind: 'compare',
    id: 'iby',
    title: 'IBY · HAIR 好好洗头',
    subtitle: '门店提案重做',
    category: '版式 / 提案设计',
    note: '同一份提案，左边是他做的，右边是我改的。',
    slides: [
      { no: '01', before: '/works/iby/01-a.webp', after: '/works/iby/01-b.webp' },
      { no: '02', before: '/works/iby/02-a.webp', after: '/works/iby/02-b.webp' },
      { no: '03', before: '/works/iby/03-a.webp', after: '/works/iby/03-b.webp' },
      { no: '04', before: '/works/iby/04-a.webp', after: '/works/iby/04-b.webp' },
      { no: '05', before: '/works/iby/05-a.webp', after: '/works/iby/05-b.webp' },
    ],
  },
  {
    kind: 'photos',
    id: 'bamboo',
    title: '竹丝扣瓷',
    subtitle: '工艺拍摄',
    category: '摄影 / 工艺记录',
    note: '华美竹编·宣传画册拍摄：记录瓷胎竹编从备丝到扣瓷的全流程',
    slides: [
      { no: '01', src: '/works/bamboo/01.webp' },
      { no: '02', src: '/works/bamboo/02.webp' },
      { no: '03', src: '/works/bamboo/03.webp' },
      { no: '04', src: '/works/bamboo/04.webp' },
      { no: '05', src: '/works/bamboo/05.webp' },
      { no: '06', src: '/works/bamboo/06.webp' },
    ],
  },
]
