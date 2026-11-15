<template>
  <div v-if="project" class="modal-backdrop" @click.self="$emit('close')">
    <div class="modal-card glass-card">
      <!-- Modal Header -->
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="badge-pill badge-green">{{ project.badge }}</span>
          <h3 class="modal-title">{{ project.title }}</h3>
          <p class="modal-subtitle">{{ project.subtitle }}</p>
        </div>

        <button class="close-btn" @click="$emit('close')" aria-label="Close modal">
          <BaseIcon name="close" :size="20" />
        </button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body">
        <div class="meta-row">
          <div class="meta-item">
            <span class="meta-label">Timeline</span>
            <span class="meta-value">{{ project.timeline }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">Domain</span>
            <span class="meta-value text-capitalize">{{ project.category }}</span>
          </div>
        </div>

        <div class="modal-section">
          <h4 class="section-heading">Project Overview</h4>
          <p class="overview-text">{{ project.description }}</p>
        </div>

        <div class="modal-section">
          <h4 class="section-heading">Architectural & Technical Highlights</h4>
          <ul class="modal-features-list">
            <li v-for="(feat, idx) in project.features" :key="idx" class="feature-item">
              <span class="feature-check">
                <BaseIcon name="check" :size="14" />
              </span>
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>

        <div class="modal-section">
          <h4 class="section-heading">Impact & Outcomes</h4>
          <div class="impact-box">
            <BaseIcon name="sparkles" :size="18" />
            <p>{{ project.metrics }}</p>
          </div>
        </div>

        <div class="modal-section">
          <h4 class="section-heading">Technologies Utilized</h4>
          <div class="modal-tech-tags">
            <span v-for="t in project.technologies" :key="t" class="tech-tag tech-tag-primary">
              {{ t }}
            </span>
          </div>
        </div>
      </div>

      <!-- Modal Footer -->
      <div class="modal-footer">
        <button class="btn btn-secondary btn-sm" @click="$emit('close')">
          Close Preview
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseIcon from './BaseIcon.vue'

defineProps({
  project: {
    type: Object,
    default: null
  }
})

defineEmits(['close'])
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--modal-overlay);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;
}

.modal-card {
  width: 100%;
  max-width: 720px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: modalEnter 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalEnter {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.75rem 2rem 1.25rem 2rem;
  border-bottom: 1px solid var(--border-color);
}

.modal-title-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.modal-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
}

.modal-subtitle {
  font-size: 0.9rem;
  color: var(--accent-primary);
  font-weight: 500;
}

.close-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.modal-body {
  padding: 1.75rem 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.meta-row {
  display: flex;
  gap: 2rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-color);
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.meta-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.meta-value {
  font-size: 0.925rem;
  font-weight: 600;
  color: var(--text-primary);
}

.text-capitalize {
  text-transform: capitalize;
}

.modal-section {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.section-heading {
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--text-muted);
  letter-spacing: 0.06em;
  font-weight: 700;
}

.overview-text {
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text-secondary);
}

.modal-features-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.feature-check {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.impact-box {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: var(--accent-primary);
  font-size: 0.9rem;
  font-weight: 500;
}

.modal-tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.modal-footer {
  padding: 1rem 2rem;
  background: rgba(0, 0, 0, 0.1);
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
}
</style>
