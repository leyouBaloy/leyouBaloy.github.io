<template>
  <Nav :expandNav="true"></Nav>
  <button
    type="button"
    class="back-button"
    title="返回上一页"
    aria-label="返回上一页"
    @click="goBack"
  >
    <n-icon :size="18" :component="ArrowBackOutline" />
    <span>返回</span>
  </button>
  <!-- 阅读进度条 -->
  <div class="reading-progress-container">
    <div class="reading-progress-bar" :style="{ width: readingProgress + '%' }"></div>
  </div>
  <main ref="mainRef">
    <div class="container">
      <MarkdownRenderer
        v-if="postSlug"
        :key="postSlug"
        :slug="postSlug"
        @headings-ready="onHeadingsReady"
        @metadata-ready="onMetadataReady"
      />

      <!-- 悬浮目录 -->
      <TableOfContents
        v-if="headings.length > 0"
        :headings="headings"
        ref="tocRef"
      />
    </div>
    <section v-if="relatedLoading || relatedPosts.length > 0" class="related-posts" aria-live="polite">
      <h2>相关推荐</h2>
      <div v-if="relatedLoading && relatedPosts.length === 0" class="related-list">
        <div v-for="index in 3" :key="index" class="related-card related-card-skeleton">
          <span class="related-skeleton-title"></span>
          <span class="related-skeleton-meta"></span>
        </div>
      </div>
      <div v-else class="related-list">
        <router-link
          v-for="post in relatedPosts"
          :key="post.slug"
          :to="`/post/${post.slug}`"
          class="related-card"
        >
          <span class="related-title">{{ post.title }}</span>
          <span class="related-meta">{{ formatDate(post.date) }} · {{ post.readingTime || 1 }} 分钟阅读</span>
        </router-link>
      </div>
    </section>
    <section class="comment-section" aria-live="polite">
      <div v-if="commentState !== 'ready'" class="comment-placeholder">
        <strong>{{ commentTitle }}</strong>
        <span>{{ commentDescription }}</span>
        <button
          v-if="commentState === 'waiting' || commentState === 'error'"
          type="button"
          class="comment-load-btn"
          @click="loadGiscusNow"
        >
          {{ commentState === 'error' ? '重试加载评论' : '立即加载评论' }}
        </button>
      </div>
      <div class="comment" ref="scriptContainer">
        <GlassComments v-if="commentState === 'ready'" :key="postSlug" :term="`post/${postSlug}`" />
      </div>
    </section>
  <Foot></Foot>
  </main>

</template>

<script setup>
import { computed, nextTick, onMounted, onServerPrefetch, onUnmounted, ref, watch } from 'vue';
import MarkdownRenderer from '../components/MarkdownRenderer.vue';
import TableOfContents from '../components/TableOfContents.vue';
import GlassComments from '../components/GlassComments.vue';
import Nav from "@/components/Nav.vue";
import { useRoute, useRouter } from 'vue-router';
import Foot from "@/components/Foot.vue";
import { getRelatedBySlug } from '@/utils/postData';
import { NIcon } from 'naive-ui';
import { ArrowBackOutline } from '@vicons/ionicons5';

const props = defineProps({
  slug: {
    type: String
  }
});

const $route = useRoute();
const router = useRouter();
const postSlug = computed(() => String(props.slug || $route.params.slug || ''));

const scriptContainer = ref(null);
const readingProgress = ref(0);
const headings = ref([]);
const tocRef = ref(null);
const mainRef = ref(null);
const currentMeta = ref(null);
const relatedPosts = ref([]);
const relatedLoading = ref(false);
const commentState = ref('waiting');
let giscusObserver = null;
let giscusIdleCallback = null;
let giscusTimeout = null;
let isMounted = false;

const commentTitle = computed(() => {
  if (commentState.value === 'loading') return '评论加载中...';
  if (commentState.value === 'error') return '评论加载失败';
  return '评论区已延迟加载';
});

const commentDescription = computed(() => {
  if (commentState.value === 'loading') return '正在加载评论，页面主体内容不会被阻塞。';
  if (commentState.value === 'error') return '可能是 GitHub 或网络暂时不可达，可以稍后重试。';
  return '滑到评论区附近时会自动加载，也可以现在手动打开。';
});

const onHeadingsReady = (h) => {
  headings.value = h;
};

const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('zh-CN');
};

const onMetadataReady = (meta) => {
  currentMeta.value = meta;
};

const updateReadingProgress = () => {
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight - windowHeight;
  const scrollTop = window.scrollY;

  if (documentHeight > 0) {
    readingProgress.value = Math.min(100, Math.max(0, (scrollTop / documentHeight) * 100));
  }
};

const loadRelatedPosts = async (slug) => {
  if (!slug) return;
  relatedLoading.value = true;
  try {
    const relatedBySlug = await getRelatedBySlug();
    relatedPosts.value = relatedBySlug[slug] || [];
  } catch (err) {
    console.error('Failed to load related posts:', err);
  } finally {
    relatedLoading.value = false;
  }
};

const loadGiscus = () => {
  const container = scriptContainer.value;
  if (!container || container.dataset.loaded === 'true') return;
  container.dataset.loaded = 'true';
  // GlassComments mounts once ready and handles its own loading / error states.
  commentState.value = 'ready';
};

const loadGiscusNow = () => {
  cleanupGiscusLazyLoad();
  loadGiscus();
};

const goBack = () => {
  if (window.history.state?.back) {
    router.back();
    return;
  }

  router.push('/');
};

const cleanupGiscusLazyLoad = () => {
  if (giscusObserver) {
    giscusObserver.disconnect();
    giscusObserver = null;
  }
  if (giscusIdleCallback && 'cancelIdleCallback' in window) {
    window.cancelIdleCallback(giscusIdleCallback);
    giscusIdleCallback = null;
  }
  if (giscusTimeout) {
    window.clearTimeout(giscusTimeout);
    giscusTimeout = null;
  }
};

const resetGiscus = () => {
  cleanupGiscusLazyLoad();
  if (scriptContainer.value) {
    delete scriptContainer.value.dataset.loaded;
  }
  commentState.value = 'waiting';
};

const setupGiscusLazyLoad = () => {
  const container = scriptContainer.value;
  if (!container) return;

  cleanupGiscusLazyLoad();
  if ('IntersectionObserver' in window) {
    giscusObserver = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        cleanupGiscusLazyLoad();
        loadGiscus();
      }
    }, {
      rootMargin: '120px 0px'
    });
    giscusObserver.observe(container);
    return;
  }

  if ('requestIdleCallback' in window) {
    giscusIdleCallback = window.requestIdleCallback(loadGiscus, { timeout: 3000 });
    return;
  }

  giscusTimeout = window.setTimeout(loadGiscus, 2500);
};

watch(postSlug, async (slug) => {
  if (typeof window === 'undefined') return;
  headings.value = [];
  currentMeta.value = null;
  relatedPosts.value = [];
  relatedLoading.value = false;
  await loadRelatedPosts(slug);

  if (isMounted) {
    resetGiscus();
    await nextTick();
    setupGiscusLazyLoad();
  }
}, { immediate: true });

onServerPrefetch(async () => {
  await loadRelatedPosts(postSlug.value);
});

onMounted(async () => {
  isMounted = true;
  await nextTick();
  window.addEventListener('scroll', updateReadingProgress);
  updateReadingProgress();
  setupGiscusLazyLoad();
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateReadingProgress);
  cleanupGiscusLazyLoad();
});
</script>

<style scoped>
main {
  max-width: 900px;
  margin: auto;
  position: relative;
}

.container {
  display: flex;
  max-width: 768px;
  padding: 0 20px;
  padding-bottom: 20px;
  margin: auto;
}

.related-posts {
  max-width: 728px;
  margin: 0 auto 24px;
  padding: 0 20px;
}

.related-posts h2 {
  margin: 8px 0 14px;
  font-family: var(--display);
  font-size: 20px;
  color: var(--ink);
}

.related-list {
  display: grid;
  gap: 10px;
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  background: var(--card);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.related-card:hover {
  border-color: color-mix(in srgb, var(--accent-warm) 40%, var(--line));
  transform: translateY(-1px);
}

.related-card-skeleton {
  pointer-events: none;
}

.related-card-skeleton:hover {
  border-color: var(--line);
  transform: none;
}

.related-skeleton-title,
.related-skeleton-meta {
  display: block;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--bg-soft) 25%, var(--ice) 37%, var(--bg-soft) 63%);
  background-size: 400% 100%;
  animation: related-skeleton-loading 1.4s ease infinite;
}

.related-skeleton-title {
  width: 78%;
  height: 18px;
}

.related-skeleton-meta {
  width: 42%;
  height: 14px;
}

.related-title {
  font-weight: 700;
  color: var(--ink);
}

.related-meta {
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.comment-section {
  max-width: 728px;
  margin: 16px auto 0;
  padding: 0 20px;
}

.comment-placeholder {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-height: 132px;
  padding: 18px;
  border: 1px dashed var(--line-strong);
  border-radius: 14px;
  background: var(--bg-soft);
  color: var(--text);
  text-align: center;
}

.comment-placeholder strong {
  font-size: 17px;
  color: var(--ink);
}

.comment-placeholder span {
  color: var(--muted);
  font-size: 14px;
}

.comment-load-btn {
  margin-top: 4px;
  border: 1px solid color-mix(in srgb, var(--accent-warm) 30%, transparent);
  background: var(--accent-warm-soft);
  color: var(--accent-warm-ink);
  border-radius: var(--radius-pill);
  padding: 7px 16px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.comment-load-btn:hover {
  border-color: var(--accent-warm);
  transform: translateY(-1px);
}

.comment {
  margin-top: 16px;
}

:global([data-theme="dark"] .related-posts h2),
:global([data-theme="dark"] .related-title) {
  color: var(--ink);
}

:global([data-theme="dark"] .related-card) {
  background: var(--card);
  border-color: var(--line);
}

:global([data-theme="dark"] .related-card:hover) {
  border-color: color-mix(in srgb, var(--accent-warm) 45%, var(--line));
}

:global([data-theme="dark"] .related-meta) {
  color: var(--muted);
}

:global([data-theme="dark"] .related-card-skeleton:hover) {
  border-color: var(--line);
}

:global([data-theme="dark"] .related-skeleton-title),
:global([data-theme="dark"] .related-skeleton-meta) {
  background: linear-gradient(90deg, var(--bg-soft) 25%, var(--ice) 37%, var(--bg-soft) 63%);
  background-size: 400% 100%;
}

:global([data-theme="dark"] .comment-placeholder) {
  background: var(--bg-soft);
  border-color: var(--line-strong);
  color: var(--text);
}

:global([data-theme="dark"] .comment-placeholder strong) {
  color: var(--ink);
}

:global([data-theme="dark"] .comment-placeholder span) {
  color: var(--muted);
}

:global([data-theme="dark"] .comment-load-btn) {
  background: var(--accent-warm-soft);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, transparent);
  color: var(--accent-warm-ink);
}

:global([data-theme="dark"] .comment-load-btn:hover) {
  border-color: var(--accent-warm);
  color: var(--accent-warm-ink);
}

@keyframes related-skeleton-loading {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}

/* 阅读进度条 */
.reading-progress-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: transparent;
  z-index: 10000;
}

.reading-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-warm) 0%, #f59e0b 100%);
  transition: width 0.1s ease-out;
  border-radius: 0 2px 2px 0;
}

/* 暗色模式进度条 */
[data-theme="dark"] .reading-progress-bar {
  background: linear-gradient(90deg, var(--accent-warm) 0%, #f59e0b 100%);
}

.back-button {
  position: fixed;
  top: 64px;
  left: max(14px, calc((100vw - 900px) / 2 + 14px));
  z-index: 1001;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  background: var(--frost-strong);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  backdrop-filter: blur(18px) saturate(1.4);
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.back-button:hover {
  transform: translateY(-1px);
  color: var(--accent-warm);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, var(--line-strong));
}

@media (max-width: 600px) {
  .back-button {
    top: 76px;
    left: 12px;
    width: 36px;
    padding: 0;
    justify-content: center;
  }

  .back-button span {
    display: none;
  }
}
</style>
