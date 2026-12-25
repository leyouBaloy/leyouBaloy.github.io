<template>
  <div ref="headerRef" class="bg">
    <!-- 厚涂油画背景层（浅/深双主题同步切换） -->
    <div class="stage-media" aria-hidden="true">
      <img src="/images/paint/hero-day.webp" alt="" class="stage-art stage-art--day" />
      <img src="/images/paint/hero-night.webp" alt="" class="stage-art stage-art--night" />
      <div class="stage-veil"></div>
    </div>

    <!-- 纯 CSS 3D 卫星轨道动画背景 -->
    <div id="space">
      <div class="space_field_wrapper">
        <div class="space_field mother">
          <div class="planet">
            <div v-if="showBailey" class="avatar-wrapper">
              <img :src="avatarUrl" class="avatar-img" alt="Bailey avatar">
            </div>
          </div>
        </div>
      </div>
      <div
        v-for="i in orbitCount"
        :key="'w' + i"
        class="space_field_wrapper satellite-wrapper"
        :style="getOrbitStyle(i)"
      >
        <div class="space_field satellite">
          <div class="planet"></div>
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
        <div class="control-group">
          <label>轨道数量 <span class="value">{{ orbitCount }}</span></label>
          <input type="range" v-model.number="orbitCount" min="1" max="8" step="1">
        </div>
        <div class="control-group checkbox-group">
          <input type="checkbox" v-model="showBailey" id="showBailey">
          <label for="showBailey">显示头像</label>
        </div>
      </div>

      <button class="btn-reset" @click="resetSettings">恢复默认</button>
    </div>

    <!-- 名字+座右铭 -->
    <div class="header-content">
      <h1 class="name">Bailey</h1>
      <p class="zym">读万卷书，行万里路</p>
      <div class="social-links">
        <a href="https://github.com/leyouBaloy" target="_blank" rel="noopener" class="social-icon" title="GitHub" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
        <a href="mailto:sunbaile@foxmail.com" class="social-icon" title="Email" aria-label="Email">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/>
          </svg>
        </a>
      </div>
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

const expandNav = ref(false);
const headerRef = ref<HTMLElement | null>(null);
const navShell = ref<HTMLElement | null>(null);

// 控制面板
const showControls = ref(false);
const orbitCount = ref(3);
const showBailey = ref(true);

const resetSettings = () => {
  orbitCount.value = 3;
  showBailey.value = true;
};

// 柔和北欧油画颜料配色
const satelliteColors = [
  '#d97757',
  '#7b95b8',
  '#7d9b8c',
  '#9d8fb8',
  '#d9a07e',
  '#8aa8c7',
  '#b0a2c7',
  '#89aba0',
];

const getOrbitStyle = (index: number): Record<string, string> => ({
  '--orbit-angle': `${(index - 1) * -22}deg`,
  '--orbit-duration': `${2200 + (index - 1) * 420}ms`,
  '--planet-color': satelliteColors[(index - 1) % satelliteColors.length],
});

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
  --orbit-center-y: 106px;
  --planet-size: 112px;
  --orbit-size: 230px;
  position: relative;
  overflow: visible;
  border-radius: 14px;
  box-shadow:
    0 1px 2px rgba(20, 20, 19, 0.05),
    0 12px 28px -14px rgba(32, 28, 22, 0.16);
}

:global([data-theme="dark"] .bg) {
  box-shadow: 0 14px 32px -14px rgba(0, 0, 0, 0.65);
}

/* 厚涂背景画层（独立裁切圆角，不影响 fixed 导航定位） */
.stage-media {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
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
    rgba(10, 17, 48, 0.44) 0%,
    rgba(10, 17, 48, 0.20) 64%,
    rgba(10, 17, 48, 0.06) 100%
  );
}

/* =============================================
   纯 CSS 3D 卫星轨道动画
   ============================================= */
#space {
  position: absolute;
  inset: 0;
  width: 100%;
  height: var(--header-height);
  border-radius: 14px;
  overflow: hidden;
  z-index: 2;
  transform-style: preserve-3d;
  perspective: 700px;
  pointer-events: none;
}

.space_field_wrapper {
  position: absolute;
  width: 100%;
  height: var(--header-height);
  transform-style: preserve-3d;
}

.space_field_wrapper:not(.satellite-wrapper) {
  z-index: 3;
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
  animation: satelliteDepth var(--orbit-duration) linear infinite;
}

.space_field.satellite {
  position: absolute;
  top: var(--orbit-center-y);
  left: 50%;
  width: var(--orbit-size);
  height: var(--orbit-size);
  transform: translate(-50%, -50%);
  transform-style: preserve-3d;
  animation: orbit var(--orbit-duration) linear infinite;
}

.space_field.satellite .planet {
  position: absolute;
  top: 50%;
  left: 100%;
  width: 16px;
  height: 16px;
  overflow: hidden;
  border-radius: 100%;
  box-sizing: border-box;
  border: 2px solid rgba(255, 255, 255, 0.85);
  background: var(--planet-color, var(--accent-warm));
  box-shadow: 0 3px 10px rgba(20, 20, 19, 0.14);
  transform: translate(-50%, -50%);
  animation: planet var(--orbit-duration) linear infinite;
}

.space_field.satellite .planet::before {
  content: '';
  position: absolute;
  top: -15%;
  left: -15%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), transparent 68%);
  border-radius: 100%;
  pointer-events: none;
  z-index: 2;
}

@keyframes orbit {
  0%   { transform: translate(-50%, -50%) rotateZ(var(--orbit-angle)) rotateY(0deg); }
  100% { transform: translate(-50%, -50%) rotateZ(var(--orbit-angle)) rotateY(360deg); }
}

@keyframes planet {
  0%   { transform: translate(-50%, -50%) rotateY(0deg); }
  100% { transform: translate(-50%, -50%) rotateY(-360deg); }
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
   控制面板 & 内容（北欧磨砂材质）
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
  top: 64px;
  right: 18px;
  width: 236px;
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

.control-group label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
  color: var(--muted);
  font-size: 11.5px;
}

.control-group .value {
  color: var(--accent-warm-ink);
  font-variant-numeric: tabular-nums;
}

.control-group input[type="range"] {
  width: 100%;
  height: 4px;
  -webkit-appearance: none;
  background: var(--line-strong);
  border-radius: 2px;
  outline: none;
}

.control-group input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  background: var(--accent-warm);
  border-radius: 50%;
  cursor: pointer;
}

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
  top: 176px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(92%, 520px);
  text-align: center;
  pointer-events: auto;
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
  margin: 0 0 4px 0;
  color: #141413;
  letter-spacing: 0.01em;
  animation: nameFadeIn 0.6s ease forwards;
  opacity: 0;
  transform: translateY(10px);
}

:global([data-theme="dark"] .name) {
  color: #f4f2ec;
  text-shadow: 0 2px 18px rgba(10, 17, 48, 0.45);
}

@keyframes nameFadeIn {
  to { opacity: 1; transform: translateY(0); }
}

.zym {
  font-family: var(--sans);
  font-size: 14px;
  font-weight: 500;
  color: rgba(20, 20, 19, 0.76);
  margin: 0 0 10px 0;
  position: relative;
  padding: 0 18px;
  animation: nameFadeIn 0.6s ease forwards;
  animation-delay: 0.16s;
  opacity: 0;
  transform: translateY(10px);
}

:global([data-theme="dark"] .zym) {
  color: rgba(244, 245, 247, 0.84);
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

.social-links {
  display: flex;
  gap: 12px;
  margin-top: 2px;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--frost);
  border: 1px solid var(--frost-line);
  color: #141413;
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  backdrop-filter: blur(14px) saturate(1.4);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: var(--shadow);
  opacity: 0;
  transform: translateY(14px);
  animation: slideUpFade 0.55s ease forwards;
}

:global([data-theme="dark"] .social-icon) {
  background: rgba(16, 24, 48, 0.60);
  border-color: rgba(255, 255, 255, 0.16);
  color: #f4f5f7;
}

.social-icon:nth-child(1) { animation-delay: 0.24s; }
.social-icon:nth-child(2) { animation-delay: 0.32s; }

@keyframes slideUpFade {
  to { opacity: 1; transform: translateY(0); }
}

.social-icon:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: var(--shadow-md);
  color: var(--accent-warm);
  background: var(--frost-strong);
}

.social-icon svg {
  width: 16px;
  height: 16px;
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
@media (max-width: 924px) {
  .bg,
  .stage-media,
  #space {
    border-radius: 0 0 14px 14px;
  }
}

@media (max-width: 768px) {
  .bg {
    width: calc(100% - 24px);
    height: 364px;
    --header-height: 364px;
    --orbit-center-y: 98px;
    --planet-size: 102px;
    --orbit-size: 210px;
    border-radius: 14px;
  }

  .stage-media,
  #space {
    border-radius: 14px;
  }

  .name { font-size: 25px; }
  .zym { font-size: 13.5px; padding: 0 14px; }
  .social-icon { width: 32px; height: 32px; }
  .social-icon svg { width: 16px; height: 16px; }
  .control-panel { width: 204px; right: 12px; }
  .control-toggle { width: 32px; height: 32px; font-size: 14px; right: 12px; top: 12px; }
  .header-content { top: 166px; }
  .nav-shell { bottom: 14px; width: calc(100% - 16px); }
}

@media (prefers-reduced-motion: reduce) {
  .stage-art,
  .stage-veil,
  .name,
  .zym,
  .social-icon {
    animation: none;
    opacity: 1;
    transform: none;
    transition: none;
  }

  .space_field.satellite,
  .space_field.satellite .planet,
  .satellite-wrapper {
    animation: none;
  }
}
</style>
