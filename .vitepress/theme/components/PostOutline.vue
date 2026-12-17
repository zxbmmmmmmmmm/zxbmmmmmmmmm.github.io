<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onContentUpdated } from 'vitepress'
import { getHeaders, useActiveAnchor, type OutlineItem } from '../composables/outline'

const container = ref<HTMLElement>()
const marker = ref<HTMLElement>()
const headers = ref<OutlineItem[]>([])

function update() {
  headers.value = getHeaders()
}

onMounted(update)
onContentUpdated(update)

useActiveAnchor(container, marker)
</script>

<template>
  <nav v-if="headers.length" class="outline" ref="container" aria-label="On this page">
    <h2 class="outline-title">目录</h2>
    <div class="outline-content">
      <ul class="outline-list">
        <li v-for="item in headers" :key="item.link">
          <a
            class="outline-link"
            :class="{ nested: item.level === 3 }"
            :href="item.link"
            :title="item.title"
          >{{ item.title }}</a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.outline-content {
  position: relative;
  padding-left: 8px;
}

.outline-list {
  position: relative;
  z-index: 1;
  gap: 16px;
  display: flex;
  flex-direction: column;
}

.outline-title {
  font-size: 16px;
  padding-bottom: 20px;
}

.outline-link {
  display: block;
  font-size: 1rem;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color 0.25s;
}

.outline-link.nested {
  padding-left: 16px;
}

.outline-link:hover,
.outline-link.active {
  color: var(--color-text);
}
</style>
