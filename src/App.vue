<template>
  <div class="app-root">
    <!-- Navbar -->
    <Navbar 
      :is-dark="isDark" 
      @toggle-theme="toggleTheme" 
      @open-resume="isResumeOpen = true" 
      @open-mobile-sim="isMobileSimOpen = true"
    />

    <!-- Main Content -->
    <main>
      <Hero 
        @open-resume="isResumeOpen = true" 
      />

      <StatsBar />

      <AboutSection />

      <ExperienceTimeline />

      <SkillsSection />

      <ProjectsSection 
        @select-project="openProjectDetails" 
      />

      <EducationCertifications />

      <ContactSection 
        @show-toast="addToast" 
      />
    </main>

    <!-- Footer -->
    <Footer />

    <!-- Project Details Deep-Dive Modal -->
    <ProjectModal 
      :project="selectedProject" 
      @close="selectedProject = null" 
    />

    <!-- Interactive Printable Resume Modal -->
    <ResumeModal 
      :is-open="isResumeOpen" 
      @close="isResumeOpen = false" 
    />

    <!-- Interactive Mobile App Simulator Modal -->
    <MobileSimulatorModal 
      :is-open="isMobileSimOpen" 
      @close="isMobileSimOpen = false" 
      @open-resume="handleOpenResumeFromSim"
    />

    <!-- Mobile Native Bottom Navigation (Visible on phones) -->
    <MobileBottomNav 
      :active-section="activeSection"
      @open-resume="isResumeOpen = true"
    />

    <!-- Toast Notification Container -->
    <div class="toast-container" aria-live="polite">
      <transition-group name="toast-slide">
        <div 
          v-for="toast in toasts" 
          :key="toast.id" 
          class="toast"
        >
          <BaseIcon name="check" :size="16" />
          <span>{{ toast.message }}</span>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BaseIcon from './components/BaseIcon.vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import StatsBar from './components/StatsBar.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import EducationCertifications from './components/EducationCertifications.vue'
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'
import ProjectModal from './components/ProjectModal.vue'
import ResumeModal from './components/ResumeModal.vue'
import MobileSimulatorModal from './components/MobileSimulatorModal.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'

// Dark / Light Theme
const isDark = ref(true)

function applyTheme(dark) {
  isDark.value = dark
  if (dark) {
    document.documentElement.removeAttribute('data-theme')
    localStorage.setItem('pk_theme', 'dark')
  } else {
    document.documentElement.setAttribute('data-theme', 'light')
    localStorage.setItem('pk_theme', 'light')
  }
}

function toggleTheme() {
  applyTheme(!isDark.value)
}

// Modals State
const isResumeOpen = ref(false)
const isMobileSimOpen = ref(false)
const selectedProject = ref(null)
const activeSection = ref('hero')

function handleOpenResumeFromSim() {
  isMobileSimOpen.value = false
  isResumeOpen.value = true
}

function openProjectDetails(project) {
  selectedProject.value = project
}

// Toast Notifications
const toasts = ref([])

function addToast(message) {
  const id = Date.now() + Math.random()
  toasts.value.push({ id, message })
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }, 3500)
}

// Keyboard shortcuts (Escape closes modals)
function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (selectedProject.value) selectedProject.value = null
    if (isResumeOpen.value) isResumeOpen.value = false
    if (isMobileSimOpen.value) isMobileSimOpen.value = false
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('pk_theme')
  if (savedTheme) {
    applyTheme(savedTheme === 'dark')
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme(false)
  } else {
    applyTheme(true)
  }

  window.addEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex-grow: 1;
}

.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: all 0.3s ease;
}

.toast-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
