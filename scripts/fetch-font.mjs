/**
 * 一次性工具：把 Archivo 可变字体的 latin 子集下载到 public/fonts/。
 * 只为留下出处，构建过程不依赖它。
 * 字体许可：SIL Open Font License 1.1
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
const CSS = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400..900&display=swap'
const OUT = fileURLToPath(new URL('../public/fonts/', import.meta.url))

const css = await (await fetch(CSS, { headers: { 'User-Agent': UA } })).text()

// 取包含 latin 字符区间的那个 @font-face 块
const blocks = css.split('@font-face').slice(1)
const latin = blocks.find((b) => b.includes('U+0000-00FF')) ?? blocks.at(-1)
const url = latin?.match(/url\((https:[^)]+\.woff2)\)/)?.[1]

if (!url) {
  console.error('没有找到 woff2 地址')
  process.exit(1)
}

const buffer = Buffer.from(await (await fetch(url)).arrayBuffer())
await mkdir(OUT, { recursive: true })
await writeFile(fileURLToPath(new URL('../public/fonts/archivo-latin.woff2', import.meta.url)), buffer)
console.log(`已保存 archivo-latin.woff2  ${(buffer.length / 1024).toFixed(1)} KB`)
