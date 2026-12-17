<script setup lang="ts">
import Tile from './Tile.vue'

export interface Friend {
  name: string
  avatar: string
  description?: string
  link: string
}
defineProps<{ friend: Friend }>()
</script>
<template>
  <Tile :href="friend.link" class="friend-card">
    <img class="avatar" :src="friend.avatar" />
    <div class="friend-content">
      <h1 class="friend-name">{{ friend.name }}</h1>
      <p v-if="friend.description">{{ friend.description }}</p>
    </div>
  </Tile>
</template>
<style scoped>
.friend-card {
  display: flex;
  padding: 0;
  background: var(--color-bg-card-alt);
}

.avatar {
  flex-shrink: 0;
  height: 128px;
  width: 128px;
  object-fit: cover;
}

.friend-content {
  flex: 1;
  min-width: 0;
  padding: 12px 24px;
  display: flex;
  gap: 12px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

.friend-content p {
  line-height: normal;
  margin: 0;
}
</style>
