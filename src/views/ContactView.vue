<template>
  <div class="contact-page">
    <div class="contact-content">
      <h1>Contact</h1>

      <div class="contact-info">
        <div class="contact-row">
          <span class="contact-label">Email</span>
          <a href="mailto:<!-- tu@email.com -->" class="contact-value">
            <!-- tu@email.com -->
          </a>
        </div>
        <div class="contact-row">
          <span class="contact-label">LinkedIn</span>
          <a
            href="https://www.linkedin.com/in/ramon-garciaa/"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-value"
          >linkedin.com/in/ramon-garciaa ↗</a>
        </div>
        <div class="contact-row">
          <span class="contact-label">Instagram</span>
          <a
            href="https://www.instagram.com/ramongarcia.architecture/"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-value"
          >@ramongarcia.architecture ↗</a>
        </div>
        <div class="contact-row">
          <span class="contact-label">IAAC Blog</span>
          <a
            href="https://blog.iaac.net/user/ramon.garcia/"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-value"
          >blog.iaac.net/user/ramon.garcia ↗</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  min-height: calc(100vh - var(--header-height));
  display: flex;
  align-items: center;
  padding: 4rem 2rem;
}

.contact-content {
  max-width: 640px;
  margin: 0 auto;
  width: 100%;
}

h1 {
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 0.02em;
  margin-bottom: 3rem;
}

.contact-info {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border);
}

.contact-row {
  display: flex;
  align-items: baseline;
  gap: 2rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--color-border);
}

.contact-label {
  min-width: 90px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.contact-value {
  font-size: 14px;
  transition: color 0.2s;
}

.contact-value:hover {
  color: var(--color-text-muted);
}
</style>
