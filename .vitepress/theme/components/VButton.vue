<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { EXTERNAL_URL_RE } from '../shared/utils'
import { normalizeLink } from '../shared/utils'

interface Props {
  text?: string
  href?: string
  theme?: 'default' | 'accent'
  rel?: string
  normalizeHref?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  normalizeHref: true
})

const isExternal = computed(
  () => props.href && EXTERNAL_URL_RE.test(props.href)
)

const component = computed(() => {
  return props.href ? 'a' : 'button'
})

const resolvedHref = computed(() => {
  if (!props.href) return undefined
  return props.normalizeHref ? normalizeLink(props.href) : withBase(props.href)
})
</script>

<template>
  <component
    :is="component"
    class="v-button"
    :class="[theme]"
    :href="resolvedHref"
    :rel="props.rel ?? (isExternal ? 'noreferrer' : undefined)"
  >
    <slot>{{ text }}</slot>
  </component>
</template>

<style scoped>
.v-button {
  display: inline-flex;
  gap: 12px;
  padding: 0.45rem 1rem;
  color: var(--color-text);
  font-weight: 600;
  text-align: center;
  background: var(--color-bg-subtle);
  border-radius: var(--border-radius-control);
  transition:
    scale 0.2s ease,
    background-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  text-decoration: none;
}

.v-button :deep(svg) {
  fill: currentColor;
  stroke: currentColor;
}

.v-button.accent {
  color: var(--color-accent-fg);
  background: var(--color-accent);
}

.v-button:active {
  scale: 0.96;
}

@media (hover: hover) {
  .v-button:hover {
    color: var(--color-text);
    background: var(--color-bg-elevated);
  }

  .v-button.accent:hover {
    color: var(--color-accent-fg);
    background: var(--color-accent-hover);
  }
}
</style>
