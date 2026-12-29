import { toString } from 'mdast-util-to-string'

/**
 * Remark plugin to accurately calculate CJK + Latin word count and reading time
 */
export default function remarkReadingTime() {
  return function (tree, file) {
    const textOnPage = toString(tree)

    // Count CJK ideographs (Chinese, Japanese Kanji, Korean Hanja)
    const cjkMatches = textOnPage.match(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g) || []
    const cjkCount = cjkMatches.length

    // Count Latin/alphanumeric words outside CJK
    const latinText = textOnPage.replace(/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/g, ' ')
    const latinWords = latinText.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []
    const latinCount = latinWords.length

    const totalUnits = cjkCount + latinCount
    // Average comfortable reading speed: ~320 CJK chars/min, ~220 Latin words/min
    const estimatedMinutes = cjkCount / 320 + latinCount / 220
    const minutes = Math.max(1, Math.round(estimatedMinutes))

    const formattedUnits = totalUnits.toLocaleString('en-US')
    const text =
      cjkCount > 0 ? `约 ${minutes} 分钟 · ${formattedUnits} 字` : `${minutes} min read · ${formattedUnits} words`

    file.data.astro.frontmatter.minutesRead = text
    file.data.astro.frontmatter.readingTime = {
      text,
      minutes,
      time: Math.round(estimatedMinutes * 60 * 1000),
      words: totalUnits
    }
  }
}
