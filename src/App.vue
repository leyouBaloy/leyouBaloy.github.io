<script setup lang="ts">
import { useRoute } from 'vue-router'
import { SpeedInsights } from "@vercel/speed-insights/vue"
import { inject } from '@vercel/analytics';
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { NIcon } from 'naive-ui';
import { MoonOutline, SunnyOutline } from '@vicons/ionicons5';
import PageHead from "@/components/PageHead.vue";
import { useTheme } from "@/composables/useTheme";

const route = useRoute()
inject();

const { isDark, initTheme, toggleTheme } = useTheme();
const themeIcon = computed(() => isDark.value ? SunnyOutline : MoonOutline);

// 图片灯箱
const lightboxImage = ref<string | null>(null);
const showPageHead = computed(() => route.meta.showPageHead === true);

onMounted(() => {
  initTheme();
  document.addEventListener('click', handleImageClick);
});

onUnmounted(() => {
  document.removeEventListener('click', handleImageClick);
});

const handleImageClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (target.tagName === 'IMG' && target.closest('.md')) {
    const img = target as HTMLImageElement;
    lightboxImage.value = img.src;
  }
};

const closeLightbox = () => {
  lightboxImage.value = null;
};
</script>

<template>
  <div class="site-shell">
    <PageHead v-if="showPageHead" />

    <div class="page-stage">
      <router-view v-slot="{ Component, route }">
        <transition name="page-switch">
          <keep-alive>
            <component :is="Component" v-if="route.meta.keepAlive" :key="route.name || route.fullPath" />
          </keep-alive>
        </transition>
        <transition name="page-switch">
          <component :is="Component" v-if="!route.meta.keepAlive" :key="route.fullPath" />
        </transition>
      </router-view>
    </div>
  </div>
  <SpeedInsights/>

  <!-- 暗色模式切换按钮 -->
  <button
    class="dark-toggle"
    @click="toggleTheme"
    :title="isDark ? '切换亮色' : '切换暗色'"
    :aria-label="isDark ? '切换亮色' : '切换暗色'"
  >
    <n-icon :size="20" :component="themeIcon" />
  </button>

  <!-- 图片灯箱 -->
  <div v-if="lightboxImage" class="lightbox" @click="closeLightbox">
    <img :src="lightboxImage" class="lightbox-img" @click.stop />
    <button class="lightbox-close" aria-label="关闭预览">✕</button>
  </div>
</template>

<style scoped>
.footer {
  display: block;
  margin: auto;
}
</style>

<style>
/* 暗色模式切换按钮（北欧磨砂风格） */
.dark-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: var(--frost-strong);
  color: var(--ink);
  cursor: pointer;
  box-shadow: var(--shadow-md);
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  backdrop-filter: blur(18px) saturate(1.4);
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.dark-toggle:hover {
  transform: translateY(-2px) scale(1.04);
  color: var(--accent-warm);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, var(--line-strong));
}

/* 图片灯箱 */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(10, 17, 48, 0.88);
  backdrop-filter: blur(6px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
  animation: fadeIn 0.25s ease;
}

.lightbox-img {
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: var(--shadow-window);
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.14);
  color: #f4f5f7;
  font-size: 18px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.26);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

body {
  background-color: var(--page);
  color: var(--ink);
}

main {
  background-color: transparent;
  color: var(--ink);
}

.site-shell {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding-top: 12px;
}

@media (max-width: 924px) {
  .site-shell {
    padding-top: 0;
  }
}

.page-stage {
  position: relative;
  width: 100%;
}

.page-switch-enter-active,
.page-switch-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.page-switch-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-switch-leave-to {
  opacity: 0;
}

.page-switch-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
}

/* 暗色模式 */
[data-theme="dark"] body {
  background-color: var(--page);
}

[data-theme="dark"] main {
  background-color: transparent;
  color: var(--ink);
}

[data-theme="dark"] .media-card,
[data-theme="dark"] .about-section,
[data-theme="dark"] .site-intro {
  background-color: var(--card);
}

[data-theme="dark"] .post-title,
[data-theme="dark"] .media-title,
[data-theme="dark"] .section-title {
  color: var(--ink);
}

[data-theme="dark"] .post-excerpt,
[data-theme="dark"] .media-excerpt,
[data-theme="dark"] .post-info,
[data-theme="dark"] .zym {
  color: var(--muted);
}

[data-theme="dark"] .post-tag {
  background-color: var(--chip);
  color: var(--ink);
}

[data-theme="dark"] .footer {
  color: var(--muted);
}

[data-theme="dark"] .dark-toggle {
  background: var(--frost-strong);
  color: var(--accent-warm);
  border-color: var(--line-strong);
}

[data-theme="dark"] .dark-toggle:hover {
  background: var(--card);
  border-color: color-mix(in srgb, var(--accent-warm) 40%, var(--line-strong));
}

[data-theme="dark"] .giscus {
  background-color: var(--card);
}

@media (prefers-reduced-motion: reduce) {
  .page-switch-enter-active,
  .page-switch-leave-active,
  .dark-toggle {
    transition: none;
  }
}
</style>

<!-- 评论的样式 -->
<style>
.giscus {
  max-width: 900px;
  margin: auto;
  background-color: var(--card);
  padding: 0 20px;
  box-sizing: border-box;
}

.giscus-frame {
  margin: auto;
}
</style>
