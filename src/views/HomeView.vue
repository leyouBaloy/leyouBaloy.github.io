<template>
  <main>
    <div class="content">
      <PageLoading v-if="initialLoading" label="文章加载中..." />

      <section v-show="!initialLoading" class="section-tabs" aria-label="内容板块切换">
        <div class="tab-control">
          <button
            class="tab-btn"
            :class="{ active: activeSection === 'posts' }"
            :aria-pressed="activeSection === 'posts'"
            @click="switchSection('posts')"
          >
            <span>📝 文章</span>
          </button>
          <button
            class="tab-btn"
            :class="{ active: activeSection === 'gossip' }"
            :aria-pressed="activeSection === 'gossip'"
            @click="switchSection('gossip')"
          >
            <span>💬 闲言碎语</span>
          </button>
        </div>
      </section>

      <!-- 移动端：保留单列 or 直接渲染所有帖子 -->
      <div v-show="!initialLoading && activeSection === 'posts' && isMobile">
        <div v-for="post in posts" :key="post.title" class="post-wrapper">
          <PostCard
            :title="post.title"
            :content="post.excerpt"
            :time="new Date(post.date).toLocaleDateString()"
            :tag="post.tags ? post.tags.join(', ') : '未分类'"
            :img="post.img"
            :path="`/post/${post.slug}`"
            :id="post.title"
          />
        </div>
      </div>

      <!-- 桌面端：双列瀑布流（纯 CSS 布局，按估算高度贪心分列，不再绝对定位） -->
      <div v-show="!initialLoading && activeSection === 'posts' && !isMobile" class="waterfall-container">
        <div v-for="(col, ci) in columns" :key="ci" class="waterfall-col">
          <PostCard
            v-for="post in col"
            :key="post.title"
            :title="post.title"
            :content="post.excerpt"
            :time="new Date(post.date).toLocaleDateString()"
            :tag="post.tags ? post.tags.join(', ') : '未分类'"
            :img="post.img"
            :path="`/post/${post.slug}`"
            :id="post.title"
          />
        </div>
      </div>

      <section v-show="!initialLoading && activeSection === 'gossip'" class="gossip-list">
        <PageLoading v-if="gossipLoading" label="碎语加载中..." />
        <template v-else>
          <GossipStats :items="gossips" />
          <div v-for="group in gossipGroups" :key="group.key" class="gossip-month">
            <h2 class="gossip-month-head">
              <span class="gossip-month-label">{{ group.label }}</span>
              <span class="gossip-month-count">{{ group.items.length }} 条</span>
            </h2>
            <div class="gossip-month-body">
              <GossipCard
                v-for="item in group.items"
                :key="item.id"
                :item="item"
              />
            </div>
          </div>
        </template>
      </section>

      <n-divider v-if="activeSection === 'posts'" style="margin-bottom: 10px;"/>
      <!-- 加载更多-按钮 + 无限滚动触发器 -->
      <div v-show="!initialLoading && activeSection === 'posts'" class="pagination-container" ref="loadMoreTrigger">
        <button
          class="load-more-btn"
          @click="loadNextPage"
          :disabled="loading || numPage >= pageCount"
          :class="{ 'loading-btn': loading }"
        >
        <span v-if="loading">加载中...<img src="../assets/loading.gif" style="height: 30px;" /></span>
        <span v-else-if="numPage < pageCount">加载更多</span>
        <span v-else>没有更多内容</span>
        </button>
      </div>

      <Foot />
      <n-back-top :right="20" :bottom="84" />
    </div>
  </main>
</template>


<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, onServerPrefetch } from 'vue';
import { fetchPublicJson } from '@/utils/postData';
import axios from 'axios';
import { NDivider, NBackTop} from 'naive-ui';
import Foot from "@/components/Foot.vue";
import PostCard from "@/components/PostCard.vue";
import GossipCard from "@/components/GossipCard.vue";
import GossipStats from "@/components/GossipStats.vue";
import PageLoading from "@/components/PageLoading.vue";
import type { PostMetadata } from "@/types/PostMetadata";
import type { GossipItem } from "@/types/Gossip";

/** 响应式判断：移动端 */
const isMobile = ref(false);
const checkIsMobile = () => {
  isMobile.value = window.innerWidth <= 500;
};

// 分页/数据
const numPage = ref(1);
const pageCount = ref(1);
const loading = ref(false);
const posts = ref<PostMetadata[]>([]);
const initialLoading = ref(true);
const activeSection = ref<'posts' | 'gossip'>('posts');
const gossips = ref<GossipItem[]>([]);
const gossipLoading = ref(false);

// 底部加载元素引用（用于无限滚动）
const loadMoreTrigger = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

/** 双列分配：按估算高度（有图卡片更高）贪心放入较短的一列，保持阅读顺序大致从上到下 */
const columns = computed(() => {
  const cols: PostMetadata[][] = [[], []];
  const h = [0, 0];
  for (const post of posts.value) {
    const i = h[0] <= h[1] ? 0 : 1;
    cols[i].push(post);
    h[i] += 1 + (post.img ? 1.6 : 0) + Math.min((post.excerpt?.length || 0) / 120, 1.2);
  }
  return cols;
});

/** 加载文章数据 */
const loadMarkdownMetadata = async () => {
  try {
    loading.value = true;
    const data = await fetchPublicJson<PostMetadata[]>(`/markdown/metadata/metadata_${numPage.value}.json`);
    if (data.length) {
      posts.value.push(...data);
      if ((data[0] as any).totalPages) {
        pageCount.value = (data[0] as any).totalPages;
      }
      if (numPage.value === 1) {
        initialLoading.value = false;
      }
    }
  } catch (error) {
    console.error('Error loading metadata:', error);
  } finally {
    loading.value = false;
    if (numPage.value === 1 && posts.value.length === 0) {
      initialLoading.value = false;
    }
  }
};

const loadGossip = async () => {
  if (gossips.value.length || gossipLoading.value) return;

  try {
    gossipLoading.value = true;
    const response = await axios.get<GossipItem[]>('/data/gossip.json');
    gossips.value = [...response.data].sort((a, b) => {
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
      // 同一天的多条记录：用 id 倒序兜底，保证顺序稳定
      return diff !== 0 ? diff : b.id.localeCompare(a.id);
    });
  } catch (error) {
    console.error('Error loading gossip:', error);
  } finally {
    gossipLoading.value = false;
  }
};

/** 按月份分组，供时间轴分组标题使用 */
const gossipGroups = computed(() => {
  const groups: { key: string; label: string; items: GossipItem[] }[] = [];
  const groupMap = new Map<string, { key: string; label: string; items: GossipItem[] }>();

  for (const item of gossips.value) {
    const key = (item.date ?? '').slice(0, 7);
    let group = groupMap.get(key);
    if (!group) {
      const [year, month] = key.split('-');
      group = {
        key,
        label: year && month ? `${year}年${Number(month)}月` : '未标注日期',
        items: [],
      };
      groupMap.set(key, group);
      groups.push(group);
    }
    group.items.push(item);
  }

  return groups;
});

const switchSection = async (section: 'posts' | 'gossip') => {
  activeSection.value = section;

  if (section === 'gossip') {
    await loadGossip();
    return;
  }

};

/** 加载下一页 */
const loadNextPage = async () => {
  if (numPage.value < pageCount.value && !loading.value) {
    numPage.value++;
    await loadMarkdownMetadata();
  }
};

/** 无限滚动触发 */
const handleIntersect = async (entries: IntersectionObserverEntry[]) => {
  const entry = entries[0];
  if (entry.isIntersecting && activeSection.value === 'posts' && !loading.value && numPage.value < pageCount.value) {
    await loadNextPage();
  }
};

onServerPrefetch(() => loadMarkdownMetadata());

onMounted(() => {
  checkIsMobile();
  window.addEventListener('resize', checkIsMobile);

  // 设置无限滚动 observer
  if (loadMoreTrigger.value) {
    observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '100px', // 提前100px触发
      threshold: 0
    });
    observer.observe(loadMoreTrigger.value);
  }

  loadMarkdownMetadata();
  loadGossip();
});

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect();
  }
  window.removeEventListener('resize', checkIsMobile);

});
</script>


<style scoped>
main {
  max-width: 900px;
  margin: auto;
}

.content {
  padding-top: 14px;
}

.section-tabs {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 0 auto 20px;
}

.tab-control {
  display: inline-flex;
  align-items: center;
  gap: 28px;
  padding: 0 8px;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.tab-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 4px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  font-family: var(--serif);
  font-size: 15.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.2;
  transition: color 0.2s ease;
}

.tab-btn small {
  color: inherit;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.72;
}

.tab-btn:hover {
  color: var(--ink);
}

.tab-btn.active {
  background: transparent;
  box-shadow: none;
  color: var(--ink);
  font-weight: 700;
}

.tab-btn.active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--accent-warm);
}

.gossip-list {
  max-width: 860px;
  margin: 0 auto 20px;
  padding: 0;
}

.gossip-month + .gossip-month {
  margin-top: 16px;
}

.gossip-month-head {
  position: sticky;
  top: 62px;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 0 0 8px;
  padding: 7px 14px;
  border-radius: 12px;
  background: var(--frost-strong);
  border: 1px solid var(--line);
  -webkit-backdrop-filter: saturate(1.4) blur(16px);
  backdrop-filter: saturate(1.4) blur(16px);
  box-shadow: var(--shadow);
}

.gossip-month-label {
  color: var(--accent-warm-ink);
  font-family: var(--mono);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  font-variant-numeric: tabular-nums;
}

.gossip-month-count {
  color: var(--faint);
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.gossip-month-body {
  display: grid;
  gap: 12px;
}

/* 每个分组的第一条：时间轴从节点处开始；整页最后一条：到节点处结束 */
.gossip-list :deep(.gossip-month-body .gossip-card:first-child .gossip-axis::before) {
  top: 22px;
}

.gossip-list :deep(.gossip-month:last-child .gossip-month-body .gossip-card:last-child .gossip-axis::before) {
  bottom: calc(100% - 22px);
}

.post-wrapper {
  padding: 0 16px;
  margin-bottom: 20px;
}

/* 瀑布流容器：两列独立纸卡，与 PageHead 同处一个物理层级 */
.waterfall-container {
  display: flex;
  align-items: flex-start;
  gap: 22px;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px 24px;
}

.waterfall-col {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

/* 移动端：不再用瀑布流 */
@media screen and (max-width: 500px) {
  .waterfall-container {
    display: none;
  }
}

.pagination-container {
  text-align: center;
  padding: 8px 0 12px;

  span {
    display: inline-block;
    vertical-align: middle;
  }
}

.load-more-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  background-color: var(--card);
  color: var(--ink);
  border: 1px solid var(--line-strong);
  box-shadow: var(--shadow);
  padding: 0 24px;
  cursor: pointer;
  font: 600 13.5px/1 var(--sans);
  border-radius: var(--radius-pill);
  margin-bottom: 10px;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.load-more-btn:hover:not(:disabled) {
  background-color: var(--card);
  color: var(--accent-warm-ink);
  border-color: color-mix(in srgb, var(--accent-warm) 45%, var(--line-strong));
  transform: translateY(-1px);
}

.load-more-btn img {
  margin-left: 10px;
  height: 20px;
}

.load-more-btn:disabled {
  background-color: var(--bg-soft);
  color: var(--muted);
  border-color: var(--line);
  box-shadow: none;
  cursor: not-allowed;
}

.loading-btn {
  background-color: var(--bg-soft);
  color: var(--ink);
  border-color: var(--line);
}

@media screen and (max-width: 500px) {
  .section-tabs {
    width: 100%;
    margin-bottom: 18px;
  }

  .tab-btn {
    min-height: 36px;
    padding: 0 12px;
    font-size: 13px;
  }

  .gossip-list {
    padding: 0;
  }

  .gossip-month-body {
    gap: 10px;
  }

  .gossip-month-head {
    top: 56px;
    padding: 6px 10px;
  }

  .gossip-list :deep(.gossip-month-body .gossip-card:first-child .gossip-axis::before) {
    top: 18px;
  }

  .gossip-list :deep(.gossip-month:last-child .gossip-month-body .gossip-card:last-child .gossip-axis::before) {
    bottom: calc(100% - 18px);
  }
}

</style>
