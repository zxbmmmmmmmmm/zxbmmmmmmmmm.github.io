<script setup lang="ts">
import { getTagLink, getTopTags } from '../shared/tags'
import { data as posts } from '../posts.data'

import { computed, ref, onMounted, onUnmounted } from 'vue'

defineProps<{ text: string }>()
const tags = computed(() => getTopTags(posts))

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a href="/" class="footer-logo">Betta_Fish</a>
        <p class="footer-desc">{{ text }}</p>
      </div>
      <nav class="footer-nav">
        <div class="footer-nav-group">
          <h3 class="footer-nav-title">导航</h3>
          <ul>
            <li><a href="/about">关于</a></li>
            <li><a href="/posts">文章</a></li>
            <li><a href="/projects">项目</a></li>
            <li><a href="/friends">友链</a></li>
            <li><a href="/board">留言板</a></li>
          </ul>
        </div>
        <div class="footer-nav-group">
          <h3 class="footer-nav-title">标签</h3>
          <ul>
            <li v-for="tag in tags" :key="tag.name">
              <a :href="getTagLink(tag.name)">{{ tag.name }}</a>
            </li>
          </ul>
        </div>
        <div class="footer-nav-group">
          <h3 class="footer-nav-title">链接</h3>
          <ul>
            <li>
              <a
                href="https://github.com/zxbmmmmmmmmm"
                target="_blank"
                rel="noreferrer"
                >GitHub</a
              >
            </li>
            <li>
              <a
                href="https://www.zhihu.com/people/bettafish"
                target="_blank"
                rel="noreferrer"
                >知乎</a
              >
            </li>
            <li>
              <a
                href="https://www.cnblogs.com/BettaFish"
                target="_blank"
                rel="noreferrer"
                >博客园</a
              >
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-text">
        <span>© {{ year }} Betta_Fish</span>
        <span>Built with VitePress</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-bg-nav);
  color: var(--color-nav-muted);
  font-size: 0.825rem;
  margin-top: auto;
}

.footer-inner {
  display: flex;
  gap: 4rem;
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 2.5rem 48px 2rem;
}

.footer-logo {
  display: inline-block;
  color: var(--color-nav-fg-strong);
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  text-decoration: none;
}

.footer-logo:hover {
  color: var(--color-accent);
}

.footer-desc {
  color: var(--color-nav-muted);
  line-height: 1.6;
  max-width: 280px;
}

.footer-nav {
  display: flex;
  gap: 4rem;
  flex-wrap: wrap;
}

.footer-nav-title {
  color: var(--color-nav-fg-strong);
  font-size: 0.8125rem;
  font-weight: 600;
  margin: 0 0 0.75rem;
}

.footer-nav-group ul {
  display: grid;
  grid-template-rows: repeat(3, 1fr);
  grid-auto-flow: column;
  gap: 0.5rem 2rem;
}

.footer-nav-group a {
  color: var(--color-nav-muted);
  text-decoration: none;
}

.footer-nav-group a:hover {
  color: var(--color-nav-fg-strong);
}

.footer-bottom {
  border-top: 1px solid var(--color-nav-border);
}

.footer-bottom-text {
  display: flex;
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 24px 48px;
  gap: 16px;
}

@media (width <= 640px) {
  .footer-inner {
    flex-direction: column;
    gap: 2rem;
  }
}
</style>
