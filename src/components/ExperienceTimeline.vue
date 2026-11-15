<template>
  <section id="experience" class="section-wrapper bg-subtle">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="briefcase" :size="14" />
          <span>Career Journey</span>
        </div>
        <h2 class="section-title">
          Professional <span class="gradient-accent">Work Experience</span>
        </h2>
        <p class="section-subtitle">
          Proven track record in high-frequency FinTech trading development and cross-functional operations management.
        </p>
      </div>

      <div class="timeline-container">
        <div 
          v-for="job in experienceData" 
          :key="job.id" 
          class="timeline-card glass-card"
          :class="{ 'card-current': job.isCurrent }"
        >
          <!-- Card Header -->
          <div class="card-header">
            <div class="role-info">
              <div class="role-title-row">
                <h3 class="role-title">{{ job.role }}</h3>
                <span 
                  class="badge-pill" 
                  :class="job.isCurrent ? 'badge-green' : 'badge-blue'"
                >
                  {{ job.badge }}
                </span>
              </div>
              <div class="company-row">
                <span class="company-name">{{ job.company }}</span>
                <span class="dot-separator">•</span>
                <span class="location-name">
                  <BaseIcon name="map-pin" :size="14" />
                  {{ job.location }}
                </span>
              </div>
            </div>

            <div class="period-badge">
              <BaseIcon name="calendar" :size="14" />
              <span>{{ job.period }}</span>
            </div>
          </div>

          <!-- Description -->
          <p class="role-description">{{ job.description }}</p>

          <!-- Highlights List -->
          <div class="highlights-section">
            <h4 class="highlights-heading">Key Contributions & Responsibilities:</h4>
            <ul class="highlights-list">
              <li 
                v-for="(point, pIdx) in job.highlights" 
                :key="pIdx" 
                class="highlight-item"
              >
                <div class="highlight-bullet">
                  <BaseIcon name="check" :size="14" />
                </div>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>

          <!-- Technologies Footer -->
          <div class="card-footer">
            <span class="tech-label">Technologies & Tools:</span>
            <div class="tech-tags-list">
              <span 
                v-for="tech in job.technologies" 
                :key="tech" 
                class="tech-tag"
                :class="{ 'tech-tag-primary': isPrimaryTech(tech) }"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { experienceData } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

const primaryTechs = ['Vue.js', 'Flutter', 'Golang', 'MariaDB', 'GORM', 'KRA Integration']

function isPrimaryTech(tech) {
  return primaryTechs.includes(tech)
}
</script>

<style scoped>
.bg-subtle {
  background: rgba(255, 255, 255, 0.015);
}

.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 980px;
  margin: 0 auto;
}

.timeline-card {
  padding: 2.25rem;
  position: relative;
  transition: all var(--transition-normal);
}

.timeline-card.card-current {
  border-left: 4px solid var(--accent-primary);
  box-shadow: 0 10px 30px -10px var(--accent-primary-glow);
}

.timeline-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
}

/* Card Header */
.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.role-info {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.role-title-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.role-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
}

.company-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: var(--text-secondary);
  flex-wrap: wrap;
}

.company-name {
  font-weight: 600;
  color: var(--text-primary);
}

.dot-separator {
  color: var(--text-muted);
}

.location-name {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--text-muted);
  font-size: 0.85rem;
}

.period-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  font-size: 0.825rem;
  font-family: var(--font-mono);
  color: var(--text-secondary);
}

[data-theme='light'] .period-badge {
  background: rgba(0, 0, 0, 0.04);
}

/* Description */
.role-description {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

/* Highlights */
.highlights-section {
  margin-bottom: 1.75rem;
}

.highlights-heading {
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 0.85rem;
  font-weight: 600;
}

.highlights-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.highlight-bullet {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

/* Footer / Tech Tags */
.card-footer {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-color);
}

.tech-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.tech-tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>
