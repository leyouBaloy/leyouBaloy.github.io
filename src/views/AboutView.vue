<template>
  <main>
    <div class="container">
      <!-- 关于我 -->
      <section class="about-section">
        <h1 class="section-title">关于我 🧍</h1>
        <p class="intro-text">虽然我们都不喜欢被打标签，但是通过标签可以快速了解一个人。</p>
        <InfoCards></InfoCards>
      </section>

      <!-- 关于本站 -->
      <section class="about-section">
        <h1 class="section-title">关于本站 🌐</h1>
        <div class="site-intro">
          <p>本站是使用 <strong>Vue3 + Naive UI</strong> 开发的纯静态博客。使用 <strong>markdown-it</strong> 插件来对 markdown 文件进行渲染。</p>
          
          <p>该博客借鉴了 <a target="_blank" href="https://github.com/dillonzq/LoveIt">LoveIt</a> 和 <a target="_blank" href="https://skywt.cn/">SkyWT</a>，感谢你们给我提供了许多灵感！❤</p>
          
          <div class="tech-stack">
            <span class="tech-tag">Vue3</span>
            <span class="tech-tag">TypeScript</span>
            <span class="tech-tag">Naive UI</span>
            <span class="tech-tag">Vite</span>
            <span class="tech-tag">Markdown</span>
            <span class="tech-tag">GitHub Pages</span>
          </div>
          
          <div class="blog-history">
            <div class="history-item">
              <span class="year">WordPress</span>
              <span class="desc">最初的博客</span>
            </div>
            <div class="history-item">
              <span class="year">Hexo</span>
              <span class="desc">静态博客</span>
            </div>
            <div class="history-item">
              <span class="year">Hugo</span>
              <span class="desc">Go 语言</span>
            </div>
            <div class="history-item">
              <span class="year">VuePress</span>
              <span class="desc">Vue 驱动</span>
            </div>
            <div class="history-item active">
              <span class="year">自制主题</span>
              <span class="desc">全新开始</span>
            </div>
          </div>
          
          <div class="cta-buttons">
            <a href="https://github.com/leyouBaloy/leyouBaloy.github.io" target="_blank" class="btn btn-primary">
              ⭐ Star 项目
            </a>
            <a href="https://github.com/leyouBaloy" target="_blank" class="btn btn-secondary">
              👨‍💻 关注我
            </a>
          </div>
        </div>
      </section>

      <!-- 技术栈 -->
      <section class="about-section">
        <h1 class="section-title">技术栈 🛠️</h1>
        <div class="skills-grid">
          <div class="skill-card">
            <div class="skill-icon">⚡</div>
            <h3>前端</h3>
            <p>Vue3, TypeScript, Naive UI, Vite</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon">☁️</div>
            <h3>部署</h3>
            <p>GitHub Pages, CI/CD</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon">📝</div>
            <h3>内容</h3>
            <p>Markdown, markdown-it</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon">🔧</div>
            <h3>工具</h3>
            <p>Git, VS Code, Node.js</p>
          </div>
        </div>
      </section>

      <!-- 留言板 -->
      <section class="about-section">
        <h1 class="section-title">留言板 📋</h1>
        <p class="guestbook-tip">有问题或者建议？欢迎留言~</p>
        <div class="comment" ><GlassComments term="about" /></div>
      </section>

      <Foot></Foot>
    </div>
  </main>
  
</template>

<script setup>
import InfoCards from "@/components/InfoCards.vue";
import Foot from "@/components/Foot.vue";
import GlassComments from "@/components/GlassComments.vue";

</script>

<style scoped>
main {
  max-width: 900px;
  margin: auto;
  min-height: 100vh;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
}

.about-section {
  margin-bottom: 50px;
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-title {
  font-family: var(--display);
  font-size: 28px;
  font-weight: 750;
  letter-spacing: -0.025em;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--accent-warm);
  color: var(--ink);
  background: none;
  -webkit-text-fill-color: initial;
  display: inline-block;
}

.intro-text {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.8;
  margin-bottom: 30px;
}

.site-intro {
  background: var(--bg-soft);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 28px 30px;
  border-left: 3px solid var(--accent-warm);
}

.site-intro p {
  margin-bottom: 15px;
  line-height: 1.8;
  color: var(--text);
}

.site-intro a {
  color: var(--accent-warm-ink);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.site-intro a:hover {
  text-decoration: underline;
  opacity: 0.85;
}

.site-intro strong {
  color: var(--ink);
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 20px 0;
}

.tech-tag {
  padding: 5px 12px;
  background: var(--accent-warm-soft);
  border: 1px solid color-mix(in srgb, var(--accent-warm) 20%, transparent);
  color: var(--accent-warm-ink);
  border-radius: var(--radius-xs);
  font-family: var(--mono);
  font-size: 12.5px;
  font-weight: 500;
}

.blog-history {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 20px 0;
}

.history-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 20px;
  background: var(--card);
  border: 1px solid var(--line);
  color: var(--ink);
  border-radius: 12px;
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.history-item:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, var(--line));
}

.history-item.active {
  background: var(--solid);
  border-color: transparent;
  color: var(--on-solid);
}

.history-item .year {
  font-family: var(--mono);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  font-size: 14px;
}

.history-item .desc {
  font-size: 12px;
  opacity: 0.72;
  margin-top: 4px;
}

.cta-buttons {
  display: flex;
  gap: 12px;
  margin-top: 25px;
}

.btn {
  padding: 11px 24px;
  border-radius: var(--radius-pill);
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.btn-primary {
  background: var(--solid);
  color: var(--on-solid);
}

.btn-primary:hover {
  background: color-mix(in srgb, var(--solid) 88%, var(--accent-warm));
  transform: translateY(-2px);
}

.btn-secondary {
  background: var(--card);
  color: var(--ink);
  border: 1px solid var(--line-strong);
}

.btn-secondary:hover {
  border-color: var(--accent-warm);
  color: var(--accent-warm-ink);
  transform: translateY(-2px);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 18px;
}

.skill-card {
  background: var(--card);
  border: 1px solid var(--line);
  padding: 24px 20px;
  border-radius: 16px;
  text-align: center;
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.skill-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: color-mix(in srgb, var(--accent-warm) 35%, var(--line));
}

.skill-icon {
  font-size: 32px;
  margin-bottom: 12px;
}

.skill-card h3 {
  margin: 0 0 8px 0;
  color: var(--ink);
  font-size: 16px;
}

.skill-card p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.guestbook-tip {
  color: var(--muted);
  margin-bottom: 20px;
}

.comment {
  min-height: 200px;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .section-title {
    font-size: 24px;
  }
  
  .site-intro {
    padding: 20px;
  }
  
  .blog-history {
    justify-content: center;
  }
  
  .cta-buttons {
    flex-direction: column;
  }
  
  .btn {
    text-align: center;
  }
}
</style>
