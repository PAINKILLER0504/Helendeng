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
