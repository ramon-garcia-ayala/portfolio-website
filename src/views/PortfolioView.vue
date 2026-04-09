<template>
  <div class="portfolio-page">
    <div class="canva-wrapper">
      <iframe
        loading="lazy"
        src="https://www.canva.com/design/DAHEVC3w6SQ/42v1t5XYe5tmnFcpfY8q0g/view?embed"
        allowfullscreen
        allow="fullscreen"
      />
    </div>
    <p class="canva-credit">
      <a
        href="https://www.canva.com/design/DAHEVC3w6SQ/42v1t5XYe5tmnFcpfY8q0g/view"
        target="_blank"
        rel="noopener noreferrer"
      >Open in Canva ↗</a>
    </p>
  </div>
</template>

<style scoped>
.portfolio-page {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.canva-wrapper {
  position: relative;
  width: 100%;
  padding-top: 70.7143%;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.1);
  background: #f0f0f0;
}

.canva-wrapper iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: none;
}

.canva-credit {
  margin-top: 1rem;
  text-align: right;
  font-size: 12px;
  color: var(--color-text-muted);
}

.canva-credit a:hover {
  color: var(--color-text);
}
</style>
