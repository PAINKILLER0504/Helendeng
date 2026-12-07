/**
 * 全站文案与个人信息 —— 只改这个文件，不用碰组件。
 *
 * 说明：姓名统一为 Helen；邮箱仍是旧站留下的 dengrui0504@163.com，
 * 换邮箱时只改下面这一行即可。
 */
export const site = {
  brand: 'HELEN',
  nameEn: 'HELEN',
  nameZh: 'Helen',
  role: '视觉设计师',
  roleEn: 'VISUAL DESIGNER',
  edition: '2026',
  email: 'dengrui0504@163.com',

  // 首屏大字：风格声明
  movement: 'Neo-Plasticism',

  // 首屏
  status: 'OPEN TO WORK',
  statement: '以网格、比例与字体排印，把品牌做成看得见的结构。',

  // 关于
  aboutTitle: '先定秩序，再谈表达。',
  aboutBody: [
    '本站把视觉变量限制在三类：线条、黑色字体与三原色。信息由黑线划分区域，层级由颜色的出现次数标记。',
    '可供调用的元素越少，比例、间距和对齐上的误差就越容易显现。这种限制是对布局判断的一种检验，因为结构问题无法被多余的装饰掩盖。',
  ],
  capabilities: [
    { zh: '品牌视觉', en: 'BRAND IDENTITY' },
    { zh: '版式设计', en: 'EDITORIAL' },
    { zh: '字体排印', en: 'TYPOGRAPHY' },
    { zh: '色彩系统', en: 'COLOR SYSTEM' },
    { zh: '视觉规范', en: 'DESIGN SYSTEM' },
    { zh: '印刷物料', en: 'PRINT & MERCH' },
  ],

  // 联系
  contactTitle: '一起做点\n东西。',
  contactLine: '有项目、有空缺，或者只是想聊聊，都欢迎。',

  // 页脚
  icp: { text: '蜀ICP备2022025264号', href: 'http://beian.miit.gov.cn' },
  builtWith: 'React · Vite · Tailwind · Motion',
} as const
