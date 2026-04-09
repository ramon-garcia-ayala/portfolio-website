<template>
  <div class="grid">
    <ProjectGroup
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />
  </div>
</template>

<script setup>
import ProjectGroup from './ProjectGroup.vue'
import { projects } from '../data/projects.js'
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
}

/* Cada 7 imágenes, la primera es grande (2 columnas) */
.grid :deep(.image-wrapper:nth-child(7n + 1)) {
  grid-column: span 2;
  aspect-ratio: 16 / 9;
}

.grid :deep(.image-wrapper) {
  aspect-ratio: 4 / 3;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .grid :deep(.image-wrapper:nth-child(7n + 1)) {
    grid-column: span 2;
  }
}

@media (max-width: 540px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .grid :deep(.image-wrapper:nth-child(7n + 1)) {
    grid-column: span 1;
  }
}
</style>
