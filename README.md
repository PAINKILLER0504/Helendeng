# Helen · 视觉设计师 / 个人网页

蒙德里安（De Stijl）方法构建的单页个人作品集。React 18 + Vite 5 + TypeScript + Tailwind CSS 3 + Motion。

## 跑起来

```bash
npm install     # 依赖已装好，换机器时才需要
npm run dev     # http://127.0.0.1:5173
npm run build   # 产出 dist/
npm run check   # 设计守门：挡住硬编码色值 / 任意值 / 圆角
```

Node 版本：18 即可（Vite 7 需要 Node 20+，本项目特意停在 Vite 5 以匹配本机环境）。

## 改内容（不用碰组件）

| 想改什么 | 改哪里 |
|---|---|
| 名字、角色、邮箱、状态、自述、能力 | `src/content/site.ts` |
| 常用工具站（13 条，来自 2022 旧站 library.html） | `src/content/tools.ts` |
| 作品（现在为空，页面自动显示「整理中」版式） | `src/content/works.ts` |
| 颜色、字号、行高、线宽、圆角、缓动 | `src/styles/tokens.css` + `tailwind.config.ts` |
| 色块构图（首屏 / 作品位 / 关于） | `src/styles/compositions.css` |
| 版式留白与节奏 | `src/styles/tokens.css` 里的 `--page-pad`、`--section-gap`、`--grid-gap` |

### 加一件作品

在 `src/content/works.ts` 里往 `works` 数组加一条：

```ts
{
  id: '01',
  title: '项目名',
  category: '品牌设计',
  year: '2025',
  role: '视觉设计 / 独立完成',
  summary: '一句话说清解决了什么问题。',
  result: '上线后转化 +18%',
  cover: '/works/01.webp',   // 放进 public/works/，4:3，小于 400KB
}
```

作品区会自动从「整理中」变成两列网格，不需要改组件。

## 部分作品弹窗

作品区的「查看部分作品」按钮会打开一个全屏弹窗，内容在 `src/content/works.ts` 的 `showcases` 数组里，加一组就多一个标签页。

- 图片放在 `public/works/<id>/`，`01.webp`、`02.webp`…
  - `iby/`：提案重做，5 组「原稿 / 改后」对照，每张 720×520，共约 244KB
  - `bamboo/`：竹丝扣瓷工艺拍摄，横版 1600×900，6 张共约 670KB
- `kind: 'compare'` 的组会按对并排：宽屏左右（左原稿、右改后），窄屏上下
- `kind: 'photos'` 的组是单列大图
- 弹窗关闭时整棵子树卸载，图片不会在首屏加载
- 支持 ESC 关闭、点背景关闭、Tab 在弹窗内循环、关闭后焦点回到触发按钮

## 首屏的钟

2022 年旧站那只「蒙德里安时钟」，放在原来首屏大字的位置。

它不是一个方块里塞四个色块，而是 **7 段黑线 + 4 个色块**：中间一条竖线向上伸出去、
左边那条竖线向下伸出去，所以整体是 410 × 614 的瘦高构图。坐标是从原稿截图逐像素量出来的：

```
viewBox  32 82 410 614          // 只裁掉了原 270×400 画布四周的空白
竖线     x=32/92/256/426  宽 16
横线     y=166/240/560    高 16
色块     蓝 48,256,44,304 · 白 108,182,148,58
        红 272,182,154,58 · 黄 108,256,148,304
轴心     196, 292
指针     时 50 · 分 125 · 秒 135（原稿 35/60/90 的等比）
```

- 指针每秒钟重算角度；`prefers-reduced-motion` 不影响它（不是过渡动画，是位置）
- 秒针是纯红细线，和原稿一致
- 中心点是「纸色底 + 黑环 + 红心」，对应原稿那两个叠在一起的伪元素

尺寸用视口算（`height: min(56svh, 560px)`），不依赖父级百分比——百分比会在网格里解析成整格高度而溢出。

## 改设计规范

三层结构，只改上层就能全站生效：

1. `tokens.css` 的「1 原始值」——纸色、墨色、三原色
2. `tokens.css` 的「2 语义值」——`--surface` / `--text` / `--accent`…
3. `tailwind.config.ts` 把语义值映射成 `bg-surface`、`text-muted`、`border-rule` 这类类名

组件里禁止出现 `#fff`、`w-[327px]`、`rounded-lg`。`npm run check` 会逐行扫描并在构建前拦下来。

## 三条硬约束

- **圆角恒为 0**：`tailwind.config.ts` 里整条圆角比例尺被删掉了，`rounded-lg` 这类类名根本不存在。
- **线只有两档**：`border-hair`（2px）与 `border-frame`（5–8px）。
- **彩色只做块**：红色对纸色对比度 4.3:1、黄色 1.5:1，只用于色块和大号数字；正文与链接用墨色或蓝色。

## 动效

只有一套：`motion/react`。四个动作——遮罩揭示、滚动入场、状态翻转、共享元素。

全站统一 24px 位移、480ms 入场、`cubic-bezier(.16,1,.3,1)`。
`prefers-reduced-motion: reduce` 时全部退化为瞬时切换（`MotionConfig reducedMotion="user"` + CSS 兜底）。

## 目录

```
src/
├─ content/      site.ts  tools.ts  works.ts
├─ styles/       tokens.css  index.css  compositions.css
├─ components/   Header  Footer  Clock  Reveal
├─ sections/     Hero  Tools  Work  About  Contact
└─ lib/          useLocalTime.ts
scripts/
├─ check-design.mjs   设计守门（零依赖）
└─ fetch-font.mjs     Archivo 字体子集的一次性下载脚本
```

页面顺序：首屏 → 工具 → 作品 → 关于 → 联系，编号 01–04 与此一致。

## 待办

- [ ] 填 `works.ts`，替换「作品整理中」版式
- [ ] 确认城市、到岗时间是否要写进首屏
- [ ] 如部署到新域名，页脚的备案号需要相应调整
