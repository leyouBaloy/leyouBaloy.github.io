# 博客优化 TODO

> 由 Codex 自动巡检和更新

## 已实现功能

### 高优先级

- [x] **优化 Header** - 头像、名字、座右铭、星球层级和导航位置已优化
- [x] **URL 优化** - 文章使用短 slug 路由，支持 frontmatter 手动指定 slug，未指定时自动生成 8 位 hash
- [x] **暗色模式支持** - 支持跟随系统初始主题和手动切换
- [x] **搜索功能增强** - 生成全文搜索索引，归档页支持标题、标签、摘要、正文搜索
- [x] **评论系统** - 文章页已集成 Giscus
- [x] **文章目录** - 文章页自动生成悬浮 TOC

### 中优先级

- [x] **代码块优化** - 语言显示、复制按钮、复制状态反馈已实现
- [x] **图片灯箱** - Markdown 图片支持点击放大预览
- [x] **文章分享** - 文章页支持复制链接、微博、X 和系统分享
- [x] **阅读进度条** - 页面滚动显示阅读进度
- [x] **字数统计** - 文章页显示字数和预计阅读时间

### 低优先级

- [x] **RSS 订阅** - 自动生成 `public/rss.xml`
- [x] **sitemap** - 自动生成 `public/sitemap.xml`
- [x] **文章过期提示** - 发布超过两年的文章显示提醒
- [x] **相关推荐** - 文章底部按标签推荐相关文章

## 本轮新增并完成的优化

- [x] **元数据健壮性** - metadata 增加 `updatedAt`、`wordCount`、`readingTime`、`searchContent`
- [x] **归档页全文搜索** - 读取 `search_index.json`，支持正文命中
- [x] **文章页信息条** - 显示分类、发布时间、更新时间、字数和阅读时间
- [x] **首页性能细节** - 移除瀑布流调试输出，卸载时清理 resize 监听
- [x] **构建兼容性** - 避免在 SSG 阶段直接创建浏览器专属对象
- [x] **代码清理** - 移除部分未使用 import，降低构建警告噪音
- [x] **暗色样式补齐** - 为文章分享按钮和相关推荐补充暗色模式样式
- [x] **搜索命中片段** - 搜索结果展示正文命中上下文，方便判断是否打开文章

## 重点规划：全站视觉改版（Nordic Impasto × Minimalist UI）

目标：全站统一为「北欧厚涂绘本插画 × 极简现代软件 UI」风格（参考 `kettu.sh` 与 `noon-day.webp`），完整规范见 [DESIGN.md](./DESIGN.md)。

- [x] **视觉规范落盘** - 新建 `DESIGN.md`，并在 `AGENTS.md` / `BLOG_TODO.md` 中建档关联
- [x] **阶段一：设计令牌与字体底座** - 重构 `src/assets/glass.css` 为冷白/深墨 + 狐狸橙语义令牌，接入 `Manrope` / `Inter` / `JetBrains Mono` 字体栈
- [x] **阶段二：厚涂油画背景素材集** - 制作/整理晴日、正午、黄昏、蓝调、深夜浅/深双套 `.webp` 插画存入 `public/images/paint/`
- [x] **阶段三：全局框架换肤（保留原骨架）** - 保留 `900px` 骨架、`PageHead` 3D 轨道头像/设置面板/悬浮胶囊 `Nav`、右下角主题钮与紧凑 `Foot`，统一替换为厚涂插画皮肤与北欧语义令牌
- [x] **阶段四：全站页面统一焕新（保留原骨架）** - 统一 `HomeView`、`PostView`（含 `MarkdownRenderer` / `CodeBlock` / `TableOfContents` / `GlassComments`）、`ArchiveView`、`MediaView`、`LinksView`、`AboutView`、`GossipCard` / `GossipStats` / `StatsPanel` / `TimelineItem` / `ShowCard`
- [x] **阶段五：双主题与响应式验收** - 桌面/移动端截图走查、浅深色联动、文字对比度与 `prefers-reduced-motion` 检查

## 后续可继续做

- [ ] **搜索体验升级** - 搜索关键词在命中片段中高亮显示
- [ ] **RSS 内容增强** - RSS item 输出更完整的摘要或 HTML 内容
- [ ] **站内统计面板** - 展示总字数、年份分布、热门标签趋势
- [ ] **文章封面规范化** - 为无封面的文章生成统一占位图或渐变封面
- [ ] **无障碍优化** - 为图标按钮补充更完整的 aria-label 和键盘焦点样式

## GitHub Trending 发现

### 可参考的优秀项目

| 项目 | 描述 | 可借鉴点 |
|------|------|----------|
| [vueuse/vueuse](https://github.com/vueuse/vueuse) | Vue3 组合式工具库 | 实用的组合式函数 |
| [unocss/unocss](https://github.com/unocss/unocss) | 原子化 CSS 引擎 | 快速样式方案 |
| [vuejs/core](https://github.com/vuejs/core) | Vue3 核心 | 学习 Vue 最佳实践 |

### AI/LLM 相关

| 项目 | 描述 | 博客话题 |
|------|------|----------|
| [ollama/ollama](https://github.com/ollama/ollama) | 本地运行大模型 | 本地部署 LLM 教程 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | LLM 应用框架 | RAG 实践 |

## 更新日志

- 2026-03-11: 创建 TODO 文档
- 2026-03-11: 添加 Header/主页/关于我/文章页/URL 优化
- 2026-03-11: 完成 Header 优化（头像动画、渐变文字、社交图标）
- 2026-03-11: 完成关于我页面优化（技术栈、博客历程、CTA 按钮）
- 2026-03-12: 完成见闻录板块（书籍电影分类）
- 2026-03-12: 完成暗色模式支持（跟随系统+手动切换）
- 2026-03-12: 代码块复制按钮已有
- 2026-05-08: 完成 TODO 巡检，补齐全文搜索、RSS、sitemap、阅读信息、分享、过期提示、相关推荐和若干现有功能优化
- 2026-12-25: 确定全站视觉改版方向（北欧厚涂绘本插画 × 极简现代 UI，参考 kettu.sh），新增 DESIGN.md 并在 AGENTS.md / BLOG_TODO.md 建档
- 2026-12-25: 完成阶段一（设计令牌与字体底座）：接入自托管 `Manrope` / `Inter` / `JetBrains Mono` 可变字体，新建 `src/assets/tokens.css`，重构 `src/assets/glass.css` 为语义桥接层并收敛 `App.vue` 与等宽字体样式
- 2026-12-25: 调整阶段三为「只换风格皮肤、不换博客骨架」：完整恢复 `900px` 主栏、`PageHead` 3D 轨道头像/宇宙设置/悬浮胶囊 `Nav`、右下角主题钮与紧凑 `Foot` 骨架，保留厚涂油画素材、北欧色板与字体栈皮肤
- 2026-12-25: 完成阶段四与阶段五：统一文章页、代码块（含深色语法高亮）、归档、见闻录、关于我、碎碎念、统计、评论与时间轴组件至北欧厚涂 × 狐狸暖橙令牌，保留全部原有骨架与文案
