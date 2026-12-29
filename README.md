# 留白 · Notes

基于开源极简 Astro 博客主题 [`the3ash/astro-chiri`](https://github.com/the3ash/astro-chiri) 深度精修的个人写作博客。保留克制留白与安静现代的视觉气质，并补全多字体切换、精细杂志级插图排版、Giscus 评论系统与中文写作脚手架。

## 特性一览

- **极简精细的阅读体验**：居中黄金行长、顶部极细阅读进度条、宽屏浮现目录、中英文自动留隙、数字等宽对齐与首页标签流式筛选。
- **个人风格「水墨流光」动态交互**：
  - 右上角垂线「白昼白云 / 星夜星辰」主题装置：悬停放大浮动，点击向上收起并触发丝滑全屏圆形流光换肤，另一枚挂件随垂线弹性落下。
  - 点击同心水墨波纹、交互元素内部流光波、纸面环境微光、首页文章列表悬浮轨道与滚动渐显编排（完整支持 `prefers-reduced-motion`）。
- **多字体系统**：
  - 读者可随时点击右上角 `Aa` 在 **现代无衬（Sans）/ 书卷衬线（Serif）/ 人文楷韵（Kai）/ 等宽手记（Mono）** 与三档字号间切换。
  - 单篇文章可在 frontmatter 中设置默认 `font`。
  - 文章内部可通过 `<Font family="..." />` 混排局部字体。
- **精细插图排版**：
  - 支持标准 Markdown 图注与点击灯箱缩放（含多图键盘 `←` / `→` 翻页与题注展示）。
  - 内置 `<Figure />`（支持 `compact | normal | wide | full` 破格宽图与 `gallery` 画廊装裱）、`<ImageGrid />`（2~3 栏并置画廊）、`<MediaSplit />`（杂志风图文并排）。
- **评论系统**：内置 Giscus（GitHub Discussions）集成并自动同步明暗主题；未填写仓库配置前，本地预览自动启用交互式本地评论区，方便直观验收。
- **可持续更新**：纯 Markdown / MDX 文件管理，支持 `pnpm new` 一键生成中文/英文新文章与草稿，内置 GitHub Actions 自动部署至 GitHub Pages。

## 快速开始

```bash
# 1. 安装依赖
pnpm install

# 2. 本地启动预览
pnpm dev

# 3. 生产构建与类型检查
pnpm build
```

## 日常写作与更新

```bash
# 新建一篇支持插图与字体组件的 MDX 文章
pnpm new "关于光影与留白的笔记" --slug light-notes --tags "随笔,设计" --font serif

# 新建一篇纯 Markdown 文章
pnpm new "冬日短记" --slug winter-note --md --font kai

# 新建一篇草稿（以 _ 开头，发布前去掉下划线即可公开）
pnpm new "未完成的草稿" --slug wip --draft
```

## 关键配置文件

- **站点信息、字体默认值与 Giscus 评论配置**：`src/config.ts`
- **首页个人简介**：`src/content/about/about.md`
- **文章目录**：`src/content/posts/`
- **插图资源目录**：`public/images/`
- **GitHub Pages 自动部署**：`.github/workflows/deploy.yml`
