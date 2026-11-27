<template>
  <header class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="container navbar-inner">
      <!-- Brand Logo -->
      <a href="#hero" class="brand-logo" @click="closeMobileMenu">
        <span class="logo-box">PK</span>
        <div class="brand-text">
          <span class="brand-name">Prasanna Kumar</span>
          <span class="brand-role">Software Developer</span>
        </div>
      </a>

      <!-- Desktop Navigation Links -->
      <nav class="nav-links desktop-nav">
        <a 
          v-for="link in navLinks" 
          :key="link.id" 
          :href="link.href"
          class="nav-link"
          :class="{ 'active': activeSection === link.id }"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Action Buttons -->
      <div class="nav-actions">
        <!-- Theme Toggle -->
        <button 
          class="icon-btn theme-toggle" 
          @click="$emit('toggle-theme')" 
          :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          aria-label="Toggle theme"
        >
          <BaseIcon :name="isDark ? 'sun' : 'moon'" :size="19" />
        </button>

        <!-- Mobile Simulator Trigger -->
        <button 
          class="btn btn-outline btn-sm mobile-sim-btn" 
          @click="$emit('open-mobile-sim')"
          title="Experience Mobile App Simulator"
        >
          <BaseIcon name="smartphone" :size="16" />
          <span>Mobile App</span>
        </button>

        <!-- Resume Modal Trigger -->
        <button 
          class="btn btn-primary btn-sm resume-btn" 
          @click="$emit('open-resume')"
        >
          <BaseIcon name="file-text" :size="16" />
          <span>Resume CV</span>
        </button>

        <!-- Mobile Menu Toggle -->
        <button 
          class="icon-btn mobile-toggle" 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          aria-label="Toggle Navigation Menu"
        >
          <BaseIcon :name="isMobileMenuOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <!-- Mobile Drawer -->
    <transition name="drawer-fade">
      <div v-if="isMobileMenuOpen" class="mobile-drawer">
        <nav class="mobile-nav-links">
          <a 
            v-for="link in navLinks" 
            :key="link.id" 
            :href="link.href"
            class="mobile-nav-link"
            :class="{ 'active': activeSection === link.id }"
            @click="closeMobileMenu"
          >
            {{ link.label }}
          </a>
          <button 
            class="btn btn-outline btn-sm mobile-resume-btn" 
            @click="handleMobileSim"
          >
            <BaseIcon name="smartphone" :size="16" />
            <span>Open Mobile App View</span>
          </button>
          <button 
            class="btn btn-primary btn-sm mobile-resume-btn" 
            @click="handleMobileResume"
          >
            <BaseIcon name="file-text" :size="16" />
            <span>View Full Resume</span>
          </button>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BaseIcon from './BaseIcon.vue'

defineProps({
  isDark: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['toggle-theme', 'open-resume', 'open-mobile-sim'])

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('hero')

const navLinks = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education & Certs', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' }
]

function handleScroll() {
  isScrolled.value = window.scrollY > 30

  // Track active section
  const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean)
  const scrollPosition = window.scrollY + 140

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i]
    if (section.offsetTop <= scrollPosition) {
      activeSection.value = section.id
      break
    }
  }
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

function handleMobileSim() {
  closeMobileMenu()
  emit('open-mobile-sim')
}

function handleMobileResume() {
  closeMobileMenu()
  emit('open-resume')
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.1rem 0;
  background: transparent;
  transition: all var(--transition-normal);
}

.navbar.scrolled {
  background: var(--navbar-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-color);
  padding: 0.8rem 0;
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

/* Brand Logo */
.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.logo-box {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  font-weight: 800;
  font-size: 1.1rem;
  border-radius: var(--radius-sm);
  box-shadow: 0 4px 12px var(--accent-primary-glow);
  letter-spacing: -0.05em;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-weight: 700;
  font-size: 1.05rem;
  line-height: 1.2;
  color: var(--text-primary);
}

.brand-role {
  font-size: 0.75rem;
  color: var(--accent-primary);
  font-weight: 600;
  letter-spacing: 0.04em;
}

/* Desktop Nav Links */
.desktop-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  padding: 0.45rem 0.85rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.nav-link:hover {
  color: var(--accent-primary);
  background: rgba(16, 185, 129, 0.08);
}

.nav-link.active {
  color: var(--accent-primary);
  font-weight: 600;
  background: rgba(16, 185, 129, 0.12);
}

/* Action Buttons */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.icon-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  transform: translateY(-1px);
}

.mobile-toggle {
  display: none;
}

/* Mobile Drawer */
.mobile-drawer {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-color);
  padding: 1.5rem;
  box-shadow: var(--shadow-lg);
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.mobile-nav-link {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.mobile-nav-link:hover,
.mobile-nav-link.active {
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-primary);
}

.mobile-resume-btn {
  margin-top: 0.5rem;
  width: 100%;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 900px) {
  .desktop-nav,
  .resume-btn {
    display: none;
  }
  .mobile-toggle {
    display: flex;
  }
}
<<<<<<< HEAD
=======

@media (max-width: 600px) {
  .mobile-sim-btn {
    display: none;
  }
  .navbar-inner {
    gap: 0.5rem;
  }
  .brand-logo {
    gap: 0.5rem;
  }
  .logo-box {
    width: 34px;
    height: 34px;
    font-size: 0.95rem;
  }
  .brand-name {
    font-size: 0.95rem;
  }
  .brand-role {
    font-size: 0.7rem;
  }
  .icon-btn {
    width: 34px;
    height: 34px;
  }
}

@media (max-width: 380px) {
  .brand-role {
    display: none;
  }
}
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
</style>
