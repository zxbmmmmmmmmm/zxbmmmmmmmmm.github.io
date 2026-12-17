<script setup lang="ts">
defineProps<{
  href?: string
}>()
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    class="tile"
    :href="href"
    draggable="false"
    @dragstart.prevent
  >
    <slot />
  </component>
</template>

<style scoped>
.tile {
  display: block;
  padding: 16px 20px;
  background-color: var(--color-secondary-fg);
  color: var(--tile-color, var(--color-text));
  position: relative;
  isolation: isolate;
  box-shadow: 0 0 0 0 var(--color-shadow);
  transition:
    scale 0.25s ease,
    box-shadow 0.25s ease;
  text-decoration: none;
  -webkit-user-drag: none;
}

.tile::after {
  position: absolute;
  inset: 0;
  z-index: 10;
  content: '';
  pointer-events: none;
  border-radius: inherit;
  box-shadow: inset 0 0 0 0 #ffffff;
  transition: box-shadow 0.25s ease;
}

.tile:active {
  scale: 0.98;
  z-index: 1;
}

.tile:active::after {
  box-shadow: inset 0 0 0 2px #ffffff;
}

@media (hover: hover) {
  .tile:hover:not(:active) {
    color: var(--tile-color, var(--color-text));
    scale: 1.05;
    z-index: 1;
    box-shadow: 0 10px 25px -5px var(--color-shadow);
  }

  .tile:hover:not(:active)::after {
    box-shadow: inset 0 0 0 2px #ffffff;
  }

  .tile:active {
    scale: 1.03;
  }
}

@media (width <= 520px) {
  .tile {
    padding: 12px;
  }
}
</style>
