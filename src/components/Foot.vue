<template>
  <footer class="foot-card surface-night">
    <div class="foot-frame" aria-hidden="true">
      <div class="foot-art-wrap">
        <img src="/images/paint/night-sky.webp" alt="" class="foot-art" />
        <div class="foot-veil"></div>
      </div>
    </div>

    <div class="footer-container">
      <div class="jump">
        <a href="https://www.travellings.cn/go.html" target="_blank" rel="noopener">
          <img src="https://www.travellings.cn/assets/logo.gif" alt="开往-友链接力" class="travellings-logo" title="开往-友链接力" />
        </a>
        <a class="rss-link" href="/rss.xml" title="订阅 RSS">订阅 RSS</a>
      </div>

      <div class="webring">
        <a href="https://www.boyouquan.com/certificates/www.imbailey.cn" title="正在博友圈履约中" target="_blank" rel="noopener">
          <img src="https://www.boyouquan.com/images/logo/performance.svg?domainName=www.imbailey.cn" alt="正在博友圈履约中" style="height:26px;max-width:none;" />
        </a>
        <a href="https://blogscn.fun/" title="BLOGS·CN" target="_blank" rel="noopener">
          <img src="https://photo.xiangming.site/img/blogscn.png" alt="本站已加入BLOGS·CN" />
        </a>
        <a href="https://www.foreverblog.cn/" title="十年之约" target="_blank" rel="noopener">
          <img src="https://www.foreverblog.cn/assets/images/site-v10/logo-dark.png" alt="十年之约" />
        </a>
        <a href="https://boke.lu/" title="博客录" target="_blank" rel="noopener">
          <img src="https://boke.lu/%E5%8D%9A%E5%AE%A2%E5%BD%95logo%E5%9B%9B%E7%89%88%E5%8A%A0%E5%AE%BD%E7%89%88%E7%99%BD1-70k.png" alt="博客录" />
        </a>
      </div>

      <div class="icp">
        <a href="https://icp.gov.moe/?keyword=20260283" target="_blank" rel="noopener">萌ICP备20260283号</a>
        <span class="icp-sep" aria-hidden="true">·</span>
        <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">鲁ICP备2024110354号</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
.foot-card {
  position: relative;
  margin: 36px 20px 24px;
  padding: 26px 20px 22px;
  --foot-clip: polygon(0.09% 0.24%, 6% 0.10%, 13% 0.28%, 20% 0.12%, 28% 0.30%, 35% 0.10%, 43% 0.26%, 51% 0.12%, 59% 0.30%, 67% 0.11%, 75% 0.28%, 83% 0.12%, 91% 0.26%, 99.91% 0.20%, 99.97% 16%, 99.90% 34%, 99.96% 52%, 99.89% 70%, 99.95% 86%, 99.90% 99.76%, 92% 99.90%, 84% 99.72%, 76% 99.88%, 68% 99.70%, 60% 99.88%, 52% 99.72%, 44% 99.90%, 36% 99.74%, 28% 99.88%, 20% 99.70%, 12% 99.88%, 0.10% 99.78%, 0.03% 84%, 0.09% 66%, 0.04% 48%, 0.11% 30%, 0.04% 14%);
  background: transparent;
  overflow: visible;
}

.foot-frame {
  position: absolute;
  inset: 0;
  z-index: 0;
  filter: var(--sheet-shadow);
  pointer-events: none;
}

.foot-art-wrap {
  position: absolute;
  inset: 0;
  background: var(--navy);
  clip-path: var(--foot-clip);
  pointer-events: none;
  overflow: hidden;
}

.foot-art {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 70%;
  opacity: 0.58;
}

.foot-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10, 17, 48, 0.42) 0%, rgba(10, 17, 48, 0.72) 100%);
}

.footer-container {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.jump {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

.travellings-logo {
  width: auto;
  height: 28px;
  display: block;
}

.rss-link {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f4f5f7;
  font: 600 12.5px/1 var(--mono);
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.rss-link:hover {
  background: var(--accent-warm);
  border-color: var(--accent-warm);
  color: #fff;
}

.webring {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.webring a {
  display: inline-flex;
  align-items: center;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.webring a:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.16);
}

.footer-container .webring img {
  height: 16px;
  width: auto;
  max-width: 100px;
  display: block;
}

.icp {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font: 400 12px/1.4 var(--mono);
  color: rgba(244, 245, 247, 0.56);
  font-variant-numeric: tabular-nums;
}

.icp a {
  text-decoration: none;
  color: rgba(244, 245, 247, 0.72);
  transition: color 0.2s ease;
}

.icp a:hover {
  color: #ff9c6e;
}

@media (max-width: 520px) {
  .foot-card {
    margin: 28px 16px 20px;
    padding: 22px 14px 18px;
  }
}
</style>
