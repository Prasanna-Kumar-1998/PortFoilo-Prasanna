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
<<<<<<< HEAD
  margin-top: -2rem;
=======
  margin-top: -1.5rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  margin-bottom: 3rem;
  position: relative;
  z-index: 10;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
<<<<<<< HEAD
  padding: 1.75rem 2rem;
  gap: 1.5rem;
=======
  padding: 1.5rem 1.75rem;
  gap: 1.25rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  right: -0.75rem;
=======
  right: -0.65rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  font-size: 0.85rem;
=======
  font-size: 0.825rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  color: var(--text-muted);
  font-weight: 500;
  max-width: 180px;
}

@media (max-width: 900px) {
<<<<<<< HEAD
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
=======
  .stats-bar-wrapper {
    margin-top: 0;
    margin-bottom: 2.5rem;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    padding: 1.25rem 1.5rem;
  }

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  .stat-item:nth-child(2)::after {
    display: none;
  }
}

<<<<<<< HEAD
@media (max-width: 500px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .stat-item::after {
    display: none !important;
  }
=======
@media (max-width: 600px) {
  .stats-bar-wrapper {
    margin-top: 0.5rem;
    margin-bottom: 2rem;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
    padding: 0.85rem;
    border-radius: var(--radius-md);
    box-sizing: border-box;
    width: 100%;
  }

  .stat-item {
    min-width: 0;
    box-sizing: border-box;
    padding: 0.75rem 0.5rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-sm);
  }

  [data-theme='light'] .stat-item {
    background: rgba(0, 0, 0, 0.02);
  }

  .stat-item::after {
    display: none !important;
  }

  .stat-value {
    font-size: 1.65rem;
  }

  .stat-unit {
    font-size: 0.75rem;
  }

  .stat-label {
    font-size: 0.72rem;
    line-height: 1.3;
    max-width: 100%;
  }
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}
</style>
