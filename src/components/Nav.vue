<template>
  <transition name="nav-transition">
    <nav :class="['nav', { 'hidden': expandNav }]">
      <router-link
        v-for="(item, index) in navItems"
        :key="index"
        :to="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
      >
        <n-icon size="17" :component="item.icon"></n-icon>
        <span>{{ item.name }}</span>
      </router-link>
      <a class="nav-travel" href="https://www.travellings.cn/go.html" target="_blank" rel="noopener" title="开往-友链接力" aria-label="开往">
        <svg class="nav-travel-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <rect x="4.5" y="3.5" width="15" height="13.5" rx="3.2" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6"/>
          <path d="M12 3.5V2.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          <rect x="7" y="6.2" width="4.2" height="3.6" rx="0.9" fill="currentColor" fill-opacity="0.5"/>
          <rect x="12.8" y="6.2" width="4.2" height="3.6" rx="0.9" fill="currentColor" fill-opacity="0.5"/>
          <path d="M7.2 12.4h9.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.75"/>
          <path d="M8.2 17v2.2M15.8 17v2.2M6.5 19.2h11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="9.2" cy="20.2" r="1.15" fill="currentColor"/>
          <circle cx="14.8" cy="20.2" r="1.15" fill="currentColor"/>
        </svg>
      </a>
    </nav>
  </transition>

  <transition name="nav-transition">
    <nav v-if="expandNav" :class="['nav', 'nav-fix-top', 'nav-blur']">
      <router-link
        v-for="(item, index) in navItems"
        :key="index"
        :to="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
      >
        <n-icon size="17" :component="item.icon"></n-icon>
        <span>{{ item.name }}</span>
      </router-link>
      <a class="nav-travel" href="https://www.travellings.cn/go.html" target="_blank" rel="noopener" title="开往-友链接力" aria-label="开往">
        <svg class="nav-travel-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <rect x="4.5" y="3.5" width="15" height="13.5" rx="3.2" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6"/>
          <path d="M12 3.5V2.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          <rect x="7" y="6.2" width="4.2" height="3.6" rx="0.9" fill="currentColor" fill-opacity="0.5"/>
          <rect x="12.8" y="6.2" width="4.2" height="3.6" rx="0.9" fill="currentColor" fill-opacity="0.5"/>
          <path d="M7.2 12.4h9.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.75"/>
          <path d="M8.2 17v2.2M15.8 17v2.2M6.5 19.2h11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="9.2" cy="20.2" r="1.15" fill="currentColor"/>
          <circle cx="14.8" cy="20.2" r="1.15" fill="currentColor"/>
        </svg>
      </a>
    </nav>
  </transition>
</template>

<script setup>
import { shallowRef, defineProps } from 'vue';
import { NIcon } from 'naive-ui';
import { useRoute } from 'vue-router';
import { Home, Archive, Person, Book, Link } from '@vicons/ionicons5';

defineProps({
  expandNav: Boolean
});

const navItems = shallowRef([
  { name: '主页', path: '/', icon: Home },
  { name: '归档', path: '/archive', icon: Archive },
  { name: '见闻录', path: '/media', icon: Book },
  { name: '友链', path: '/links', icon: Link },
  { name: '关于', path: '/about', icon: Person },
]);

const route = useRoute();

const isActive = (path) => {
  const current = route.path.replace(/\/+$/, '') || '/';
  if (path === '/') return current === '/';
  return current === path || current.startsWith(path + '/');
};
</script>

<style scoped>
.nav {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
  padding: 4px 6px;
  font-family: var(--sans);
  font-size: 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--frost-line);
  box-shadow: var(--shadow);
  transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  background-color: var(--frost-strong);
  backdrop-filter: blur(20px) saturate(1.5);
  -webkit-backdrop-filter: blur(20px) saturate(1.5);
  overflow: visible;
}

.hidden {
  visibility: hidden;
}

.nav-fix-top {
  position: fixed;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.nav-blur {
  background-color: var(--frost-strong);
  border-color: var(--line-strong);
  box-shadow: var(--shadow-md);
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 0;
  min-height: 34px;
  padding: 0 14px;
  border-radius: var(--radius-pill);
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
  color: var(--ink);
  transition: color 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
  flex: 0 0 auto;
}

.nav-item :deep(.n-icon) {
  flex: 0 0 auto;
}

@media (hover: hover) {
  .nav-item:not(.active):hover {
    color: var(--accent-warm);
    background-color: var(--wash);
  }
}

.nav-item.active {
  color: var(--accent-warm-ink);
  background-color: var(--accent-warm-soft);
  font-weight: 600;
}

/* 过渡动画 */
.nav-transition-enter-active,
.nav-transition-leave-active {
  transition: transform 0.28s ease, opacity 0.28s ease;
}

.nav-transition-enter-from,
.nav-transition-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.nav-transition-enter-from.nav-fix-top,
.nav-transition-leave-to.nav-fix-top {
  transform: translate(-50%, -120%);
  opacity: 0;
}

.nav-travel {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-pill);
  color: var(--ink);
  opacity: 0.85;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease, transform 0.2s ease;
}

.nav-travel-icon {
  display: block;
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
}

@media (hover: hover) {
  .nav-travel:hover {
    opacity: 1;
    color: var(--accent-warm);
    background-color: var(--accent-warm-soft);
    transform: translateY(-1px);
  }
}

:global([data-theme="dark"] .nav) {
  border-color: var(--line-strong);
}

@media (max-width: 520px) {
  .nav {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr)) auto;
    gap: 4px;
    width: 100%;
    padding: 5px 6px;
    font-size: 13.5px;
    border-radius: 18px;
  }

  .nav-item {
    width: 100%;
    gap: 3px;
    padding: 0 4px;
    min-height: 32px;
  }

  .nav-travel {
    width: 28px;
    height: 32px;
  }

  .nav-travel-icon {
    width: 16px;
    height: 16px;
  }

  .nav-item :deep(.n-icon) {
    font-size: 15px !important;
  }

  .nav-fix-top {
    top: 6px;
    width: calc(100% - 12px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav,
  .nav-item,
  .nav-travel,
  .nav-transition-enter-active,
  .nav-transition-leave-active {
    transition: none;
  }
}
</style>
