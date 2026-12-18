<script setup lang="ts">
import ArticleList from './ArticleList.vue'
import PostTagFilter from './PostTagFilter.vue'
import { usePostTags } from '../composables/postTags'

const { filteredPosts } = usePostTags()
</script>

<template>
  <div class="posts-view">
    <PostTagFilter variant="mobile" />
    <ArticleList class="article-list" :posts="filteredPosts" />
  </div>
</template>
<style scoped>
.posts-view {
  display: grid;
}

.article-list {
  width: 100%;
  margin-inline: auto;
}
</style>
