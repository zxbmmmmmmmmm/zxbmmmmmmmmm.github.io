<script setup lang="ts">
import { useData, useRoute, Content } from 'vitepress'
import PostOutline from './PostOutline.vue'
import PostTagFilter from './PostTagFilter.vue'
import VButton from './VButton.vue'
import { getTagLink } from '../shared/tags'
import { formatDate } from '../shared/utils.ts'
import GiscusComments from './GiscusComments.vue'
import PostNavigation from './PostNavigation.vue'
import PostAttachments from './PostAttachments.vue'

const { frontmatter } = useData()
const route = useRoute()
</script>

<template>
  <section class="post-page">
    <div class="post-header full-bleed" :class="{ 'has-bg': frontmatter.date }">
      <h1 v-if="frontmatter.title" class="post-title">
        {{ frontmatter.title }}
      </h1>
      <p v-if="frontmatter.date">
        {{ formatDate(new Date(frontmatter.date)) }}
      </p>
      <div v-if="frontmatter.tag?.length" class="post-tags">
        <VButton
          class="tag-button"
          v-for="tag in frontmatter.tag"
          :key="tag"
          :text="tag"
          :href="getTagLink(tag)"
          :normalize-href="false"
        />
      </div>
    </div>
    <div class="post-view" :class="{ 'has-bg': frontmatter.date }">
      <Content
        class="post-content"
        :class="{ 'has-bg': frontmatter.date }"
      />
      <PostAttachments class="post-attachments-mobile" />
      <PostNavigation />
      <GiscusComments
        v-if="frontmatter.date || frontmatter.comment"
        :key="route.path"
        class="comments"
      />
    </div>
    <aside class="post-aside">
      <div
        class="post-aside-sticky"
        :class="{
          'post-aside-sticky-tags': frontmatter.pageType === 'posts'
        }"
      >
        <PostTagFilter
          v-if="frontmatter.pageType === 'posts'"
          variant="sidebar"
        />
        <template v-else>
          <PostAttachments class="post-attachments-desktop" />
          <PostOutline />
        </template>
      </div>
    </aside>
  </section>
</template>

<style scoped>
.post-page {
  --aside-width: 256px;
  display: grid;
  grid-template-columns:
    [full-start] minmax(0, 1fr)
    [content-start] minmax(0, calc(var(--content-max-width) - var(--aside-width)))
    [aside-start] var(--aside-width)
    [content-end] minmax(0, 1fr) [full-end];
}

.post-header {
  grid-column: full;
  padding-block: 48px 0;
}

.post-header.has-bg {
  padding-block: 48px 16px;
  background: var(--color-accent);
  color: var(--color-accent-fg);
}

.post-view {
  grid-column: content-start / aside-start;
  --post-content-padding: 12px 12px 48px 48px;
  min-height: calc(100dvh - var(--header-height));
}

.post-view.has-bg {
  --post-content-padding: 24px 48px 48px;
  background: var(--color-bg-card-alt);
}

.post-aside {
  grid-column: aside-start / content-end;
  padding: 32px;
}

.post-aside-sticky {
  position: sticky;
  top: calc(var(--header-height) + 32px);
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-height: calc(100dvh - var(--header-height) - 64px);
  overflow-y: auto;
}

.post-aside-sticky-tags {
  overflow: hidden;
}

.post-attachments-mobile {
  display: none;
}

.post-title {
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
  line-height: 40px;
  font-size: 28px;
  font-weight: 200;
}

.post-header p {
  margin: 16px 0;
  line-height: 28px;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.tag-button {
  background: var(--color-bg-card);
  color: var(--color-text);
}

.post-content {
  padding: var(--post-content-padding);
}

.comments {
  margin: 48px;
}

@media (width >= 768px) {
  .post-title {
    font-size: 32px;
  }
}

@media (width <= 1120px) {
  .post-page {
    grid-template-columns:
      [full-start content-start] minmax(0, 1fr) [content-end full-end];
  }

  .post-view,
  .post-view.has-bg {
    grid-column: content;
    --post-content-padding: 12px 48px 48px;
  }

  .post-aside {
    display: none;
  }

  .post-attachments-mobile {
    display: block;
    margin: 0 48px 48px;
  }
}

@media (width <= 720px) {
  .post-header,
  .post-header.has-bg {
    --gutter: 24px;
    padding-block: 24px 4px;
  }

  .post-view,
  .post-view.has-bg {
    --post-content-padding: 0 24px 24px;
  }

  .post-attachments-mobile {
    margin: 0 24px 24px;
  }

  .comments {
    margin: 24px;
  }
}
</style>
