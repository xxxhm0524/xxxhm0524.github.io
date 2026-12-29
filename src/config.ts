import type { ThemeConfig } from './types'

export const themeConfig: ThemeConfig = {
  // SITE INFO ///////////////////////////////////////////////////////////////////////////////////////////
  // 站点基础信息：上线前可在此一键修改域名、名称、作者与简介
  site: {
    website: 'https://xxxhm0524.github.io/', // 你的博客域名（用于 RSS、Sitemap 与 OpenGraph）
    title: 'Tianyi Zhang', // 博客标题
    author: 'Tianyi Zhang', // 作者署名（与 OpenReview 英文全名保持一致）
    description:
      'Personal academic homepage of Tianyi Zhang (Hongshen Honors School, Chongqing University). Research interests: Data Compression and Efficient LLM Inference.', // 站点描述
    language: 'en' // 首次访问默认语言（'en' 便于 OpenReview 等国际访问者阅览；访客可随时点击右上角 EN / 中 切换并记住偏好）
  },

  // GENERAL SETTINGS ////////////////////////////////////////////////////////////////////////////////////
  general: {
    contentWidth: '38rem', // 正文阅读宽度（38rem 兼顾中文约 38~42 字/行的黄金行长与插图呼吸感）
    centeredLayout: true, // 居中极简布局（false 为左对齐）
    themeToggle: true, // 显示明暗主题切换按钮
    fontSwitcher: true, // 显示多字体与字号切换面板
    postListDottedDivider: false, // 首页文章列表使用极细实线（true 为点线）
    footer: true, // 显示页脚
    fadeAnimation: true // 开启页面平滑过渡动效
  },

  // TYPOGRAPHY SETTINGS /////////////////////////////////////////////////////////////////////////////////
  // 支持四种风格字体：'sans'（现代无衬）| 'serif'（书卷衬线）| 'kai'（人文楷韵）| 'mono'（等宽手记）
  typography: {
    defaultFont: 'sans', // 全站默认字体（单篇文章亦可在 frontmatter 中用 font 字段覆写）
    defaultSize: 'md', // 默认字号：'sm' | 'md' | 'lg'
    loadWebFonts: true // 加载在线中英文字体（离线或受限网络会自动回退到本地高清字体）
  },

  // DATE SETTINGS ///////////////////////////////////////////////////////////////////////////////////////
  date: {
    dateFormat: 'YYYY-MM-DD', // 日期格式
    dateSeparator: '.', // 日期分隔符：. - /
    dateOnRight: true // 首页文章日期居右对齐
  },

  // POST SETTINGS ///////////////////////////////////////////////////////////////////////////////////////
  post: {
    readingTime: true, // 显示中英文精准字数与预计阅读时间
    readingProgress: true, // 文章页顶部极细阅读进度线
    toc: true, // 宽屏左侧浮现极简目录
    imageViewer: true, // 点击插图进入灯箱缩放预览（支持键盘左右翻页与题注显示）
    copyCode: true, // 代码块一键复制
    linkCard: true, // 外链卡片
    katex: true // KaTeX 数学公式渲染
  },

  // COMMENTS SETTINGS (Giscus) //////////////////////////////////////////////////////////////////////////
  // 前往 https://giscus.app/zh-CN 绑定你的 GitHub 仓库后，填入 repo、repoId、categoryId 即可启用真实评论。
  // 未填写时，本地预览将自动展示高保真的交互式本地评论区，方便预览排版与测试留言体验。
  comments: {
    enabled: true,
    provider: 'giscus',
    giscus: {
      repo: '', // 例：'xxxhm0524/xxxhm0524.github.io'
      repoId: '', // 例：'R_kgDOxxxxxxx'
      category: 'Announcements',
      categoryId: '', // 例：'DIC_kwDOxxxxxxx'
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '1',
      emitMetadata: '0',
      inputPosition: 'top',
      lang: 'zh-CN',
      loading: 'lazy'
    }
  }
}
