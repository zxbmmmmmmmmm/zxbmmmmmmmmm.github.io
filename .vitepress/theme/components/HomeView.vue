<script setup lang="ts">
import { data as posts } from '../posts.data'
import { data as projects } from '../projects.data'
import { nextTick, onUnmounted, ref } from 'vue'

import Github from '../icons/Github.vue'
import ArrowRight2 from '../icons/8/ArrowRight2.vue'
import ProjectCard from './ProjectCard.vue'
import { getTagGroups, getTagLink } from '../shared/tags.ts'
import { computed, onMounted } from 'vue'
import AboutCard from './AboutCard.vue'
import ArrowLeft2 from '../icons/8/ArrowLeft2.vue'
import Tiles from './Tiles.vue'
const tags = computed(() => getTagGroups(posts))

let resizeObserver: ResizeObserver | undefined = undefined
const carousel = ref<HTMLElement | null>(null)
const carouselContainer = ref<HTMLElement | null>(null)
const cardWidth = ref(0)
const visibleProjectCount = ref(1)
const visibleProjectStart = ref(0)
const isCarouselScrolling = ref(false)
const minCardWidth = 300
const gap = 16

const updateLayout = (containerWidth: number) => {
  let cardsCount = Math.max(
    1,
    Math.floor((containerWidth + gap) / (minCardWidth + gap))
  )
  visibleProjectCount.value = cardsCount
  cardWidth.value = (containerWidth - gap * (cardsCount - 1)) / cardsCount
  nextTick(updateScrollState)
}

const canScrollPrev = ref(false)
const canScrollNext = ref(false)

const updateScrollState = () => {
  const el = carousel.value
  if (!el) return
  visibleProjectStart.value = Math.round(el.scrollLeft / (cardWidth.value + gap))
  canScrollPrev.value = el.scrollLeft > 0
  canScrollNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
}

const isProjectVisible = (index: number) =>
  index >= visibleProjectStart.value &&
  index < visibleProjectStart.value + visibleProjectCount.value

const handleCarouselScroll = () => {
  isCarouselScrolling.value = true
}

const handleCarouselScrollEnd = () => {
  updateScrollState()
  isCarouselScrolling.value = false
}

const scrollPrev = () => {
  const el = carousel.value
  if (!el) return
  el.scrollBy({ left: -(cardWidth.value + gap), behavior: 'smooth' })
  canScrollPrev.value = el.scrollLeft - (cardWidth.value + gap) > 0
  canScrollNext.value = true
}
const scrollNext = () => {
  const el = carousel.value
  if (!el) return
  el.scrollBy({ left: cardWidth.value + gap, behavior: 'smooth' })
  canScrollPrev.value = true
  canScrollNext.value =
    el.scrollLeft + (cardWidth.value + gap) + el.clientWidth <
    el.scrollWidth - 1
}

onMounted(() => {
  if (carouselContainer.value) {
    resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        updateLayout(entry.contentRect.width)
      }
    })
    resizeObserver.observe(carouselContainer.value)
  }
  carousel.value?.addEventListener('scroll', handleCarouselScroll, {
    passive: true
  })
  carousel.value?.addEventListener('scrollend', handleCarouselScrollEnd, {
    passive: true
  })
})
onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  carousel.value?.removeEventListener('scroll', handleCarouselScroll)
  carousel.value?.removeEventListener('scrollend', handleCarouselScrollEnd)
})
</script>

<template>
  <div class="layout">
    <div class="section header">
      <div class="section-content">
        <Tiles />
      </div>
    </div>
    <div class="section">
      <div class="section-content first-post">
        <h5>
          {{ posts[0].date.string }}
        </h5>
        <a :href="posts[0].url">
          <h3>
            {{ posts[0].title }}
          </h3>
        </a>
        <div v-if="posts[0].excerpt" v-html="posts[0].excerpt"></div>
        <a class="continue-reading" :href="posts[0].url">
          <ArrowRight2 />
          <p>继续阅读</p>
        </a>
      </div>
    </div>

    <div class="section posts-section">
      <ul class="section-content posts-section-content">
        <li v-for="post in posts.slice(1, 4)">
          <div class="post-item">
            <a :href="post.url">
              <h4>{{ post.title }}</h4>
            </a>
            <div class="post-item-excerpt" v-if="post.excerpt" v-html="post.excerpt"></div>
            <a class="continue-reading" :href="post.url">
              <ArrowRight2 />
              <p>继续阅读</p>
            </a>
          </div>
        </li>
      </ul>
    </div>
    <div class="section">
      <div class="section-content section-content-tags">
        <h2>标签</h2>
        <ul class="tags-list">
          <li v-for="tag in tags">
            <a :href="getTagLink(tag.name)">
              <h3>
                {{ tag.name }}
              </h3>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="section section-projects">
      <div class="section-content section-content-projects">
        <div class="carousel-header">
          <h2>项目</h2>
          <div class="carousel-controls">
            <button class="carousel-btn" :disabled="!canScrollPrev" @click="scrollPrev">
              <ArrowLeft2 />
            </button>
            <button class="carousel-btn" :disabled="!canScrollNext" @click="scrollNext">
              <ArrowRight2 />
            </button>
          </div>
        </div>
        <div
          class="carousel-container"
          :class="{ 'is-scrolling': isCarouselScrolling }"
          ref="carouselContainer"
        >
          <ul class="projects-grid" ref="carousel">
            <li
              v-for="(project, index) in projects"
              :key="project.url"
              :class="{ 'is-visible': isProjectVisible(index) }"
            >
              <ProjectCard v-bind="project" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.layout {
  display: grid;
}

.section {
  min-height: clamp(200px, 25svh, 300px);
  padding: 24px 64px;
  align-content: center;
}

.section-content {
  display: grid;
  padding: 24px;
  width: 100%;
  max-width: var(--content-max-width);
  margin: 0 auto;
}

/* === Hero Header === */
.header {
  background-image:
    linear-gradient(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.5)),
    url(../assets/header.jpg);
  background-size: cover;
  background-position: center;
  min-height: clamp(400px, 50svh, 800px);
  color: #ffffff;
}

/* === Featured & Recent Posts === */
.first-post {
  gap: 1rem;
}

.first-post :deep(a) {
  color: var(--color-text);
}

.continue-reading {
  display: flex;
  gap: 12px;
  color: var(--color-text);
  font-size: larger;
  align-items: center;
}

.continue-reading svg {
  height: 24px;
  width: 24px;
}

.posts-section {
  --posts-section-bg: #5c2d91;
  background: var(--posts-section-bg);
  color: #ffffff;
  width: 100%;
}

.posts-section-content {
  display: flex;
  width: 100%;
  gap: 4rem;
  overflow-x: auto;
}

.post-item {
  display: flex;
  flex-direction: column;
  max-height: 196px;
  gap: 0.75rem;
}

.post-item-excerpt {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  word-break: break-word;
}

.post-item :deep(a) {
  color: #ffffff;
}

/* === Tags Section === */
.section-content-tags {
  gap: 1rem;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  column-gap: 32px;
  row-gap: 8px;
}

.tags-list a {
  color: var(--color-text);
}

/* === Projects Carousel Section === */
.section-projects {
  background: var(--color-accent);
  color: var(--color-accent-fg);
}

.section-content-projects {
  gap: 24px;
}

.carousel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1;
}

.carousel-controls {
  display: flex;
  gap: 16px;
}

.carousel-btn {
  width: 32px;
  height: 32px;
  background: transparent;
  font-size: 1rem;
}

.carousel-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

.carousel-container {
  --tile-overflow-inline: 32px;
  --tile-overflow-block: 48px;
  position: relative;
  min-width: 0;
  width: 100%;
  overflow: visible;
}

.carousel-container::before,
.carousel-container::after {
  position: absolute;
  inset-block: calc(-1 * var(--tile-overflow-block));
  z-index: 2;
  width: var(--tile-overflow-inline);
  content: '';
  background: var(--color-accent);
}

.carousel-container::before {
  right: 100%;
}

.carousel-container::after {
  left: 100%;
}

.carousel-container.is-scrolling::before,
.carousel-container.is-scrolling::after {
  z-index: 4;
}

.projects-grid {
  display: flex;
  gap: 16px;
  list-style: none;
  padding: var(--tile-overflow-block) var(--tile-overflow-inline);
  margin: calc(-1 * var(--tile-overflow-block))
    calc(-1 * var(--tile-overflow-inline));
  overflow-x: auto;
  scrollbar-width: none;
}

.projects-grid::-webkit-scrollbar {
  display: none;
}

.projects-grid li {
  flex: 0 0 v-bind('cardWidth + "px"');
}

.projects-grid li.is-visible {
  position: relative;
  z-index: 3;
}

@media (width < 720px) {
  .section {
    padding: 24px 16px;
  }
}

@media (width >= 720px) {
  .posts-section-content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }

  .header {
    background-attachment: fixed;
  }

  .post-item {
    height: 100%;
  }

  .post-item .continue-reading {
    margin-top: auto;
  }
}
</style>
