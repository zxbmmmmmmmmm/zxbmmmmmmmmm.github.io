<template>
  <div class="layout">
    <img class="akrin" src="./assets/akrin.png" />
    <div class="description">
      <h1>404 Not Found</h1>
      <h3>这里似乎什么都没有</h3>
    </div>
  </div>
</template>
<style scoped>
.layout {
  display: flex;
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 24px;
  gap: 32px;
}

.description {
  margin: auto 0;
}

.akrin {
  max-width: 600px;
  max-height: 600px;
}

.description h1 {
  font-size: 56px;
}

@media (width <= 960px) {
  .layout {
    flex-direction: column;
  }

  .description {
    text-align: center;
  }

  .description h1 {
    font-size: 42px;
  }

  .akrin {
    margin: 0 auto;
  }
}

html.dark .akrin {
  filter: invert();
}
</style>
