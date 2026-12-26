<template>
  <article class="wrapper post-card" :class="variantClass" :style="cardStyle">
    <!-- 主卡纸层：微撕边手工纸轮廓 + 轻盈厚涂底纹 + 柔和北欧粉彩水粉晕染 -->
    <div class="card-paper" aria-hidden="true">
      <div class="card-canvas card-layer--day"></div>
      <div class="card-canvas card-layer--night"></div>
      <div class="card-wash"></div>
    </div>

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
import { computed, defineEmits } from 'vue';
import { NImage } from 'naive-ui';

const props = defineProps({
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

type CardVariant = 'blue' | 'lavender' | 'blush';

const DECKLE_CLIPS: Record<CardVariant, string> = {
  blue: 'polygon(0.18% 0.14%, 8% 0.06%, 17% 0.18%, 26% 0.08%, 35% 0.22%, 44% 0.09%, 54% 0.20%, 64% 0.06%, 73% 0.18%, 82% 0.08%, 91% 0.20%, 99.82% 0.12%, 99.94% 9%, 99.80% 19%, 99.92% 29%, 99.78% 40%, 99.90% 51%, 99.78% 62%, 99.94% 72%, 99.80% 82%, 99.92% 91%, 99.80% 99.84%, 92% 99.94%, 82% 99.80%, 72% 99.92%, 62% 99.78%, 52% 99.92%, 41% 99.80%, 31% 99.94%, 21% 99.82%, 11% 99.92%, 0.20% 99.86%, 0.06% 91%, 0.18% 80%, 0.08% 70%, 0.22% 59%, 0.10% 48%, 0.20% 38%, 0.06% 27%, 0.18% 17%, 0.08% 8%)',
  lavender: 'polygon(0.16% 0.18%, 9% 0.08%, 18% 0.22%, 28% 0.06%, 38% 0.18%, 48% 0.08%, 58% 0.24%, 67% 0.08%, 77% 0.20%, 87% 0.06%, 99.84% 0.16%, 99.92% 11%, 99.78% 22%, 99.90% 33%, 99.80% 44%, 99.94% 55%, 99.78% 66%, 99.90% 77%, 99.82% 87%, 99.94% 99.82%, 90% 99.92%, 80% 99.78%, 69% 99.94%, 59% 99.80%, 48% 99.92%, 37% 99.78%, 27% 99.94%, 16% 99.82%, 7% 99.94%, 0.18% 99.84%, 0.08% 88%, 0.22% 77%, 0.06% 66%, 0.18% 54%, 0.06% 42%, 0.20% 31%, 0.08% 20%, 0.18% 9%)',
  blush: 'polygon(0.18% 0.12%, 7% 0.22%, 16% 0.08%, 25% 0.20%, 34% 0.06%, 45% 0.22%, 55% 0.08%, 65% 0.18%, 75% 0.08%, 85% 0.22%, 94% 0.09%, 99.82% 0.16%, 99.94% 10%, 99.82% 21%, 99.92% 32%, 99.78% 43%, 99.90% 54%, 99.80% 64%, 99.94% 75%, 99.78% 85%, 99.90% 99.82%, 89% 99.94%, 79% 99.80%, 68% 99.92%, 57% 99.78%, 46% 99.92%, 35% 99.80%, 24% 99.94%, 14% 99.82%, 0.18% 99.88%, 0.06% 89%, 0.18% 78%, 0.08% 67%, 0.22% 56%, 0.06% 45%, 0.20% 34%, 0.08% 23%, 0.22% 12%)',
};

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const variantHash = computed(() => hashSeed(`${props.title}|${props.tag}`));

const variant = computed<CardVariant>(() => {
  const order: CardVariant[] = ['blue', 'lavender', 'blush'];
  return order[variantHash.value % order.length];
});

const variantClass = computed(() => `variant-${variant.value}`);

const cardStyle = computed(() => ({
  '--paper-clip': DECKLE_CLIPS[variant.value],
}));
</script>

<style scoped>
.wrapper {
  position: relative;
  display: block;
  height: auto;
  overflow: visible;
  background: transparent;
  border: 0;
  padding: 0;
  -webkit-column-break-inside: avoid;
  break-inside: avoid;
  filter:
    drop-shadow(0 1px 2px rgba(24, 30, 48, 0.06))
    drop-shadow(0 10px 24px rgba(38, 52, 86, 0.10));
  transition: filter 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.wrapper:hover {
  filter:
    drop-shadow(0 4px 10px rgba(24, 30, 48, 0.08))
    drop-shadow(0 16px 32px rgba(38, 52, 86, 0.15));
}

:global([data-theme="dark"] .post-card) {
  filter:
    drop-shadow(0 2px 4px rgba(0, 0, 0, 0.34))
    drop-shadow(0 12px 26px rgba(0, 0, 0, 0.56));
}

:global([data-theme="dark"] .post-card:hover) {
  filter:
    drop-shadow(0 6px 12px rgba(0, 0, 0, 0.40))
    drop-shadow(0 20px 36px rgba(0, 0, 0, 0.72));
}

/* 主手工撕边厚涂纸张 */
.card-paper {
  position: absolute;
  inset: 0;
  z-index: 1;
  clip-path: var(--paper-clip);
  overflow: hidden;
  background-color: #fbfaf6;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease;
  pointer-events: none;
}

:global([data-theme="dark"] .post-card .card-paper) {
  background-color: #161b29;
}

.card-layer--day {
  opacity: 1;
  transition: opacity 0.45s ease;
}

.card-layer--night {
  opacity: 0;
  transition: opacity 0.45s ease;
}

:global([data-theme="dark"] .post-card .card-layer--day) {
  opacity: 0;
}

:global([data-theme="dark"] .post-card .card-layer--night) {
  opacity: 1;
}

.card-canvas {
  position: absolute;
  inset: 0;
  background-repeat: repeat;
  background-size: 440px 440px;
}

.card-canvas.card-layer--day {
  background-image: url('/images/paint/cards/canvas-day.webp');
}

.card-canvas.card-layer--night {
  background-image: url('/images/paint/cards/canvas-night.webp');
}

/* 融在厚涂肌理里的轻柔北欧粉彩水粉晕染 */
.card-wash {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: multiply;
  transition: opacity 0.35s ease;
}

.variant-blue .card-wash {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(192, 218, 248, 0.36) 0%, transparent 68%),
    radial-gradient(88% 72% at 6% 96%, rgba(246, 214, 204, 0.24) 0%, transparent 66%),
    radial-gradient(76% 68% at 96% 96%, rgba(214, 206, 244, 0.22) 0%, transparent 68%);
}

.variant-lavender .card-wash {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(214, 206, 246, 0.36) 0%, transparent 68%),
    radial-gradient(88% 72% at 6% 96%, rgba(196, 220, 248, 0.24) 0%, transparent 66%),
    radial-gradient(76% 68% at 96% 96%, rgba(247, 216, 206, 0.22) 0%, transparent 68%);
}

.variant-blush .card-wash {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(247, 214, 204, 0.32) 0%, transparent 68%),
    radial-gradient(88% 72% at 6% 96%, rgba(196, 220, 248, 0.26) 0%, transparent 66%),
    radial-gradient(76% 68% at 96% 96%, rgba(216, 208, 246, 0.22) 0%, transparent 68%);
}

:global([data-theme="dark"] .post-card .card-wash) {
  mix-blend-mode: screen;
}

:global([data-theme="dark"] .post-card.variant-blue .card-wash) {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(116, 160, 232, 0.12) 0%, transparent 68%),
    radial-gradient(82% 68% at 6% 96%, rgba(214, 152, 168, 0.08) 0%, transparent 66%);
}

:global([data-theme="dark"] .post-card.variant-lavender .card-wash) {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(154, 142, 224, 0.12) 0%, transparent 68%),
    radial-gradient(82% 68% at 6% 96%, rgba(116, 160, 232, 0.08) 0%, transparent 66%);
}

:global([data-theme="dark"] .post-card.variant-blush .card-wash) {
  background:
    radial-gradient(95% 78% at 96% 6%, rgba(214, 152, 168, 0.10) 0%, transparent 68%),
    radial-gradient(82% 68% at 6% 96%, rgba(116, 160, 232, 0.10) 0%, transparent 66%);
}

/* 悬停时纸张轻盈抬升 */
.wrapper:hover .card-paper,
.wrapper:hover .container {
  transform: translateY(-3px);
}

.container {
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  padding: 24px 24px 24px;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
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
  border-radius: 4px;
  border: 1px solid rgba(20, 20, 19, 0.08);
  background: var(--bg-soft);
  box-shadow: 0 2px 8px rgba(28, 36, 56, 0.07);
}

:global([data-theme="dark"] .post-card .img-container) {
  border-color: rgba(244, 242, 236, 0.12);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.34);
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
  .card-paper,
  .card-wash,
  .card-layer--day,
  .card-layer--night,
  .container,
  .title,
  .n-image :deep(img),
  .more,
  .more-arrow {
    transition: none;
  }

  .wrapper:hover .card-paper,
  .wrapper:hover .container,
  .wrapper:hover .n-image :deep(img) {
    transform: none;
  }
}
</style>
