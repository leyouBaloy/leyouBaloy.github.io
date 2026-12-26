<template>
  <div ref="headerRef" class="bg">
    <!-- 厚涂油画背景层（独立滤镜容器，不影响 fixed 导航定位） -->
    <div class="stage-frame" aria-hidden="true">
      <div class="stage-media">
        <img src="/images/paint/hero-day.webp" alt="" class="stage-art stage-art--day" />
        <img src="/images/paint/hero-night.webp" alt="" class="stage-art stage-art--night" />
        <div class="stage-veil"></div>
      </div>
    </div>

    <!-- 纯 CSS 3D 卫星轨道（原汁原味 rotateZ + rotateY，每颗球都是可点击空间） -->
    <div id="space" :class="{ 'is-paused': isCosmosPaused || Boolean(hoveredPlanetId) }">
      <!-- 淡淡的 3D 轨道线（动画渐变轮流浮现，每次只显示一条；悬停时锁定对应行星轨道） -->
      <div
        v-show="showOrbits"
        class="space_field_wrapper orbit-tracks-wrapper"
        :class="{ 'has-hover': Boolean(hoveredPlanetId) }"
        aria-hidden="true"
      >
        <div
          v-for="(planet, idx) in PORTAL_PLANETS"
          :key="'t-' + planet.id"
          class="orbit-track"
          :class="{ 'is-active': hoveredPlanetId === planet.id }"
          :style="{ ...getOrbitStyle(planet), '--track-delay': getTrackDelay(idx) }"
        ></div>
      </div>

      <div class="space_field_wrapper">
        <div class="space_field mother">
          <div class="planet">
            <div v-if="showBailey" class="avatar-wrapper">
              <img :src="avatarUrl" class="avatar-img" alt="Bailey avatar" />
            </div>
          </div>
        </div>
      </div>

      <div
        v-for="planet in PORTAL_PLANETS"
        :key="planet.id"
        class="space_field_wrapper satellite-wrapper"
        :class="{ 'is-hovered': hoveredPlanetId === planet.id }"
        :style="getOrbitStyle(planet)"
      >
        <div class="space_field satellite">
          <a
            :href="planet.href"
            :target="planet.external ? '_blank' : undefined"
            :rel="planet.external ? 'noopener noreferrer' : undefined"
            class="planet"
            :aria-label="`${planet.label} · ${planet.subtitle}`"
            @mouseenter="hoveredPlanetId = planet.id"
            @mouseleave="onPlanetLeave(planet.id)"
            @focus="hoveredPlanetId = planet.id"
            @blur="onPlanetLeave(planet.id)"
          >
            <span class="planet-sphere">
              <!-- GitHub -->
              <svg v-if="planet.id === 'github'" viewBox="0 0 24 24" class="planet-icon" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <!-- 开往 -->
              <svg v-else-if="planet.id === 'travellings'" viewBox="0 0 24 24" class="planet-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="5" y="4" width="14" height="12.5" rx="3" />
                <path d="M5 10.5h14M9 19.5l-1.5 1.5M15 19.5l1.5 1.5M8.5 16.5l-1 3M15.5 16.5l1 3" />
              </svg>
              <!-- 虫洞 -->
              <svg v-else-if="planet.id === 'wormhole'" viewBox="0 0 24 24" class="planet-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M12 12a1.6 1.6 0 1 1 1.6-1.6c0 1.9-1.8 3.4-3.8 3.4-2.8 0-4.9-2.2-4.9-5 0-3.7 3.2-6.5 7.1-6.5 4.9 0 8.5 3.8 8.5 8.7 0 5.6-4.2 9.7-9.6 9.7-2.6 0-5-.9-6.8-2.4" />
              </svg>
              <!-- 穿梭 -->
              <svg v-else-if="planet.id === 'shuttle'" viewBox="0 0 24 24" class="planet-icon" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.8" />
                <path d="M3.2 15.2c1.4 2.2 6.2 1.8 10.6-.9s6.9-6.6 5.5-8.8c-.7-1.1-2.2-1.5-4.1-1.3" />
              </svg>
              <!-- 邮件 -->
              <svg v-else-if="planet.id === 'email'" viewBox="0 0 24 24" class="planet-icon" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
              </svg>
              <!-- RSS -->
              <svg v-else viewBox="0 0 24 24" class="planet-icon" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <circle cx="6.2" cy="17.8" r="1.8" fill="currentColor" stroke="none" />
                <path d="M5 11.2a7.8 7.8 0 0 1 7.8 7.8M5 5.2A13.8 13.8 0 0 1 18.8 19" />
              </svg>
            </span>

            <span class="planet-tooltip" role="tooltip">
              <strong>{{ planet.label }}</strong>
              <span class="tooltip-sep">·</span>
              <span>{{ planet.subtitle }}</span>
            </span>
          </a>
        </div>
      </div>
    </div>

    <!-- 控制面板按钮 -->
    <button class="control-toggle" @click="showControls = !showControls" title="宇宙设置" aria-label="宇宙设置">
      ⚙️
    </button>

    <!-- 控制面板 -->
    <div v-show="showControls" class="control-panel">
      <div class="control-header">
        <span>宇宙设置</span>
        <button class="control-close" @click="showControls = false" aria-label="关闭设置">✕</button>
      </div>

      <div class="control-section">
        <div class="control-group checkbox-group">
          <input type="checkbox" v-model="isCosmosPaused" id="isCosmosPaused" />
          <label for="isCosmosPaused">暂停公转</label>
        </div>
        <div class="control-group checkbox-group">
          <input type="checkbox" v-model="showOrbits" id="showOrbits" />
          <label for="showOrbits">显示轨道</label>
        </div>
        <div class="control-group checkbox-group">
          <input type="checkbox" v-model="showBailey" id="showBailey" />
          <label for="showBailey">显示头像</label>
        </div>
      </div>

      <button class="btn-reset" @click="resetSettings">恢复默认</button>
    </div>

    <!-- 名字+座右铭 -->
    <div class="header-content">
      <h1 class="name">Bailey的小宇宙</h1>
      <p class="zym">读万卷书，行万里路</p>
    </div>

    <div ref="navShell" class="nav-shell">
      <Nav :expandNav="expandNav"></Nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import Nav from "@/components/Nav.vue";
import avatarUrl from "@/assets/about-ai-avatar.jpg";
import { ref, onMounted, onBeforeUnmount } from 'vue';

interface PortalPlanet {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  external: boolean;
  color: string;
  angle: string;
  duration: string;
  delay: string;
}

const PORTAL_PLANETS: PortalPlanet[] = [
  {
    id: 'github',
    label: 'GitHub',
    subtitle: '代码空间',
    href: 'https://github.com/leyouBaloy',
    external: true,
    color: '#e86a42',
    angle: '0deg',
    duration: '4.8s',
    delay: '-0.4s',
  },
  {
    id: 'travellings',
    label: '开往',
    subtitle: '友链接力',
    href: 'https://www.travellings.cn/go.html',
    external: true,
    color: '#6e95e0',
    angle: '-18deg',
    duration: '5.4s',
    delay: '-1.7s',
  },
  {
    id: 'wormhole',
    label: '虫洞',
    subtitle: '十年之约',
    href: 'https://www.foreverblog.cn/go.html',
    external: true,
    color: '#9c82e3',
    angle: '18deg',
    duration: '6s',
    delay: '-3.2s',
  },
  {
    id: 'shuttle',
    label: '穿梭',
    subtitle: '星球穿梭',
    href: 'https://www.boyouquan.com/planet-shuttle',
    external: true,
    color: '#68a890',
    angle: '-36deg',
    duration: '6.6s',
    delay: '-4.6s',
  },
  {
    id: 'email',
    label: '邮件',
    subtitle: '写信给我',
    href: 'mailto:sunbaile@foxmail.com',
    external: false,
    color: '#e4a354',
    angle: '36deg',
    duration: '5.8s',
    delay: '-2.5s',
  },
  {
    id: 'rss',
    label: 'RSS',
    subtitle: '订阅电波',
    href: '/rss.xml',
    external: true,
    color: '#d98298',
    angle: '-9deg',
    duration: '7.2s',
    delay: '-5.4s',
  },
];

const expandNav = ref(false);
const headerRef = ref<HTMLElement | null>(null);
const navShell = ref<HTMLElement | null>(null);

// 宇宙设置
const showControls = ref(false);
const isCosmosPaused = ref(false);
const showOrbits = ref(true);
const showBailey = ref(true);
const hoveredPlanetId = ref<string | null>(null);

const resetSettings = () => {
  isCosmosPaused.value = false;
  showOrbits.value = true;
  showBailey.value = true;
};

const getOrbitStyle = (planet: PortalPlanet): Record<string, string> => ({
  '--orbit-angle': planet.angle,
  '--orbit-duration': planet.duration,
  '--orbit-delay': planet.delay,
  '--planet-color': planet.color,
});

// 18s 轮播周期，每条轨道占约 3s，依次淡入淡出
const getTrackDelay = (index: number): string => {
  const offset = (18 - index * 3 + 1) % 18;
  return `${offset === 0 ? 0 : -offset}s`;
};

const onPlanetLeave = (id: string) => {
  if (hoveredPlanetId.value === id) {
    hoveredPlanetId.value = null;
  }
};

const updateNavMode = () => {
  if (!headerRef.value || !navShell.value) return;
  const navOffset = window.innerWidth <= 520 ? 8 : 12;
  const navHeight = navShell.value.offsetHeight || 52;
  const headerBottom = headerRef.value.getBoundingClientRect().bottom;
  expandNav.value = headerBottom <= navHeight + navOffset + 24;
};

onMounted(() => {
  updateNavMode();
  window.addEventListener('scroll', updateNavMode, { passive: true });
  window.addEventListener('resize', updateNavMode);
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateNavMode);
  window.removeEventListener('resize', updateNavMode);
});
</script>

<style scoped>
.bg {
  width: calc(100% - 40px);
  margin: 0 auto;
  height: 376px;
  --header-height: 376px;
  --orbit-center-y: 108px;
  --planet-size: 112px;
  --orbit-size: 256px;
  --stage-clip: polygon(0.09% 0.14%, 5% 0.06%, 11% 0.18%, 17% 0.08%, 23% 0.22%, 29% 0.09%, 35% 0.20%, 42% 0.06%, 48% 0.18%, 55% 0.08%, 62% 0.20%, 69% 0.07%, 75% 0.19%, 82% 0.08%, 88% 0.21%, 94% 0.09%, 99.91% 0.12%, 99.97% 10%, 99.90% 21%, 99.96% 32%, 99.89% 43%, 99.95% 54%, 99.89% 65%, 99.97% 76%, 99.90% 87%, 99.95% 94%, 99.90% 99.84%, 94% 99.94%, 87% 99.80%, 80% 99.92%, 73% 99.78%, 66% 99.92%, 59% 99.80%, 52% 99.94%, 45% 99.82%, 38% 99.92%, 31% 99.80%, 24% 99.94%, 17% 99.82%, 10% 99.92%, 0.10% 99.86%, 0.03% 90%, 0.09% 79%, 0.04% 68%, 0.11% 57%, 0.05% 46%, 0.10% 35%, 0.03% 24%, 0.09% 13%);
  position: relative;
  overflow: visible;
}

/* 厚涂背景画层（独立 drop-shadow 包装，与文章卡片和页脚保持同一物理层级，且不影响 fixed 导航） */
.stage-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  filter: var(--sheet-shadow);
  pointer-events: none;
}

.stage-media {
  position: absolute;
  inset: 0;
  clip-path: var(--stage-clip);
  overflow: hidden;
  background: var(--card);
  pointer-events: none;
}

.stage-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: opacity 0.45s ease;
}

.stage-art--day {
  opacity: 1;
}

.stage-art--night {
  opacity: 0;
}

:global([data-theme="dark"] .stage-art--day) {
  opacity: 0;
}

:global([data-theme="dark"] .stage-art--night) {
  opacity: 1;
}

.stage-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 64% 66% at 50% 48%,
    rgba(255, 255, 255, 0.44) 0%,
    rgba(255, 255, 255, 0.14) 64%,
    rgba(255, 255, 255, 0.02) 100%
  );
  transition: background 0.35s ease;
}

:global([data-theme="dark"] .stage-veil) {
  background: radial-gradient(
    ellipse 66% 68% at 50% 48%,
    rgba(10, 17, 48, 0.46) 0%,
    rgba(10, 17, 48, 0.22) 64%,
    rgba(10, 17, 48, 0.06) 100%
  );
}

/* =============================================
   纯 CSS 3D 卫星轨道（原版 rotateZ + rotateY）
   ============================================= */
#space {
  position: absolute;
  inset: 0;
  width: 100%;
  height: var(--header-height);
  clip-path: var(--stage-clip);
  overflow: hidden;
  z-index: 5;
  transform-style: preserve-3d;
  perspective: 700px;
  pointer-events: none;
}

.space_field_wrapper {
  position: absolute;
  width: 100%;
  height: var(--header-height);
  transform-style: preserve-3d;
  pointer-events: none;
}

.space_field_wrapper:not(.satellite-wrapper) {
  z-index: 3;
}

.space_field_wrapper.orbit-tracks-wrapper {
  z-index: 1;
}

.orbit-track {
  position: absolute;
  top: var(--orbit-center-y);
  left: 50%;
  width: var(--orbit-size);
  height: var(--orbit-size);
  border-radius: 50%;
  box-sizing: border-box;
  border: 2.5px solid color-mix(in srgb, var(--planet-color) 48%, rgba(20, 20, 19, 0.24));
  --track-peak: 0.72;
  opacity: 0;
  transform: translate(-50%, -50%) rotateZ(var(--orbit-angle)) rotateX(90deg);
  pointer-events: none;
  animation: orbitTrackCycle 18s ease-in-out var(--track-delay, 0s) infinite;
  transition: opacity 0.28s ease, border-color 0.25s ease;
}

@keyframes orbitTrackCycle {
  0%    { opacity: 0; }
  3.5%  { opacity: var(--track-peak, 0.72); }
  12.5% { opacity: var(--track-peak, 0.72); }
  17%   { opacity: 0; }
  100%  { opacity: 0; }
}

#space.is-paused .orbit-tracks-wrapper:not(.has-hover) .orbit-track {
  animation-play-state: paused;
}

.orbit-tracks-wrapper.has-hover .orbit-track {
  animation: none;
  opacity: 0;
}

.orbit-tracks-wrapper.has-hover .orbit-track.is-active {
  opacity: 1;
  border-color: color-mix(in srgb, var(--planet-color) 82%, rgba(255, 255, 255, 0.25));
}

:global([data-theme="dark"] .orbit-track) {
  border-color: color-mix(in srgb, var(--planet-color) 52%, rgba(244, 242, 236, 0.26));
  --track-peak: 0.65;
}

:global([data-theme="dark"] .orbit-tracks-wrapper.has-hover .orbit-track.is-active) {
  opacity: 1;
  border-color: color-mix(in srgb, var(--planet-color) 86%, rgba(255, 255, 255, 0.45));
}

/* 母星 - 中心头像 */
.space_field.mother {
  position: absolute;
  top: var(--orbit-center-y);
  left: 50%;
  width: var(--planet-size);
  height: var(--planet-size);
  transform: translate(-50%, -50%);
  transform-style: preserve-3d;
}

.space_field.mother .planet {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--planet-size);
  height: var(--planet-size);
  overflow: hidden;
  border-radius: 100%;
  box-sizing: border-box;
  border: 4px solid rgba(255, 255, 255, 0.92);
  background: var(--card);
  box-shadow: 0 10px 26px -12px rgba(20, 20, 19, 0.24);
  transform: translate(-50%, -50%);
}

:global([data-theme="dark"] .space_field.mother .planet) {
  border-color: rgba(244, 242, 236, 0.22);
  box-shadow: 0 14px 32px -12px rgba(0, 0, 0, 0.55);
}

.space_field.mother .planet::before {
  content: none;
}

/* 卫星轨道 */
.satellite-wrapper {
  transform: none;
  z-index: 4;
  animation: satelliteDepth var(--orbit-duration) linear var(--orbit-delay) infinite;
}

.satellite-wrapper.is-hovered {
  z-index: 20 !important;
}

.space_field.satellite {
  position: absolute;
  top: var(--orbit-center-y);
  left: 50%;
  width: var(--orbit-size);
  height: var(--orbit-size);
  transform: translate(-50%, -50%);
  transform-style: preserve-3d;
  pointer-events: none;
  animation: orbit var(--orbit-duration) linear var(--orbit-delay) infinite;
}

.space_field.satellite .planet {
  position: absolute;
  top: 50%;
  left: 100%;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  cursor: pointer;
  pointer-events: auto;
  outline: none;
  transform: translate(-50%, -50%);
  animation: planet var(--orbit-duration) linear var(--orbit-delay) infinite;
}

.planet-sphere {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 100%;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2.5px solid rgba(255, 255, 255, 0.90);
  background: var(--planet-color, var(--accent-warm));
  color: #ffffff;
  box-shadow: 0 8px 18px -4px rgba(14, 24, 48, 0.22);
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.22s ease;
}

:global([data-theme="dark"] .space_field.satellite .planet-sphere) {
  border-color: rgba(244, 242, 236, 0.42);
  box-shadow:
    0 0 14px color-mix(in srgb, var(--planet-color) 46%, transparent),
    0 8px 20px -4px rgba(0, 0, 0, 0.55);
}

.planet-sphere::before {
  content: '';
  position: absolute;
  top: -15%;
  left: -15%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.45), transparent 65%);
  border-radius: 100%;
  pointer-events: none;
  z-index: 2;
}

.planet-icon {
  position: relative;
  z-index: 3;
  width: 16px;
  height: 16px;
  display: block;
}

.space_field.satellite .planet:hover .planet-sphere,
.space_field.satellite .planet:focus-visible .planet-sphere {
  transform: scale(1.18);
  box-shadow:
    0 0 0 4px color-mix(in srgb, var(--planet-color) 26%, transparent),
    0 10px 22px -4px rgba(14, 24, 48, 0.28);
}

/* 仅在悬停/聚焦时浮现的空间提示 */
.planet-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  z-index: 30;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2.5px 9px;
  border-radius: var(--radius-pill);
  background: rgba(253, 252, 249, 0.92);
  border: 1px solid rgba(20, 20, 19, 0.10);
  box-shadow: 0 4px 12px -4px rgba(20, 20, 19, 0.18);
  color: rgba(20, 20, 19, 0.72);
  font-family: var(--sans);
  font-size: 11px;
  line-height: 1.3;
  white-space: nowrap;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  opacity: 0;
  transform: translate(-50%, 4px);
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.planet-tooltip strong {
  color: #141413;
  font-weight: 650;
}

.tooltip-sep {
  opacity: 0.45;
}

:global([data-theme="dark"] .planet-tooltip) {
  background: rgba(14, 18, 32, 0.90);
  border-color: rgba(244, 242, 236, 0.16);
  color: rgba(244, 242, 236, 0.74);
  box-shadow: 0 6px 16px -4px rgba(0, 0, 0, 0.55);
}

:global([data-theme="dark"] .planet-tooltip strong) {
  color: #f4f2ec;
}

.space_field.satellite .planet:hover .planet-tooltip,
.space_field.satellite .planet:focus-visible .planet-tooltip {
  opacity: 1;
  transform: translate(-50%, 0);
}

#space.is-paused .satellite-wrapper,
#space.is-paused .space_field.satellite,
#space.is-paused .space_field.satellite .planet {
  animation-play-state: paused;
}

@keyframes orbit {
  0%   { transform: translate(-50%, -50%) rotateZ(var(--orbit-angle)) rotateY(0deg); }
  100% { transform: translate(-50%, -50%) rotateZ(var(--orbit-angle)) rotateY(360deg); }
}

@keyframes planet {
  0%   { transform: translate(-50%, -50%) rotateY(0deg) rotateZ(calc(var(--orbit-angle) * -1)); }
  100% { transform: translate(-50%, -50%) rotateY(-360deg) rotateZ(calc(var(--orbit-angle) * -1)); }
}

@keyframes satelliteDepth {
  0%,
  49.99% {
    z-index: 2;
  }

  50%,
  100% {
    z-index: 4;
  }
}

/* =============================================
   控制面板 & 标题（北欧磨砂材质）
   ============================================= */
.control-toggle {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--frost-line);
  background: var(--frost);
  color: var(--ink);
  font-size: 14px;
  cursor: pointer;
  z-index: 100;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, background-color 0.25s ease;
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
}

.control-toggle:hover {
  background: var(--frost-strong);
  transform: rotate(45deg);
}

.control-panel {
  position: absolute;
  top: 56px;
  right: 14px;
  width: 224px;
  background: var(--frost-strong);
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  padding: 14px 15px;
  color: var(--ink);
  font-family: var(--mono);
  font-size: 11.5px;
  z-index: 99;
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  box-shadow: var(--shadow-md);
}

.control-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent-warm-ink);
}

.control-close {
  background: none;
  border: none;
  color: var(--faint);
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  line-height: 1;
}

.control-close:hover {
  color: var(--ink);
}

.control-section { margin-bottom: 12px; }
.control-group { margin-bottom: 8px; }

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.checkbox-group input[type="checkbox"] {
  width: 14px;
  height: 14px;
  accent-color: var(--accent-warm);
}

.checkbox-group label {
  margin-bottom: 0;
  color: var(--text);
  font-size: 11.5px;
}

.btn-reset {
  width: 100%;
  padding: 7px;
  background: var(--chip);
  border: 1px solid var(--line);
  color: var(--ink);
  font-family: inherit;
  font-size: 11.5px;
  cursor: pointer;
  border-radius: 8px;
  margin-top: 8px;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.btn-reset:hover {
  background: var(--accent-warm-soft);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, transparent);
  color: var(--accent-warm-ink);
}

.header-content {
  position: absolute;
  top: 210px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(92%, 520px);
  text-align: center;
  pointer-events: none;
}

.avatar-wrapper {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  overflow: hidden;
  z-index: 1;
}

.avatar-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}

.name {
  font-family: var(--serif);
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 6px 0;
  color: #141413;
  letter-spacing: 0.02em;
  animation: nameFadeIn 0.6s ease forwards;
  opacity: 0;
  transform: translateY(10px);
}

:global([data-theme="dark"] .name) {
  color: #f4f2ec;
  text-shadow: 0 2px 18px rgba(10, 17, 48, 0.55);
}

@keyframes nameFadeIn {
  to { opacity: 1; transform: translateY(0); }
}

.zym {
  font-family: var(--sans);
  font-size: 14px;
  font-weight: 500;
  color: rgba(20, 20, 19, 0.76);
  margin: 0;
  position: relative;
  padding: 0 18px;
  animation: nameFadeIn 0.6s ease forwards;
  animation-delay: 0.16s;
  opacity: 0;
  transform: translateY(10px);
}

:global([data-theme="dark"] .zym) {
  color: rgba(244, 245, 247, 0.88);
  text-shadow: 0 1px 10px rgba(10, 17, 48, 0.72);
}

.zym::before,
.zym::after {
  content: '“';
  font-size: 17px;
  color: var(--accent-warm);
  margin: 0 3px;
  opacity: 0.9;
}

.zym::after {
  content: '”';
}

.nav-shell {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 16px;
  z-index: 30;
  width: min(92%, 720px);
  margin: 0 auto;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .bg {
    width: calc(100% - 24px);
    height: 364px;
    --header-height: 364px;
    --orbit-center-y: 100px;
    --planet-size: 96px;
    --orbit-size: 216px;
  }

  .space_field.satellite .planet {
    width: 28px;
    height: 28px;
  }

  .planet-icon {
    width: 13px;
    height: 13px;
  }

  .name { font-size: 24px; }
  .zym { font-size: 13.5px; padding: 0 14px; }
  .control-panel { width: 204px; right: 12px; }
  .control-toggle { width: 32px; height: 32px; font-size: 14px; right: 12px; top: 12px; }
  .header-content { top: 198px; }
  .nav-shell { bottom: 14px; width: calc(100% - 16px); }
}

@media (max-width: 500px) {
  .bg {
    width: calc(100% - 32px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stage-art,
  .stage-veil,
  .orbit-track,
  .planet-sphere,
  .planet-tooltip,
  .name,
  .zym {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }

  .orbit-track {
    opacity: 0;
  }

  .orbit-tracks-wrapper.has-hover .orbit-track.is-active {
    opacity: 1;
  }

  .satellite-wrapper,
  .space_field.satellite,
  .space_field.satellite .planet {
    animation-play-state: paused;
  }
}
</style>
