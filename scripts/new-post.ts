/**
 * Create a new post with frontmatter (supports Chinese & English titles)
 * Usage:
 *   pnpm new "关于光影的笔记" --slug light-notes --tags "随笔,摄影" --font serif
 *   pnpm new "My Essay" --md --draft
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import process from 'node:process'

const rawArgs = process.argv.slice(2)

let isDraft = false
let useMd = false
let customSlug = ''
let font = 'sans'
let tagsRaw = ''
const titleParts: string[] = []

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i]
  if (arg === '--draft' || arg === '-d') {
    isDraft = true
  } else if (arg === '--md') {
    useMd = true
  } else if (arg === '--mdx') {
    useMd = false
  } else if (arg === '--slug' && rawArgs[i + 1]) {
    customSlug = rawArgs[++i]
  } else if (arg === '--font' && rawArgs[i + 1]) {
    const val = rawArgs[++i]
    if (['sans', 'serif', 'kai', 'mono'].includes(val)) {
      font = val
    }
  } else if (arg === '--tags' && rawArgs[i + 1]) {
    tagsRaw = rawArgs[++i]
  } else if (!arg.startsWith('--')) {
    titleParts.push(arg)
  }
}

const rawTitle = titleParts.join(' ').trim() || '未命名文章'
if (rawTitle.startsWith('_')) {
  isDraft = true
}
const displayTitle = rawTitle.replace(/^_+/, '')

const today = new Date().toISOString().split('T')[0]

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

const baseSlug = sanitizeSlug(customSlug || displayTitle) || `${today}-post`
const ext = useMd ? 'md' : 'mdx'

let finalName = `${isDraft ? '_' : ''}${baseSlug}`
let fullPath = join('src/content/posts', `${finalName}.${ext}`)

// Avoid overwriting when auto-generating dated slugs
if (!customSlug && existsSync(fullPath)) {
  let idx = 2
  while (existsSync(join('src/content/posts', `${finalName}-${idx}.${ext}`))) {
    idx++
  }
  finalName = `${finalName}-${idx}`
  fullPath = join('src/content/posts', `${finalName}.${ext}`)
}

if (existsSync(fullPath)) {
  console.error(`⚠️ 文件已存在: ${fullPath}`)
  process.exit(1)
}

mkdirSync(dirname(fullPath), { recursive: true })

const tags = tagsRaw
  ? tagsRaw
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean)
  : ['随笔']

const tagsYaml = `[${tags.map((t) => `'${t.replace(/'/g, "\\'")}'`).join(', ')}]`
const escapedTitle = displayTitle.replace(/'/g, "\\'")

const mdxHint = useMd
  ? ''
  : `import Figure from '@/components/editorial/Figure.astro'
import ImageGrid from '@/components/editorial/ImageGrid.astro'
import MediaSplit from '@/components/editorial/MediaSplit.astro'
import Font from '@/components/editorial/Font.astro'
import Callout from '@/components/editorial/Callout.astro'

`

const content = `---
title: '${escapedTitle}'
pubDate: '${today}'
summary: ''
tags: ${tagsYaml}
font: '${font}'
---

${mdxHint}从这里开始写作……
`

try {
  writeFileSync(fullPath, content, 'utf-8')
  if (isDraft) {
    console.log(`📝 已创建草稿: ${fullPath}`)
  } else {
    console.log(`✅ 已创建文章: ${fullPath}`)
  }
} catch (error) {
  console.error('⚠️ 创建文章失败:', error)
  process.exit(1)
}
