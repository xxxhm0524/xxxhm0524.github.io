// Date format types
export type DateFormat = 'YYYY-MM-DD' | 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'MONTH DAY YYYY' | 'DAY MONTH YYYY'

// Typography types
export type FontFamily = 'sans' | 'serif' | 'kai' | 'mono'
export type FontSize = 'sm' | 'md' | 'lg'

// Site info configuration type
export interface SiteInfo {
  website: string
  title: string
  author: string
  description: string
  language: string
}

// General settings configuration type
export interface GeneralSettings {
  contentWidth: string
  centeredLayout: boolean
  themeToggle: boolean
  fontSwitcher: boolean
  postListDottedDivider: boolean
  footer: boolean
  fadeAnimation: boolean
}

// Typography settings configuration type
export interface TypographySettings {
  defaultFont: FontFamily
  defaultSize: FontSize
  loadWebFonts: boolean
}

// Date settings configuration type
export interface DateSettings {
  dateFormat: DateFormat
  dateSeparator: string
  dateOnRight: boolean
}

// Post settings configuration type
export interface PostSettings {
  readingTime: boolean
  readingProgress: boolean
  toc: boolean
  imageViewer: boolean
  copyCode: boolean
  katex: boolean
  linkCard: boolean
}

// Giscus configuration type
export interface GiscusConfig {
  repo: string
  repoId: string
  category: string
  categoryId: string
  mapping: 'pathname' | 'url' | 'title' | 'og:title' | 'specific' | 'number'
  strict: '0' | '1'
  reactionsEnabled: '0' | '1'
  emitMetadata: '0' | '1'
  inputPosition: 'top' | 'bottom'
  lang: string
  loading: 'lazy' | 'eager'
}

// Comment settings configuration type
export interface CommentSettings {
  enabled: boolean
  provider: 'giscus'
  giscus: GiscusConfig
}

// Theme configuration type
export interface ThemeConfig {
  site: SiteInfo
  general: GeneralSettings
  typography: TypographySettings
  date: DateSettings
  post: PostSettings
  comments: CommentSettings
}
