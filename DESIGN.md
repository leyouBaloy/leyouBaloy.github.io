# 全站视觉设计规范（DESIGN.md）

> 参考灵感：[kettu.sh/zh-CN](https://www.kettu.sh/zh-CN/) 及背景画基准 [noon-day.webp](https://www.kettu.sh/images/paint/noon-day.webp)
> 适用范围：`www.imbailey.cn` 全站视图、组件、排版、主题与插画素材
> 状态：已定稿方向，待分阶段落地（跟踪进度见 [BLOG_TODO.md](./BLOG_TODO.md)）

---

## 1. 核心定位与设计哲学

### 风格定名
**「北欧厚涂绘本插画 × 极简现代软件 UI」（Minimalist Nordic Impasto × Calm Modern UI）**

### 核心原则
1. **只换风格皮肤，不换博客骨架**：严格保留博客原有的布局骨架与交互习惯（`900px` 居中主栏、`PageHead` 3D 轨道头像 + 宇宙设置 + 底部悬浮胶囊 `Nav`、右下角主题切换钮、页面内紧凑 `Foot`、各页面既有版块与文案），仅通过**背景画、插画、色彩令牌、字体、材质质感与动效**统一为目标风格。
2. **情绪与理性对撞**：用带有温暖笔触肌理的北欧厚涂插画作为视觉情绪锚点，在其上叠加克制、精密的现代界面组件，彻底告别旧版“通用紫色/青色弥散渐变 + 全局毛玻璃堆砌”的风格。
3. **光影与时间流转叙事**：浅/深主题与页首、页脚、卡片间按一天中的光线自然过渡——**晴日雪原 → 深钴暖光小屋 → 深夜星空**。
4. **整体联动双主题**：浅色（Light）与深色（Dark）不只是反色，而是**色彩令牌 + 插画场景**同步切换。
5. **全站语言绝对统一**：所有页面（首页、文章详情、归档、见闻录、友链、关于我、简历）必须共享同一套设计令牌、圆角阶梯、字体栈和插画美术标准。

---

## 2. 背景画与插画美术规范（Impasto Art Direction）

### 参考基准
- **基准样本**：`https://www.kettu.sh/images/paint/noon-day.webp`（原始尺寸 `1536 × 1024`，3:2 横幅比例）。

### 核心画面特征
- **厚涂物理肌理（Impasto）**：模拟厚重油画 / 刮刀丙烯的堆叠质感，清晰可见大号平头笔 / 刮刀的鬃毛纹理（bristle texture）、微微凸起的颜料边脊（raised paint ridges）与极其细微的侧光投影。
- **统一的块面笔触**：天空与云层避免平滑数码渐变，沿统一斜向大笔拖刷成块；树林用短促的厚涂点画，既有手工温度又保持秩序感。
- **极简北欧绘本构图**：山丘、雪坡、松林高度几何化和层叠化；**左右松林或景物自然向两边收拢形成“画框”，中央大面积留白**，专门为前景文字和悬浮毛玻璃卡片留出干净的视觉重心。
- **奶油粉彩冷调 + 暖色地平线**：整体像在颜料中混入大量钛白，呈现高明度、低饱和的奶油粉彩色（天蓝、薰衣草紫、奶油白、灰青松绿）；地平线正中压一抹柔和的暖蜜桃 / 杏色霞光，平衡冷暖并拉开景深。

### 素材目录与博客光影分配
建议统一以压缩良好的 `.webp` 格式存放在 `public/images/paint/`，浅色与深色成对命名（`*-day.webp` / `*-night.webp`）：

| 场景光影 | 建议文件名 | 对应博客位置 | 氛围描述 |
| :--- | :--- | :--- | :--- |
| 晴日雪原 | `hero-day.webp` / `hero-night.webp` | 首页首屏 Hero / `PageHead.vue` | 浅色为晴朗冰蓝天空与层叠雪原；深色为深钴暮色天空与暖光小屋 |
| 正午山林 | `noon-day.webp` / `noon-night.webp` | 首页内容舞台、碎碎念 / 打卡高亮区 | 斜向云层笔触、两侧深灰绿松林围合、暖蜜桃地平线 |
| 黄昏晚霞 | `dusk-day.webp` / `dusk-night.webp` | 归档页 / 见闻录头部舞台横幅 | 粉紫与靛青渐变暮色、远处温暖灯火点缀 |
| 蓝调暮色 | `blue-day.webp` / `blue-night.webp` | 友链页 / 关于我头部横幅 | 静谧深蓝雪景与汇聚的视觉引导线 |
| 深夜星空 | `night-sky.webp`（或纯 CSS `#0a1130` 渐变叠加） | 全局页脚 `Foot.vue` + 底部收尾 CTA | 深蓝夜空，顶部大圆角与页面主内容自然衔接 |

### 可复用 AI 生图 Prompt 模板

**正向核心词（英文）：**
```text
Minimalist Nordic winter landscape illustration, thick impasto oil painting and heavy acrylic palette knife texture, visible bristle strokes and raised paint ridges with subtle micro-shadows, stylized layered rolling snow hills, symmetrical dark muted pine trees framing the left and right edges, diagonal flat-brush cloud strokes across the sky, calm open negative space in the center for UI overlay, creamy pastel periwinkle blue, soft lavender, cream white, slate pine green, delicate soft peach horizon glow, clean modern storybook composition, serene and tactile, 3:2 aspect ratio
```

**深色夜景变体替换词：**
```text
deep cobalt and indigo twilight sky, layered twilight blue and periwinkle snow hills, tiny wooden cabin with warm amber glowing window nestled by pine trees, subtle distant stars
```

**负面避坑词（避免画面变脏变吵）：**
```text
photorealistic, photography, intricate details, dramatic lighting, lens flare, high contrast, neon colors, crowded foreground, text, watermark, signature, muddy colors
```

---

## 3. 色彩系统（Design Tokens）

文字层级**不依赖堆砌杂乱灰阶**，而是统一用冷调深墨色 `#10131c`（深色模式 `#f4f5f7`）配合透明度阶梯表达主次。单一高饱和品牌锚点采用**狐狸暖橙**，克制用于高亮标识、徽章、待办提示与主按钮悬停微染。

### 完整语义变量表

| Token | 用途 | Light（`:root`） | Dark（`[data-theme="dark"]`） |
| :--- | :--- | :--- | :--- |
| `--page` | 页面主背景 | `#ffffff` | `#0b0e18` |
| `--card` | 实色卡片背景 | `#ffffff` | `#181c28` |
| `--bg-soft` | 柔和区块 / 细线网格子项底色 | `#f5f6f8` | `#121622` |
| `--ice` | 浅冰灰填充 | `#f3f5f8` | `#1c1f25` |
| `--ice-2` | 次级冷灰底 | `#e4e8ef` | `#262b38` |
| `--snow` | 雪白柔底 | `#eff1f5` | `#181c2a` |
| `--frost` | 舞台悬浮磨砂玻璃底 | `rgba(255, 255, 255, 0.80)` | `rgba(255, 255, 255, 0.055)` |
| `--frost-line` | 磨砂玻璃内高光边 | `rgba(255, 255, 255, 0.90)` | `rgba(255, 255, 255, 0.08)` |
| `--code` | 代码块底色 | `#f3f4f7` | `#1d2026` |
| `--code-head` | 代码块头部栏 | `#eaecf1` | `#23272f` |
| `--code-inline` | 行内代码底色 | `rgba(234, 85, 25, 0.10)` | `rgba(255, 122, 66, 0.15)` |
| `--navy` | 深夜页脚与底部 CTA 基底 | `#0a1130` | `#0a1130` |
| `--ink` | 标题 / 主墨色（100%） | `#10131c` | `#f4f5f7` |
| `--text` | 正文（68% / 70%） | `rgba(16, 19, 28, 0.68)` | `rgba(244, 245, 247, 0.70)` |
| `--muted` | 次要文案（64%） | `rgba(16, 19, 28, 0.64)` | `rgba(244, 245, 247, 0.64)` |
| `--faint` | 辅助信息 / 元数据（56% / 54%） | `rgba(16, 19, 28, 0.56)` | `rgba(244, 245, 247, 0.54)` |
| `--line` | 常规分割线 / 细线网格底色 | `rgba(16, 19, 28, 0.086)` | `rgba(255, 255, 255, 0.078)` |
| `--line-strong` | 强调分割线 | `rgba(16, 19, 28, 0.14)` | `rgba(255, 255, 255, 0.15)` |
| `--wash` | 极浅悬停底 | `rgba(16, 19, 28, 0.05)` | `rgba(255, 255, 255, 0.067)` |
| `--chip` | 胶囊 / 标签中性底 | `rgba(16, 19, 28, 0.055)` | `rgba(255, 255, 255, 0.078)` |
| `--solid` | 主实心按钮底色 | `#10131c` | `#f4f5f7` |
| `--on-solid` | 主实心按钮文字 | `#ffffff` | `#10131c` |
| `--accent-warm` | 品牌主强调色（狐狸暖橙） | `#ea5519` | `#ff7a42` |
| `--accent-warm-ink` | 品牌暖橙文字色（高对比） | `#b4400d` | `#ff9c6e` |
| `--accent-warm-soft` | 品牌暖橙柔底 | `#fdf0e9` | `rgba(255, 122, 66, 0.13)` |
| `--blue` / `--blue-soft` | 信息 / 链接语义色 | `#2b66d9` / `#edf3fd` | `#82a9ff` / `rgba(107, 155, 255, 0.14)` |
| `--green` / `--green-soft` | 完成 / 成功语义色 | `#17814f` / `#e9f6ef` | `#5bcf98` / `rgba(63, 191, 134, 0.14)` |
| `--amber` / `--amber-soft` | 提示 / 警告语义色 | `#946000` / `#fbf3e0` | `#eec269` / `rgba(240, 192, 98, 0.13)` |
| `--red` / `--red-soft` | 错误 / 危险语义色 | `#c23730` / `#fcedec` | `#f58d86` / `rgba(248, 113, 113, 0.13)` |
| `--selection` | 文本选中高亮 | `rgba(234, 85, 25, 0.18)` | `rgba(255, 122, 66, 0.26)` |

### 实心按钮悬停法则
主按钮（`--solid`）悬停时使用 `color-mix(in srgb, var(--solid) 88%, var(--accent-warm))`，让极简黑白按钮隐约透出暖橙呼吸感。

### 阴影阶梯
- 轻描边：`--shadow: 0 0 0 1px rgba(16, 20, 32, 0.08)`
- 浮层中阴影：`--shadow-md: 0 12px 28px -14px rgba(38, 58, 104, 0.28), 0 0 0 1px rgba(24, 36, 68, 0.07)`
- 展示窗口阴影：`--shadow-window: 0 50px 90px -40px rgba(38, 58, 104, 0.42), 0 18px 36px -24px rgba(38, 58, 104, 0.28), 0 0 0 1px rgba(24, 36, 68, 0.08)`（深色模式加深为纯黑高透明投影）

---

## 4. 字体与排版规范

### 字体栈（三字体各司其职）
```css
--display: "Manrope Variable", "Manrope", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif;
--sans: "Inter Variable", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif;
--mono: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", monospace;
```

### 字号与字距层级
| 角色 | 字号 / 行高 | 字重 | 字距 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `clamp(40px, 6vw, 72px) / 1.1` | `700` | `-0.04em` | 启用 `text-wrap: balance` 自动平衡断行 |
| 区块 H2 | `clamp(28px, 3.6vw, 42px) / 1.2` | `700` | `-0.03em` | 舞台区块可放大至 `42px–46px` |
| 卡片 H3 | `16px–19px / 1.35` | `700` | `-0.015em` | 列表 / Bento 标题 |
| UI 正文 | `14px / 1.6` | `400` | `0` | 导航、卡片摘要、按钮、标签 |
| 博客长文正文 | `15.5px–16px / 1.75–1.8` | `400` | `0` | 专用于 `PostView.vue` / `MarkdownRenderer.vue`，保证中文长阅读舒适度 |
| 代码 / 版本号 | `0.92em` / `12.5px–13px` | `450–500` | `0` | 使用 `--mono` |

### 细节要求
- 所有日期、文章字数、阅读时长、打卡进度、统计数字统一设置 `font-variant-numeric: tabular-nums`。
- 启用 `-webkit-font-smoothing: antialiased; text-rendering: optimizelegibility;`。

---

## 5. 版面节奏、材质与组件规范

### 容器与留白尺度
- **常规内容容器**：`width: min(1080px, 100% - 48px); margin-inline: auto;`
- **厚涂插画舞台容器（`.stage`）**：`width: min(1240px, 100% - 48px); border-radius: 32px; overflow: hidden; margin-inline: auto;`
- **区块垂直间距**：桌面端保持宽裕呼吸感（`96px–128px`），移动端适当收紧至 `56px–72px`。

### 导航栏（`Nav.vue`）
- 吸顶高度 `68px`，固定贴顶。
- 背景采用**带顶部渐隐遮罩的柔雾毛玻璃**：`backdrop-filter: blur(20px) saturate(1.5)`，并结合 `mask-image: linear-gradient(#000 60%, rgba(0,0,0,0.74) 71%, rgba(0,0,0,0.36) 82%, rgba(0,0,0,0.10) 92%, transparent)`，避免滚过图文时出现生硬的底边分割线。
- 滚动经过深色舞台或深夜页脚（`data-night` 区域）时，导航文字与边框自动平滑过渡为深色模式配色（`transition: color 0.25s, background-color 0.25s`）。

### 毛玻璃克制使用原则
- **仅在需要透出插画层次的位置使用磨砂玻璃**：导航栏、压在厚涂插画舞台上的悬浮卡片 / 面板 / 通知气泡（`backdrop-filter: blur(18–26px) saturate(1.4–1.5)` + `1px` 内高光描边 `--frost-line`）。
- **常规纯底色区域回归干净实色与细线**：避免全站每一张卡片都挂厚重阴影和模糊，优先使用 `--card` / `--bg-soft` 搭配 `1px` 细线。

### 1px 细线网格（Hairline Grid）
- 容器设置 `background: var(--line); gap: 1px; border-radius: 22px; overflow: hidden;`
- 子项设置 `background: var(--bg-soft);`，实现无冗余双边框的精密分割感。适合统计面板、友链卡片组、归档索引网格等。

### Bento 柔彩卡片
- 首页统计、快捷入口、见闻录分类卡片可采用低饱和粉彩渐变区分功能，避免高饱和色块打架：
  - 冰蓝：`#d5e4f8 → #eef4fc`（深色：`#1a2536 → #14181f`）
  - 蜜桃：`#fbe2dc → #fdf3ee`（深色：`#2e211f → #181617`）
  - 薰衣草：`#e2dff8 → #f4f2fd`（深色：`#242139 → #16161e`）
  - 薄荷：`#d3ebea → #eef8f7`（深色：`#172b2c → #13191b`）

### 按钮、标签与动效
- **按钮**：胶囊圆角 `border-radius: 999px`（常规高度 `40px–46px`，小号 `32px–36px`）。
- **标签 / 徽章**：小圆角 `border-radius: 6px`，配语义柔底色（`--accent-warm-soft`、`--blue-soft`、`--green-soft` 等）与对应高对比文字。
- **页脚（`Foot.vue`）**：统一使用深夜蓝 `#0a1130` 基底，顶部采用 `40px 40px 0 0` 大圆角（浅色模式与白底形成强烈反差收尾；深色模式通过顶部渐变自然过渡）。
- **微动效与无障碍**：入场与悬停动效保持克制轻快，所有动画与过渡必须尊重 `@media (prefers-reduced-motion: reduce)`；交互控件提供清晰的键盘焦点样式与 `aria-label`。

---

## 6. 全站统一改造范围与实施路线

### 仓库模块映射
1. **设计令牌与全局底座**
   - `src/assets/glass.css`：逐步重构为新设计令牌层（替代旧版青蓝/紫红弥散渐变 `--page-bg` 与过度泛滥的全局 `.glass` 规则）。
   - `src/components/BgDecor.vue`：移除旧版全局弥散装饰背景，改为由各页面舞台区块自行承载厚涂插画。
2. **全局框架**
   - `src/components/Nav.vue`：渐隐遮罩毛玻璃吸顶栏 + 深色区域自动反色 + 主题切换联动。
   - `src/components/PageHead.vue`：大画幅厚涂插画首屏舞台，支持浅/深套图切换与大字号紧字距标题排版。
   - `src/components/Foot.vue`：深夜星空 `#0a1130` 大圆角收尾页脚，整理链接分栏与版权/徽章区。
3. **核心视图与业务组件**
   - **首页**：`src/views/HomeView.vue`、`src/components/PostCard.vue`、`src/components/GossipCard.vue`、`src/components/GossipStats.vue`、`src/components/StatsPanel.vue`、`src/components/InfoCards.vue`
   - **文章页**：`src/views/PostView.vue`、`src/components/MarkdownRenderer.vue`、`src/components/CodeBlock.vue`、`src/components/TableOfContents.vue`、`src/components/GlassComments.vue`
   - **归档 / 见闻录 / 友链 / 关于我 / 简历**：`src/views/ArchiveView.vue`、`src/views/MediaView.vue`、`src/views/LinksView.vue`、`src/views/AboutView.vue`、`src/views/Resume.vue`

### 统一性红线
- 禁止在组件内硬编码脱离令牌体系的旧版蓝色（`#2d96bd`）、紫色/粉色弥散背景或随机灰阶。
- 禁止在没有插画衬底的普通页面大面积滥用 `backdrop-filter: blur(...)`。
- 新增任何页面或组件时，必须同时检查 Light / Dark 双主题以及桌面端 / 移动端（`<= 760px`）断点下的视觉一致性与文字对比度。
