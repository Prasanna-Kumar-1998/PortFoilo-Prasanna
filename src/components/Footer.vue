<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="brand-badge">
            <span class="logo-box">PK</span>
            <div class="brand-info">
              <span class="brand-name">{{ personalInfo.name }}</span>
              <span class="brand-role">{{ personalInfo.role }}</span>
            </div>
          </div>
          <p class="brand-tagline">
            Specialized in Vue.js, Flutter, Golang, and Scalable FinTech Solutions.
          </p>
        </div>

        <!-- Quick Links -->
        <div class="footer-links-group">
          <span class="footer-group-title">Navigation</span>
          <nav class="footer-nav">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education & Certs</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <!-- Direct Connect -->
        <div class="footer-links-group">
          <span class="footer-group-title">Connect</span>
          <div class="footer-socials">
            <a 
              :href="linkedinLink" 
              target="_blank" 
              rel="noopener noreferrer"
              class="social-link"
              title="LinkedIn"
            >
              <BaseIcon name="linkedin" :size="18" />
              <span>LinkedIn</span>
            </a>

            <a 
              :href="emailLink" 
              class="social-link"
              title="Email"
            >
              <BaseIcon name="mail" :size="18" />
              <span>Email</span>
            </a>

            <a 
              :href="phoneLink" 
              class="social-link"
              title="Phone"
            >
              <BaseIcon name="phone" :size="18" />
              <span>Call / WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright-text">
          &copy; {{ currentYear }} Prasanna Kumar J S. All rights reserved.
        </p>

        <div class="built-with">
          <span>Crafted with</span>
          <span class="tech-pill">
            <BaseIcon name="vue" :size="14" />
            Vue 3
          </span>
          <span>&</span>
          <span class="tech-pill">Vite</span>
        </div>
      </div>
    </div>

    <!-- Floating Back to Top Button -->
    <transition name="fade">
      <button 
        v-if="showBackToTop" 
        type="button"
        class="back-to-top" 
        @click="scrollToTop" 
        aria-label="Back to Top"
      >
        <BaseIcon name="arrow-up" :size="18" />
      </button>
    </transition>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { personalInfo } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

defineOptions({
  name: 'FooterSection'
})

const currentYear = new Date().getFullYear()
const showBackToTop = ref(false)

const emailLink = `mailto:${personalInfo.email}`
const phoneLink = `tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`
const linkedinLink = personalInfo.linkedin.startsWith('http')
  ? personalInfo.linkedin
  : `https://${personalInfo.linkedin}`

function checkScroll() {
  showBackToTop.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<style scoped>
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 4.5rem 0 2rem 0;
  position: relative;
}

.footer-top {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3.5rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.brand-badge {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-box {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  font-weight: 800;
  font-size: 1rem;
  border-radius: var(--radius-sm);
}

.brand-info {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
}

.brand-role {
  font-size: 0.75rem;
  color: var(--accent-primary);
  font-weight: 600;
}

.brand-tagline {
  font-size: 0.9rem;
  color: var(--text-muted);
  max-width: 360px;
  line-height: 1.6;
}

.footer-links-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-group-title {
  font-size: 0.825rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-primary);
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-nav a {
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: color var(--transition-fast);
}

.footer-nav a:hover {
  color: var(--accent-primary);
}

.footer-socials {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: all var(--transition-fast);
}

.social-link:hover {
  color: var(--accent-primary);
  transform: translateX(3px);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
  font-size: 0.85rem;
  color: var(--text-muted);
  flex-wrap: wrap;
  gap: 1rem;
}

.built-with {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.1);
  color: var(--accent-primary);
  font-weight: 600;
  font-size: 0.775rem;
}

.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  z-index: 999;
  transition: all var(--transition-fast);
}

.back-to-top:hover {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
  color: #ffffff;
  transform: translateY(-3px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (max-width: 768px) {
  .footer {
    padding: 3.5rem 0 2rem 0;
  }

  .footer-top {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 2.25rem;
  }

  .brand-tagline {
    max-width: 100%;
    font-size: 0.875rem;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.85rem;
    padding-top: 1.5rem;
  }

  .back-to-top {
    bottom: calc(75px + env(safe-area-inset-bottom, 0px));
    right: 1.25rem;
    width: 40px;
    height: 40px;
  }
}
</style>
