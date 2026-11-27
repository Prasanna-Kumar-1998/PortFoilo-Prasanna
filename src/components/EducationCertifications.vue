<template>
  <section id="education" class="section-wrapper">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="graduation-cap" :size="14" />
          <span>Qualifications & Credentials</span>
        </div>
        <h2 class="section-title">
          Education & <span class="gradient-accent">Certifications</span>
        </h2>
        <p class="section-subtitle">
          Rigorous academic foundation in Computer Science Engineering alongside specialized professional credentials.
        </p>

        <!-- Toggle Switch -->
        <div class="toggle-container">
          <button 
            class="toggle-btn" 
            :class="{ 'active': activeView === 'education' }"
            @click="activeView = 'education'"
          >
            <BaseIcon name="graduation-cap" :size="17" />
            <span>Academic Degrees (3)</span>
          </button>

          <button 
            class="toggle-btn" 
            :class="{ 'active': activeView === 'certifications' }"
            @click="activeView = 'certifications'"
          >
            <BaseIcon name="award" :size="17" />
            <span>Certifications & Badges ({{ certificationsData.length }})</span>
          </button>
        </div>
      </div>

      <!-- Education Cards View -->
      <div v-if="activeView === 'education'" class="education-timeline">
        <div 
          v-for="(edu, idx) in educationData" 
          :key="idx" 
          class="edu-card glass-card"
        >
          <div class="edu-icon-wrap">
            <BaseIcon name="graduation-cap" :size="24" />
          </div>

          <div class="edu-content">
            <div class="edu-header">
              <div class="edu-title-group">
                <h3 class="edu-degree">{{ edu.degree }}</h3>
                <span class="edu-institution">{{ edu.institution }}</span>
                <span class="edu-location">
                  <BaseIcon name="map-pin" :size="13" />
                  {{ edu.location }}
                </span>
              </div>

              <div class="edu-score-badge">
                <span class="score-label">Graduation Score</span>
                <span class="score-value">{{ edu.score }}</span>
                <span class="period-text">{{ edu.period }}</span>
              </div>
            </div>

            <p class="edu-details">{{ edu.details }}</p>
          </div>
        </div>
      </div>

      <!-- Certifications Cards View -->
      <div v-else class="certifications-grid">
        <div 
          v-for="(cert, cIdx) in certificationsData" 
          :key="cIdx" 
          class="cert-card glass-card"
        >
          <div class="cert-card-header">
            <div class="cert-badge-row">
              <span class="badge-pill badge-green">{{ cert.category }}</span>
              <span class="cert-issuer">{{ cert.issuer }}</span>
            </div>

            <div class="cert-icon-box">
              <BaseIcon :name="cert.icon" :size="18" />
            </div>
          </div>

          <h3 class="cert-title">{{ cert.title }}</h3>
          <span class="cert-highlight">{{ cert.highlight }}</span>
          <p class="cert-desc">{{ cert.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { educationData, certificationsData } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

const activeView = ref('education')
</script>

<style scoped>
.toggle-container {
  display: inline-flex;
  padding: 0.35rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  margin-top: 2rem;
  gap: 0.35rem;
}

.toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.4rem;
  border-radius: var(--radius-full);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.toggle-btn:hover {
  color: var(--text-primary);
}

.toggle-btn.active {
  background: var(--accent-primary);
  color: #ffffff;
  box-shadow: 0 4px 14px var(--accent-primary-glow);
}

/* Education Cards */
.education-timeline {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  max-width: 900px;
  margin: 0 auto;
}

.edu-card {
  display: flex;
  gap: 1.75rem;
  padding: 2.25rem;
  position: relative;
  align-items: flex-start;
  transition: all var(--transition-normal);
}

.edu-card:hover {
  transform: translateY(-2px);
  border-color: var(--border-hover);
}

.edu-icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.edu-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.edu-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
<<<<<<< HEAD
  gap: 1.5rem;
  flex-wrap: wrap;
=======
  gap: 1.25rem;
  width: 100%;
  flex-wrap: nowrap;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.edu-title-group {
  display: flex;
  flex-direction: column;
<<<<<<< HEAD
  gap: 0.25rem;
}

.edu-degree {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
=======
  gap: 0.35rem;
  flex: 1;
  min-width: 0;
}

.edu-degree {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.35;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.edu-institution {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent-primary);
}

.edu-location {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.edu-score-badge {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 0.6rem 1rem;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: var(--radius-sm);
  text-align: right;
<<<<<<< HEAD
=======
  flex-shrink: 0;
  min-width: 130px;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.score-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.score-value {
  font-size: 1.15rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--accent-primary);
}

.period-text {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.edu-details {
  font-size: 0.925rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

/* Certifications Grid */
.certifications-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.75rem;
}

.cert-card {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  transition: all var(--transition-normal);
}

.cert-card:hover {
  transform: translateY(-3px);
  border-color: var(--border-hover);
  box-shadow: var(--shadow-md);
}

.cert-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.cert-badge-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.cert-issuer {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
}

.cert-icon-box {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cert-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.35rem;
  line-height: 1.35;
}

.cert-highlight {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 0.75rem;
  display: block;
}

.cert-desc {
  font-size: 0.85rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .edu-card {
    flex-direction: column;
<<<<<<< HEAD
    padding: 1.5rem;
  }
  .edu-score-badge {
    align-items: flex-start;
    text-align: left;
    width: 100%;
=======
    padding: 1.35rem 1.15rem;
    gap: 1rem;
  }
  .edu-header {
    flex-direction: column;
    align-items: stretch;
    gap: 0.85rem;
  }
  .edu-score-badge {
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
    width: 100%;
    padding: 0.55rem 0.85rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  }
}
</style>
