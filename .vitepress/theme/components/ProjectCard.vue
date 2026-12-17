<script setup lang="ts">
import Tile from './Tile.vue'

defineProps<{
  name: string
  url: string
  description?: string
  headerImage?: string
  repository?: string
  tags?: string[]
}>()
</script>
<template>
  <Tile :href="repository" class="project-card">
    <h3 class="project-title">{{ name }}</h3>

    <img v-if="headerImage" :src="headerImage" class="project-header-image" alt="" />
    <div class="project-body">
      <div class="project-body-content">
        <p v-if="description" class="project-desc">{{ description }}</p>
        <ul v-if="tags?.length" class="tag-list">
          <li v-for="tag in tags" :key="tag">
            <span class="tag-text">{{ tag }}</span>
          </li>
        </ul>
      </div>
      <div class="bg-container">
        <div class="bg"></div>
        <div class="bg-2"></div>
      </div>

    </div>

  </Tile>
</template>
<style scoped>
.project-card {
  display: grid;
  padding: 0;
  background: var(--color-bg-card-alt);
  color: var(--color-text);
  overflow: hidden;
}

.project-header-image {
  display: block;
  width: 100%;
  height: 200px;
  object-fit: cover;
  margin: 0;
}

.project-body {
  position: relative;
  overflow: hidden;
}

.project-body-content {
  position: relative;
  display: grid;
  gap: 0.5rem;
  padding: 1.25rem 1.6rem;
  z-index: 2;
}

.project-card h3 {
  margin: 0;
  font-weight: 400;
  line-height: 2rem;
  letter-spacing: 0.5px;
  padding: 0.5rem 1.6rem;
  font-size: 1.1rem;
  background: var(--color-bg-subtle);
}

.project-desc {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1rem;
}

.tag-list {
  gap: 0.25rem;
}

.tag-list li:not(:first-child)::before {
  content: '·';
  color: var(--color-text-muted);
  display: inline-block;
  margin-right: 0.25rem;
}

.tag-text {
  padding: 0;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1rem;
}

.bg-container {
  position: absolute;
  top: 0;
  left: 35%;
  width: 100%;
  height: 100%;
  rotate: -45deg;
  transform-origin: center;
  pointer-events: none;
  z-index: 0;
}

.bg,
.bg-2 {
  width: 100%;
  height: 80%;
  pointer-events: none;
  transition: scale 0.2s ease;
}

.bg {
  background: var(--color-bg-elevated);
}

.bg-2 {
  background: var(--color-bg-subtle);
}

.project-card:hover .bg {
  scale: 2;
}

.project-card:hover .bg-2 {
  scale: 1.2;
}
</style>
