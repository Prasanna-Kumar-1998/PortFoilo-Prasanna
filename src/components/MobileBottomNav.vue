<template>
  <nav class="mobile-bottom-nav">
    <a 
      v-for="item in navItems" 
      :key="item.id"
      :href="item.href"
      class="nav-tab"
      :class="{ 'active': activeSection === item.id }"
      @click="handleTabClick(item)"
    >
      <div class="icon-wrap">
        <BaseIcon :name="item.icon" :size="20" />
      </div>
      <span class="tab-label">{{ item.label }}</span>
    </a>
  </nav>
</template>

<script setup>
import BaseIcon from './BaseIcon.vue'

defineProps({
  activeSection: {
    type: String,
    default: 'hero'
  }
})

const emit = defineEmits(['open-resume'])

const navItems = [
<<<<<<< HEAD
  { id: 'hero', label: 'Home', icon: 'smartphone', href: '#hero' },
=======
  { id: 'hero', label: 'Home', icon: 'home', href: '#hero' },
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  { id: 'experience', label: 'Experience', icon: 'briefcase', href: '#experience' },
  { id: 'skills', label: 'Skills', icon: 'cpu', href: '#skills' },
  { id: 'projects', label: 'Projects', icon: 'layout', href: '#projects' },
  { id: 'resume', label: 'Resume', icon: 'file-text', href: '#', isModal: true },
  { id: 'contact', label: 'Contact', icon: 'mail', href: '#contact' }
]

function handleTabClick(item) {
  if (item.isModal) {
    emit('open-resume')
  }
}
</script>

<style scoped>
.mobile-bottom-nav {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: var(--bg-card);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-top: 1px solid var(--border-color);
  z-index: 999;
  justify-content: space-around;
  align-items: center;
  padding: 0 0.5rem;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.25);
}

.nav-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--text-muted);
  font-size: 0.7rem;
  font-weight: 500;
  padding: 0.3rem 0.5rem;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  text-decoration: none;
  flex: 1;
}

.nav-tab:hover,
.nav-tab.active {
  color: var(--accent-primary);
}

.nav-tab.active .icon-wrap {
  transform: translateY(-2px);
}

.tab-label {
  font-size: 0.68rem;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .mobile-bottom-nav {
    display: flex;
  }
}
</style>
