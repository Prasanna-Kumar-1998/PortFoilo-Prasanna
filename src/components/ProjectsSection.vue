<template>
  <section id="projects" class="section-wrapper bg-subtle">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="layout" :size="14" />
          <span>Featured Portfolio</span>
        </div>
        <h2 class="section-title">
          Engineering & <span class="gradient-accent">Academic Projects</span>
        </h2>
        <p class="section-subtitle">
          From production FinTech trading platforms to deep learning cybersecurity models and data analytics engines.
        </p>

        <!-- Category Filters -->
        <div class="project-filters">
          <button 
            v-for="filter in filters" 
            :key="filter.id"
            class="filter-pill"
            :class="{ 'active': activeCategory === filter.id }"
            @click="activeCategory = filter.id"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">
        <div 
          v-for="project in filteredProjects" 
          :key="project.id" 
          class="project-card glass-card"
        >
          <!-- Card Top Bar -->
          <div class="card-top">
            <div class="project-badge-wrap">
              <span class="badge-pill" :class="getBadgeClass(project.category)">
                {{ project.badge }}
              </span>
              <span class="timeline-text">{{ project.timeline }}</span>
            </div>

            <div class="project-icon-box">
              <BaseIcon :name="getProjectIcon(project.category)" :size="20" />
            </div>
          </div>

          <!-- Card Header & Titles -->
          <h3 class="project-card-title">{{ project.title }}</h3>
          <p class="project-card-subtitle">{{ project.subtitle }}</p>

          <!-- Summary -->
          <p class="project-card-summary">{{ project.summary }}</p>

          <!-- Core Feature Bullets -->
          <div class="features-preview">
            <div 
              v-for="(f, fIdx) in project.features.slice(0, 3)" 
              :key="fIdx" 
              class="feature-row"
            >
              <span class="bullet-dot"></span>
              <span class="feature-text">{{ f }}</span>
            </div>
          </div>

          <!-- Tech Stack Tags -->
          <div class="card-bottom">
            <div class="project-tags">
              <span 
                v-for="tech in project.technologies" 
                :key="tech" 
                class="tech-tag"
              >
                {{ tech }}
              </span>
            </div>

            <button 
              class="btn btn-outline btn-sm view-details-btn" 
              @click="$emit('select-project', project)"
            >
              <span>View Architecture</span>
              <BaseIcon name="chevron-right" :size="14" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projectsData } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

defineEmits(['select-project'])

const activeCategory = ref('all')

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'fintech', label: 'FinTech & Trading' },
  { id: 'ai', label: 'Cyber Security & ML' },
  { id: 'fullstack', label: 'Full Stack Web' },
  { id: 'data', label: 'Data Science & BI' }
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') {
    return projectsData
  }
  return projectsData.filter(p => p.category === activeCategory.value)
})

function getBadgeClass(cat) {
  switch (cat) {
    case 'fintech': return 'badge-green'
    case 'ai': return 'badge-purple'
    case 'data': return 'badge-blue'
    default: return 'badge-blue'
  }
}

function getProjectIcon(cat) {
  switch (cat) {
    case 'fintech': return 'smartphone'
    case 'ai': return 'shield'
    case 'data': return 'database'
    default: return 'server'
  }
}
</script>

<style scoped>
.bg-subtle {
  background: rgba(255, 255, 255, 0.012);
}

.project-filters {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.filter-pill {
  padding: 0.45rem 1.1rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-pill:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

.filter-pill.active {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 4px 14px var(--accent-primary-glow);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-normal);
  position: relative;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-hover);
  box-shadow: var(--shadow-lg);
}

.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.project-badge-wrap {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.timeline-text {
  font-size: 0.775rem;
  font-family: var(--font-mono);
  color: var(--text-muted);
}

.project-icon-box {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.project-card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.35rem;
  line-height: 1.35;
}

.project-card-subtitle {
  font-size: 0.85rem;
  color: var(--accent-primary);
  font-weight: 600;
  margin-bottom: 1rem;
}

.project-card-summary {
  font-size: 0.925rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
  flex-grow: 1;
}

.features-preview {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
  padding: 0.85rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}

[data-theme='light'] .features-preview {
  background: rgba(0, 0, 0, 0.02);
}

.feature-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.bullet-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-primary);
  flex-shrink: 0;
}

.feature-text {
  font-size: 0.825rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-bottom {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-color);
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.view-details-btn {
  width: 100%;
}
</style>
