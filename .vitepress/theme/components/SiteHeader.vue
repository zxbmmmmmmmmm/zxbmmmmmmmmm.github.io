<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

defineProps<{ title: string }>()

const hidden = ref(false)
let lastY = 0
let timer: ReturnType<typeof setTimeout> | null = null

function onScroll() {
  const y = window.scrollY
  if (y > lastY) {
    if (!timer)
      timer = setTimeout(() => {
        hidden.value = true
        timer = null
      }, 300)
  } else {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    hidden.value = false
  }
  lastY = y
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header full-bleed" :class="{ 'header-hidden': hidden }">
    <a class="site-logo" href="/">{{ title }}</a>
    <ul>
      <a href="/posts">文章</a>
      <a href="/projects">项目</a>
      <a href="/friends">友链</a>
      <a href="/board">留言板</a>
    </ul>
  </header>
</template>

<style scoped>
.site-header {
  --gutter: 32px;
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 2rem;
  padding-block: 16px;
  background: var(--color-bg-page);
  border-bottom: 1px solid var(--color-divider);
}

.site-logo {
  color: var(--color-text);
  font-weight: 600;
}

.site-header ul {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.site-header ul a {
  color: var(--color-text-muted);
}

.site-header a:hover {
  color: var(--color-accent);
}

@media (width <= 640px) {
  .site-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.75rem;
  }
}

@media (height <= 900px) {
  .site-header {
    transition: transform 0.3s ease;
  }

  .site-header.header-hidden {
    transform: translateY(-100%);
  }
}
</style>
