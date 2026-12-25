<template>
    <div class="wrapper post-card">
      <div class="container">
  
        <router-link :to="path" class="title">
          <span>{{ title }}</span>
        </router-link>
  
        <!-- 如果有图片，添加 onload 事件 -->
        <div v-if="img" class="img-container">
          <!-- naive-ui 的 n-image 可以透传原生 load 事件 -->
          <n-image
            lazy
            object-fit="cover"
            width="100%"
            :src="img"
            @load="handleLoad"
          />
        </div>
  
        <div class="content">
          {{ content }} ...
          <router-link :to="path" class="more"><span>更多</span></router-link>
        </div>
  
        <div class="footer">
          <span class="time">发布时间：{{ time }}</span>
          <span class="tag">分类：{{ tag }}</span>
        </div>
  
      </div>
    </div>
  </template>
  

  <script setup lang="ts">
  import { defineEmits } from 'vue';
  import { NImage } from 'naive-ui';
  
  const props = defineProps({
    title: { type: String, default: '标题' },
    img: { type: String, default: '' },
    content: { type: String, default: '内容' },
    time: { type: String, default: '2023-01-01' },
    tag: { type: String, default: '书影记录' },
    path: { type: String, default: '/' }
  });
  
  // 定义自定义事件 imageLoaded
  const emit = defineEmits(['imageLoaded']);
  
  // 图片加载完触发父组件回调
  function handleLoad() {
    emit('imageLoaded');
  }
  </script>
  

<style scoped>
.wrapper {
    display: block;
    height: auto;
    -webkit-column-break-inside: avoid;
    break-inside: avoid;
    background: var(--glass-bg);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-lg);
    box-shadow: var(--glass-shadow), var(--glass-highlight);
    padding: var(--space-5);
}


.container {
    width: 100%;
    /* height: 300px; */
    display: flex;
    flex-direction: column;
    align-items: center;
}

.title {
    font-family: var(--display);
    font-size: 19px;
    font-weight: 700;
    line-height: 1.38;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
    text-decoration: none;
    color: var(--ink);
    transition: color 0.2s ease;

    &:hover {
        color: var(--accent-warm);
        text-decoration: none;
        cursor: pointer;
    }
}

.more {
    font-weight: 600;
    text-decoration: none;
    color: var(--accent-warm-ink);
    transition: opacity 0.2s ease;

    &:hover {
        text-decoration: underline;
        opacity: 0.86;
        cursor: pointer;
    }
}

.content {
    font-size: 14px;
    font-weight: 400;
    color: var(--text);
    margin-top: 8px;
    margin-bottom: 14px;
    line-height: 1.65;
    text-align: left;
    text-indent: 0;
    white-space: pre-wrap;
    word-break: break-word;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
}

.footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

.time {
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
    font-size: 12.5px;
    color: var(--faint);
    margin: 0;
    line-height: 1.4;
    text-align: left;
}

.tag {
    display: inline-flex;
    align-items: center;
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
    background: var(--chip);
    padding: 3px 8px;
    border-radius: var(--radius-xs);
    margin: 0;
    line-height: 1.3;
    text-align: left;
}

.img-container {
    display: flex;
    justify-content: center;
    width: 100%;
    margin-bottom: 16px;
    max-height: 400px;
    overflow: hidden;
    border-radius: 14px;
}

.n-image {
    max-width: 100%;
    border-radius: 14px;
    transition: transform 0.35s ease;

    &:hover {
        transform: scale(1.02);
    }
}
</style>
