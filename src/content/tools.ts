/**
 * 常用工具站 —— 前 13 条沿用 2022 年旧站 library.html，地址与说明原样保留，
 * 顺序也没改：先是做图用的，再是查文档的。最后两条是后来补的。
 */
export type Tool = {
  no: string
  name: string
  desc: string
  url: string
}

export const tools: Tool[] = [
  { no: '01', name: '比特虫', desc: 'ICO 图标制作', url: 'https://www.bitbug.net/' },
  { no: '02', name: 'SIOE', desc: '颜色转码', url: 'https://www.sioe.cn/yingyong/yanse-rgb-16/' },
  { no: '03', name: 'TinyPNG', desc: '图片压缩', url: 'https://tinypng.com/' },
  { no: '04', name: 'Smallpdf', desc: 'PDF 压缩', url: 'https://smallpdf.com/cn' },
  { no: '05', name: 'World Vector Logo', desc: '品牌 Logo 素材', url: 'https://worldvectorlogo.com/' },
  { no: '06', name: '设计之家', desc: '矢量 Logo 素材', url: 'https://www.sj33.cn/sc/slsc/' },
  { no: '07', name: '自由字体', desc: '免费商用字体', url: 'https://ziyouziti.com/' },
  { no: '08', name: 'Pixabay', desc: '高清图片', url: 'https://pixabay.com/' },
  { no: '09', name: 'Swiper', desc: '轮播组件文档', url: 'https://www.swiper.com.cn/api/index.html' },
  { no: '10', name: 'Tailwind CSS', desc: 'CSS 框架文档', url: 'https://www.tailwindcss.cn/docs/installation' },
  { no: '11', name: 'MDN Web Docs', desc: 'Web 开发文档', url: 'https://developer.mozilla.org/zh-CN/docs/Web' },
  { no: '12', name: 'Unity', desc: '引擎手册', url: 'https://docs.unity.cn/cn/current/Manual/WhatsNew2021LTS.html' },
  { no: '13', name: 'Bootstrap', desc: '前端框架文档', url: 'https://v3.bootcss.com/' },
  { no: '14', name: 'Three.js', desc: 'WebGL 三维库', url: 'https://threejs.org/' },
  { no: '15', name: 'Framer Motion', desc: 'React 动效库', url: 'https://motion.dev/' },
]
