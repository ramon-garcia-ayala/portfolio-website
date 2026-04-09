<template>
  <div class="about-page">
    <div class="about-content">
      <div class="about-text">
        <h1>Ramon Garcia</h1>
        <p class="about-subtitle">Architect</p>

        <div class="about-bio">
          <p>
            <!-- Escribe aquí tu bio. Puedes usar múltiples párrafos. -->
            Architecture graduate with a specialization in Computational Design
            from IAAC (Institute for Advanced Architecture of Catalonia).
            Focused on the intersection of technology and spatial design.
          </p>
        </div>

        <div class="about-details">
          <div class="detail-row">
            <span class="detail-label">Education</span>
            <span class="detail-value">IAAC — Master in Advanced Architecture</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Based in</span>
            <span class="detail-value"><!-- Ciudad --></span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Email</span>
            <span class="detail-value">
              <a href="mailto:<!-- tu@email.com -->"><!-- tu@email.com --></a>
            </span>
          </div>
        </div>

        <div class="about-links">
          <a
            href="https://www.linkedin.com/in/ramon-garciaa/"
            target="_blank"
            rel="noopener noreferrer"
          >LinkedIn ↗</a>
          <a
            href="https://www.instagram.com/ramongarcia.architecture/"
            target="_blank"
            rel="noopener noreferrer"
          >Instagram ↗</a>
          <a
            href="https://blog.iaac.net/user/ramon.garcia/"
            target="_blank"
            rel="noopener noreferrer"
          >IAAC Blog ↗</a>
        </div>
      </div>

      <div class="about-photo">
        <!-- Coloca tu foto en /public/images/photo.jpg -->
        <img :src="photoSrc" alt="Ramon Garcia" />
      </div>
    </div>
  </div>
</template>

<script setup>
const photoSrc = '/images/photo.jpg'
</script>

<style scoped>
.about-page {
  min-height: calc(100vh - var(--header-height));
  display: flex;
  align-items: center;
  padding: 4rem 2rem;
}

.about-content {
  max-width: 900px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 5rem;
  align-items: start;
}

h1 {
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 0.02em;
  margin-bottom: 4px;
}

.about-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 2rem;
}

.about-bio p {
  font-size: 15px;
  line-height: 1.8;
  color: var(--color-text);
  margin-bottom: 2.5rem;
}

.about-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2.5rem;
  border-top: 1px solid var(--color-border);
  padding-top: 1.5rem;
}

.detail-row {
  display: flex;
  gap: 2rem;
  font-size: 13px;
}

.detail-label {
  color: var(--color-text-muted);
  min-width: 90px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 11px;
}

.detail-value a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.about-links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.about-links a {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  transition: color 0.2s;
}

.about-links a:hover {
  color: var(--color-text);
}

.about-photo {
  position: sticky;
  top: calc(var(--header-height) + 2rem);
}

.about-photo img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  filter: grayscale(10%);
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .about-photo {
    position: static;
    order: -1;
    max-width: 280px;
  }
}
</style>
