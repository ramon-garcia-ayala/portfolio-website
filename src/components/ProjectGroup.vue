<template>
  <div class="project-group">
    <div
      v-for="(image, i) in project.images"
      :key="i"
      class="image-wrapper"
    >
      <img
        :src="`/images/${project.id}/${image}`"
        :alt="`${project.title} — render ${i + 1}`"
        loading="lazy"
      />
      <div class="image-overlay">
        <span class="image-title">{{ project.title }}</span>
        <span class="image-year">{{ project.year }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped>
.project-group {
  display: contents;
}

.image-wrapper {
  position: relative;
  overflow: hidden;
  background: #f0f0f0;
  cursor: pointer;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.image-wrapper:hover img {
  transform: scale(1.03);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.image-wrapper:hover .image-overlay {
  opacity: 1;
}

.image-title {
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.image-year {
  color: rgba(255, 255, 255, 0.65);
  font-size: 11px;
  margin-top: 2px;
}
</style>
