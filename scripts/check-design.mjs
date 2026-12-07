#!/usr/bin/env node
/**
 * 设计守门脚本（零依赖）
 *
 * 目的：挡住「顺手写个样式」——所有视觉值必须来自 tokens.css / tailwind.config.ts。
 * 用法：npm run check（构建前也会跑）
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const SRC = fileURLToPath(new URL('../src/', import.meta.url))

const RULES = [
  {
    name: '硬编码色值 —— 用语义类名（bg-surface / text-muted…）',
    pattern: /#[0-9a-fA-F]{3,8}\b/,
  },
  {
    name: 'Tailwind 任意值 —— 先注册进 tailwind.config.ts',
    pattern: /\b[a-z][a-z0-9-]*-\[[^\]]+\]/,
  },
  {
    name: '圆角 —— 本设计恒为 0',
    pattern: /\brounded-(?!none\b)[a-z0-9[]/,
  },
  {
    name: '行内 px —— 用间距 token 或 CSS 变量',
    pattern: /style=\{\{[^}]*?\d+px[^}]*?\}\}/,
  },
]

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await walk(full)))
    else if (/\.(tsx|jsx)$/.test(entry.name)) out.push(full)
  }
  return out
}

const files = await walk(SRC)
const problems = []

for (const file of files) {
  const lines = (await readFile(file, 'utf8')).split('\n')
  lines.forEach((line, index) => {
    for (const rule of RULES) {
      if (rule.pattern.test(line)) {
        problems.push({
          file: relative(SRC, file),
          line: index + 1,
          rule: rule.name,
          text: line.trim().slice(0, 120),
        })
      }
    }
  })
}

if (problems.length === 0) {
  console.log(`✓ 设计检查通过（${files.length} 个文件，无硬编码样式）`)
  process.exit(0)
}

console.error(`✗ 发现 ${problems.length} 处硬编码样式：\n`)
for (const p of problems) {
  console.error(`  ${p.file}:${p.line}  ${p.rule}`)
  console.error(`    ${p.text}\n`)
}
process.exit(1)
