<template>
  <section id="skills" class="section-wrapper">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="cpu" :size="14" />
          <span>Technical Competencies</span>
        </div>
        <h2 class="section-title">
          Core Qualifications & <span class="gradient-accent">Tech Stack</span>
        </h2>
        <p class="section-subtitle">
          Comprehensive skill set covering modern frontend interfaces, cross-platform mobile apps, performant backend services, and cloud systems.
        </p>

        <!-- Category Filters -->
        <div class="filter-pills">
          <button 
            class="filter-pill" 
            :class="{ 'active': activeTab === 'all' }"
            @click="activeTab = 'all'"
          >
            All Disciplines
          </button>
          <button 
            v-for="cat in skillsCategories" 
            :key="cat.category" 
            class="filter-pill"
            :class="{ 'active': activeTab === cat.category }"
            @click="activeTab = cat.category"
          >
            <BaseIcon :name="cat.icon" :size="15" />
            <span>{{ cat.category }}</span>
          </button>
        </div>
      </div>

      <!-- Skills Cards Grid -->
      <div class="skills-grid">
        <div 
          v-for="category in filteredCategories" 
          :key="category.category" 
          class="skill-category-card glass-card"
        >
          <div class="category-header">
            <div class="category-icon-box">
              <BaseIcon :name="category.icon" :size="20" />
            </div>
            <h3 class="category-title">{{ category.category }}</h3>
          </div>

          <div class="skills-items-list">
            <div 
              v-for="skill in category.skills" 
              :key="skill.name" 
              class="skill-item"
            >
              <div class="skill-info">
                <div class="skill-name-row">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span v-if="skill.primary" class="primary-badge">Production Focus</span>
                </div>
                <span class="skill-percentage">{{ skill.level }}%</span>
              </div>

              <!-- Animated Progress Bar -->
              <div class="progress-bar-bg">
                <div 
                  class="progress-bar-fill" 
                  :style="{ width: `${skill.level}%` }"
                  :class="{ 'fill-primary': skill.primary }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stack Summary Banner -->
      <div class="stack-summary glass-card">
        <div class="summary-item">
          <span class="summary-label">Primary Frameworks:</span>
          <span class="summary-val">Vue.js 3 & Flutter (Dart)</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-item">
          <span class="summary-label">Backend & Services:</span>
          <span class="summary-val">Golang, GORM, REST APIs</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-item">
          <span class="summary-label">Databases & Cloud:</span>
          <span class="summary-val">MariaDB, SQL, AWS Solutions</span>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-item">
          <span class="summary-label">Architectures:</span>
          <span class="summary-val">FinTech Microservices, MERN, MEAN</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { skillsCategories } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

const activeTab = ref('all')

const filteredCategories = computed(() => {
  if (activeTab.value === 'all') {
    return skillsCategories
  }
  return skillsCategories.filter(cat => cat.category === activeTab.value)
})
</script>

<style scoped>
.filter-pills {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1rem;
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

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 1.75rem;
  margin-bottom: 2.5rem;
}

.skill-category-card {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.category-icon-box {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.category-title {
  font-size: 1.15rem;
  font-weight: 700;
}

.skills-items-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.skill-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.skill-name-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.skill-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.primary-badge {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.1rem 0.45rem;
  border-radius: var(--radius-full);
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent-primary);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.skill-percentage {
  font-size: 0.775rem;
  font-family: var(--font-mono);
  color: var(--text-muted);
}

.progress-bar-bg {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-full);
  overflow: hidden;
}

[data-theme='light'] .progress-bar-bg {
  background: rgba(0, 0, 0, 0.06);
}

.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
  border-radius: var(--radius-full);
  transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.progress-bar-fill.fill-primary {
  background: linear-gradient(90deg, #10b981, #34d399);
}

/* Stack Summary */
.stack-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.summary-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.summary-val {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
}

.summary-divider {
  width: 1px;
  height: 35px;
  background: var(--border-color);
}

@media (max-width: 900px) {
  .summary-divider {
    display: none;
  }
  .stack-summary {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
}

@media (max-width: 500px) {
  .stack-summary {
    grid-template-columns: 1fr;
  }
}
</style>
