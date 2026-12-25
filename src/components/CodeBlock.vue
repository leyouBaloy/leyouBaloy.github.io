<!-- CodeBlock.vue -->
<template>
  <div class="code-block-container">
    <!-- 代码块头部，包含语言信息和复制按钮 -->
    <div class="code-header">
      <div class="code-language">
        {{ getLanguageDisplay(language) }}
      </div>
      <div class="code-actions">
        <button
          class="copy-button"
          @click="copyCode"
          :disabled="copied"
          :title="copied ? '已复制!' : '复制代码'"
        >
          <n-icon size="14">
            <CopyOutline v-if="!copied" />
            <CheckmarkOutline v-else />
          </n-icon>
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </button>
      </div>
    </div>

    <!-- 代码内容区域 -->
    <div class="code-content">
      <pre><code ref="codeElement" :class="`language-${language}`">{{ code }}</code></pre>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { NIcon } from 'naive-ui'
import { CopyOutline, CheckmarkOutline } from '@vicons/ionicons5'

const props = defineProps({
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    default: 'text'
  },
  filename: {
    type: String,
    default: ''
  }
})

const codeElement = ref(null)
const copied = ref(false)

// 语言显示映射
const languageDisplayMap = {
  'javascript': 'JavaScript',
  'typescript': 'TypeScript',
  'python': 'Python',
  'java': 'Java',
  'c': 'C',
  'cpp': 'C++',
  'css': 'CSS',
  'html': 'HTML',
  'json': 'JSON',
  'bash': 'Bash',
  'shell': 'Shell',
  'sql': 'SQL',
  'markdown': 'Markdown',
  'md': 'Markdown',
  'yaml': 'YAML',
  'yml': 'YAML',
  'go': 'Go',
  'rust': 'Rust',
  'php': 'PHP',
  'swift': 'Swift',
  'kotlin': 'Kotlin',
  'dart': 'Dart',
  'ruby': 'Ruby',
  'text': 'Text',
  'plaintext': 'Plain Text'
}

const getLanguageDisplay = (lang) => {
  return languageDisplayMap[lang.toLowerCase()] || lang.toUpperCase()
}

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (error) {
    // 降级方案：使用传统的复制方法
    try {
      const textArea = document.createElement('textarea')
      textArea.value = props.code
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      const successful = document.execCommand('copy')
      document.body.removeChild(textArea)

      if (successful) {
        copied.value = true
        setTimeout(() => {
          copied.value = false
        }, 2000)
      } else {
        console.error('复制失败')
      }
    } catch (fallbackError) {
      console.error('复制功能失败:', fallbackError)
    }
  }
}

onMounted(() => {
  // 简单的代码显示，不使用复杂的语法高亮
  if (codeElement.value) {
    codeElement.value.textContent = props.code
  }
})
</script>

<style scoped>
/* Nordic Impasto 代码块样式 */
.code-block-container {
  margin: 1.5rem 0;
  border-radius: 14px;
  overflow: hidden;
  background: var(--code);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.code-block-container:hover {
  box-shadow: var(--shadow-md);
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 1rem;
  background: var(--code-head);
  border-bottom: 1px solid var(--line);
  min-height: 42px;
}

.code-language {
  font-family: var(--mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.code-actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.copy-button {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  background: var(--card);
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  color: var(--ink);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  font-family: inherit;
}

.copy-button:hover:not(:disabled) {
  background: var(--accent-warm-soft);
  border-color: var(--accent-warm);
  color: var(--accent-warm-ink);
}

.copy-button:disabled {
  color: var(--green);
  border-color: color-mix(in srgb, var(--green) 40%, transparent);
  background: var(--green-soft);
}

.code-content {
  position: relative;
  margin: 0;
  overflow-x: auto;
  background: var(--code);
}

.code-content pre {
  margin: 0 !important;
  padding: 1.25rem 1.4rem !important;
  background: var(--code) !important;
  overflow-x: auto;
  font-size: 0.88rem;
  line-height: 1.65;
  font-family: var(--mono);
  color: var(--ink);
  border: none !important;
}

.code-content code {
  background: transparent !important;
  padding: 0 !important;
  border-radius: 0 !important;
  font-size: inherit !important;
  color: inherit !important;
  border: none !important;
}

/* 简单的语法高亮样式（清新配色） */
.code-content :deep(.token.comment),
.code-content :deep(.token.prolog),
.code-content :deep(.token.doctype),
.code-content :deep(.token.cdata) {
  color: #6b7280;
  font-style: italic;
}

.code-content :deep(.token.punctuation) {
  color: #374151;
}

.code-content :deep(.token.property),
.code-content :deep(.token.tag),
.code-content :deep(.token.boolean),
.code-content :deep(.token.number),
.code-content :deep(.token.constant),
.code-content :deep(.token.symbol) {
  color: #2563eb;
}

.code-content :deep(.token.selector),
.code-content :deep(.token.attr-name),
.code-content :deep(.token.string),
.code-content :deep(.token.char),
.code-content :deep(.token.builtin),
.code-content :deep(.token.inserted) {
  color: #059669;
}

.code-content :deep(.token.operator),
.code-content :deep(.token.entity),
.code-content :deep(.token.url) {
  color: #dc2626;
}

.code-content :deep(.token.atrule),
.code-content :deep(.token.attr-value),
.code-content :deep(.token.keyword) {
  color: #7c3aed;
  font-weight: 600;
}

.code-content :deep(.token.function) {
  color: #ea580c;
}

.code-content :deep(.token.class-name) {
  color: #0891b2;
}

.code-content :deep(.token.regex),
.code-content :deep(.token.important),
.code-content :deep(.token.variable) {
  color: #ca8a04;
}

/* 响应式适配 */
@media (max-width: 768px) {
  .code-header {
    padding: 0.6rem 0.8rem;
    min-height: 40px;
  }

  .code-language {
    font-size: 0.7rem;
  }

  .copy-button {
    padding: 0.3rem 0.6rem;
    font-size: 0.7rem;
  }

  .code-content pre {
    padding: 1rem !important;
    font-size: 0.8rem;
  }
}

/* 深色模式语法高亮 */
:global([data-theme="dark"] .code-content .token.comment),
:global([data-theme="dark"] .code-content .token.prolog),
:global([data-theme="dark"] .code-content .token.doctype),
:global([data-theme="dark"] .code-content .token.cdata) {
  color: #8b95a7;
}

:global([data-theme="dark"] .code-content .token.punctuation) {
  color: #cbd5e1;
}

:global([data-theme="dark"] .code-content .token.property),
:global([data-theme="dark"] .code-content .token.tag),
:global([data-theme="dark"] .code-content .token.boolean),
:global([data-theme="dark"] .code-content .token.number),
:global([data-theme="dark"] .code-content .token.constant),
:global([data-theme="dark"] .code-content .token.symbol) {
  color: #82a9ff;
}

:global([data-theme="dark"] .code-content .token.selector),
:global([data-theme="dark"] .code-content .token.attr-name),
:global([data-theme="dark"] .code-content .token.string),
:global([data-theme="dark"] .code-content .token.char),
:global([data-theme="dark"] .code-content .token.builtin),
:global([data-theme="dark"] .code-content .token.inserted) {
  color: #5bcf98;
}

:global([data-theme="dark"] .code-content .token.operator),
:global([data-theme="dark"] .code-content .token.entity),
:global([data-theme="dark"] .code-content .token.url) {
  color: #f58d86;
}

:global([data-theme="dark"] .code-content .token.atrule),
:global([data-theme="dark"] .code-content .token.attr-value),
:global([data-theme="dark"] .code-content .token.keyword) {
  color: #c4b5fd;
}

:global([data-theme="dark"] .code-content .token.function) {
  color: #ff9c6e;
}

:global([data-theme="dark"] .code-content .token.class-name) {
  color: #7dd3fc;
}

:global([data-theme="dark"] .code-content .token.regex),
:global([data-theme="dark"] .code-content .token.important),
:global([data-theme="dark"] .code-content .token.variable) {
  color: #eec269;
}

/* 滚动条样式 */
.code-content::-webkit-scrollbar {
  height: 6px;
}

.code-content::-webkit-scrollbar-track {
  background: var(--code);
  border-radius: 3px;
}

.code-content::-webkit-scrollbar-thumb {
  background: var(--line-strong);
  border-radius: 3px;
}

.code-content::-webkit-scrollbar-thumb:hover {
  background: var(--faint);
}
</style>