<template>
  <article class="wrapper post-card">
    <div class="container">
      <div class="meta-row">
        <span class="tag">{{ tag }}</span>
        <span class="meta-sep" aria-hidden="true">·</span>
        <time class="time">{{ time }}</time>
      </div>

      <router-link :to="path" class="title">
        <span>{{ title }}</span>
      </router-link>

      <!-- 如果有图片，添加 onload 事件 -->
      <div v-if="img" class="img-container">
        <n-image
          lazy
          object-fit="cover"
          width="100%"
          :src="img"
          @load="handleLoad"
        />
      </div>

      <div class="content">
        {{ content }} …
        <router-link :to="path" class="more">
          <span>更多</span>
          <span class="more-arrow" aria-hidden="true">→</span>
        </router-link>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { NImage } from 'naive-ui';

defineProps({
  title: { type: String, default: '标题' },
  img: { type: String, default: '' },
  content: { type: String, default: '内容' },
  time: { type: String, default: '2023-01-01' },
  tag: { type: String, default: '书影记录' },
  path: { type: String, default: '/' }
});

const emit = defineEmits(['imageLoaded']);

function handleLoad() {
  emit('imageLoaded');
}
</script>

<style scoped>
.wrapper {
  position: relative;
  display: block;
  height: auto;
  overflow: hidden;
  -webkit-column-break-inside: avoid;
  break-inside: avoid;
  padding: 24px 24px 22px;
  border-radius: 10px;
  background: var(--card);
  border: 1px solid rgba(20, 20, 19, 0.09);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 1px 2px rgba(20, 20, 19, 0.04),
    0 10px 24px -12px rgba(32, 28, 22, 0.14);
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease;
}

/* 顶部暖陶土细线（悬停时滑过） */
.wrapper::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-warm);
  transition: width 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.wrapper:hover {
  transform: translateY(-3px);
  border-color: rgba(20, 20, 19, 0.16);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    0 4px 10px -4px rgba(20, 20, 19, 0.06),
    0 20px 36px -16px rgba(32, 28, 22, 0.20);
}

.wrapper:hover::before {
  width: 100%;
}

:global([data-theme="dark"] .post-card) {
  background: var(--card);
  border-color: rgba(244, 242, 236, 0.09);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 12px 28px -14px rgba(0, 0, 0, 0.65);
}

:global([data-theme="dark"] .post-card:hover) {
  border-color: rgba(244, 242, 236, 0.18);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.09),
    0 22px 40px -16px rgba(0, 0, 0, 0.80);
}

.container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-align: left;
}

.meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.tag {
  font-family: var(--sans);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--accent-warm-ink);
  line-height: 1.4;
}

.meta-sep {
  color: var(--faint);
  font-size: 12px;
  line-height: 1;
}

.time {
  font-family: var(--mono);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: var(--faint);
  line-height: 1.4;
}

.title {
  font-family: var(--serif);
  font-size: 20.5px;
  font-weight: 700;
  line-height: 1.44;
  letter-spacing: -0.005em;
  margin-bottom: 14px;
  text-decoration: none;
  color: var(--ink);
  transition: color 0.2s ease;
}

.title:hover {
  color: var(--accent-warm-ink);
  text-decoration: none;
  cursor: pointer;
}

.img-container {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 14px;
  max-height: 340px;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: var(--bg-soft);
}

.n-image {
  display: block;
  width: 100%;
}

.n-image :deep(img) {
  display: block;
  width: 100%;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.wrapper:hover .n-image :deep(img) {
  transform: scale(1.02);
}

.content {
  font-family: var(--sans);
  font-size: 14.5px;
  font-weight: 400;
  color: var(--text);
  margin: 0;
  line-height: 1.8;
  text-align: left;
  text-indent: 0;
  white-space: pre-wrap;
  word-break: break-word;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 4px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 1px;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.more-arrow {
  display: inline-block;
  font-size: 0.92em;
  transition: transform 0.2s ease;
}

.more:hover {
  color: var(--accent-warm-ink);
  border-bottom-color: var(--accent-warm-ink);
  cursor: pointer;
}

.more:hover .more-arrow {
  transform: translateX(2px);
}

@media (prefers-reduced-motion: reduce) {
  .wrapper,
  .wrapper::before,
  .title,
  .n-image :deep(img),
  .more,
  .more-arrow {
    transition: none;
  }
}
</style>
