<template>
  <div class="stats-bar-wrapper">
    <div class="container">
      <div class="stats-grid glass-card">
        <div 
          v-for="(item, idx) in stats" 
          :key="idx" 
          class="stat-item"
        >
          <div class="stat-number-wrapper">
            <span class="stat-value gradient-accent">{{ item.value }}</span>
            <span class="stat-unit">{{ item.unit }}</span>
          </div>
          <p class="stat-label">{{ item.label }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { stats } from '../data/portfolioData'
</script>

<style scoped>
.stats-bar-wrapper {
  margin-top: -2rem;
  margin-bottom: 3rem;
  position: relative;
  z-index: 10;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 1.75rem 2rem;
  gap: 1.5rem;
  background: var(--bg-card);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
}

.stat-item:not(:last-child)::after {
  content: '';
  position: absolute;
  right: -0.75rem;
  top: 15%;
  height: 70%;
  width: 1px;
  background: var(--border-color);
}

.stat-number-wrapper {
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
  margin-bottom: 0.35rem;
}

.stat-value {
  font-size: 2.25rem;
  font-weight: 800;
  font-family: var(--font-mono);
  line-height: 1;
}

.stat-unit {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-primary);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
  max-width: 180px;
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  .stat-item:nth-child(2)::after {
    display: none;
  }
}

@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .stat-item::after {
    display: none !important;
  }
}
</style>
