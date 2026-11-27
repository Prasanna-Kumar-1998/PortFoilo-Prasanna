<template>
  <div v-if="isOpen" class="simulator-backdrop" @click.self="$emit('close')">
    <div class="simulator-wrapper">
      <!-- Top Action Bar -->
      <div class="simulator-top-bar glass-card">
        <div class="title-with-pill">
          <span class="badge-pill badge-green">Flutter & Mobile Experience</span>
          <span class="simulator-title">Prasanna's Mobile App Simulator</span>
        </div>

        <div class="simulator-actions">
          <button class="btn btn-primary btn-sm" @click="$emit('open-resume')">
            <BaseIcon name="file-text" :size="15" />
            <span>Open ATS Resume</span>
          </button>
          <button class="icon-close-btn" @click="$emit('close')" aria-label="Close Mobile Simulator">
            <BaseIcon name="close" :size="18" />
          </button>
        </div>
      </div>

      <!-- Smartphone Hardware Frame -->
      <div class="phone-frame">
        <div class="phone-speaker"></div>
        <div class="phone-camera"></div>

        <div class="phone-screen">
          <!-- Status Bar -->
          <div class="phone-status-bar">
            <span class="status-time">{{ currentTime }}</span>
            <div class="status-notch">
              <span class="notch-sensor"></span>
            </div>
            <div class="status-icons">
              <span class="status-signal">●●●</span>
              <span class="status-wifi">WiFi</span>
              <span class="status-battery">100%</span>
            </div>
          </div>

          <!-- App Top Bar -->
          <div class="app-header">
            <div class="app-brand">
<<<<<<< HEAD
              <div class="brand-avatar">PK</div>
=======
              <div class="brand-avatar">
                <img :src="profileImg" alt="Prasanna" class="brand-avatar-img" />
              </div>
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
              <div class="app-header-text">
                <span class="app-header-title">{{ tabTitles[activeTab] }}</span>
                <span class="app-header-sub">Prasanna Kumar J S</span>
              </div>
            </div>
            <button class="app-contact-icon" @click="activeTab = 'contact'">
              <BaseIcon name="mail" :size="16" />
            </button>
          </div>

          <!-- Scrollable Screen Content Area -->
          <div class="app-body">
            <!-- TAB: HOME -->
            <div v-if="activeTab === 'home'" class="tab-pane">
              <div class="app-hero-card">
<<<<<<< HEAD
=======
                <div class="app-avatar-center">
                  <img :src="profileImg" alt="Prasanna Kumar" class="app-avatar-img-hero" />
                </div>
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
                <div class="app-status-badge">
                  <span class="app-pulse-dot"></span>
                  <span>Notice Period • Available to Join</span>
                </div>
                <h3 class="app-hero-name">{{ personalInfo.name }}</h3>
                <p class="app-hero-role">{{ personalInfo.role }}</p>
                <p class="app-hero-summary">{{ personalInfo.summary }}</p>

                <!-- Quick Action Chips -->
                <div class="app-quick-contacts">
                  <a :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" class="app-chip">
                    <BaseIcon name="phone" :size="13" />
                    <span>{{ personalInfo.phone }}</span>
                  </a>
                  <a :href="`mailto:${personalInfo.email}`" class="app-chip">
                    <BaseIcon name="mail" :size="13" />
                    <span>{{ personalInfo.email }}</span>
                  </a>
                </div>
              </div>

              <!-- Stats Carousel Grid -->
              <div class="app-stats-grid">
                <div v-for="(st, sIdx) in stats" :key="sIdx" class="app-stat-tile">
                  <span class="app-stat-val">{{ st.value }}</span>
                  <span class="app-stat-lbl">{{ st.label }}</span>
                </div>
              </div>

              <!-- FinTech Stack Card -->
              <div class="app-terminal-tile">
                <span class="terminal-tag">FinTech Production Stack</span>
                <div class="terminal-chips">
                  <span class="chip-flutter">Flutter</span>
                  <span class="chip-vue">Vue.js</span>
                  <span class="chip-go">Golang</span>
                  <span class="chip-db">MariaDB</span>
                </div>
              </div>
            </div>

            <!-- TAB: EXPERIENCE -->
            <div v-else-if="activeTab === 'experience'" class="tab-pane">
              <div 
                v-for="job in experienceData" 
                :key="job.id" 
                class="app-card"
              >
                <div class="app-card-header">
                  <div class="app-card-titles">
                    <h4 class="app-job-role">{{ job.role }}</h4>
                    <span class="app-job-company">{{ job.company }}</span>
                  </div>
                  <span class="badge-pill badge-green">{{ job.isCurrent ? 'Current' : 'Past' }}</span>
                </div>
                <div class="app-job-dates">{{ job.period }} • {{ job.location }}</div>
                <p class="app-job-desc">{{ job.description }}</p>
                
                <ul class="app-job-bullets">
                  <li v-for="(h, hIdx) in job.highlights" :key="hIdx">
                    <BaseIcon name="check" :size="12" />
                    <span>{{ h }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- TAB: SKILLS -->
            <div v-else-if="activeTab === 'skills'" class="tab-pane">
              <div 
                v-for="cat in skillsCategories" 
                :key="cat.category" 
                class="app-card"
              >
                <h4 class="app-category-heading">{{ cat.category }}</h4>
                <div class="app-skills-list">
                  <div 
                    v-for="skill in cat.skills" 
                    :key="skill.name" 
                    class="app-skill-row"
                  >
                    <div class="app-skill-name-row">
                      <span>{{ skill.name }}</span>
                      <span class="app-skill-pct">{{ skill.level }}%</span>
                    </div>
                    <div class="app-bar-bg">
                      <div class="app-bar-fill" :style="{ width: `${skill.level}%` }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- TAB: PROJECTS -->
            <div v-else-if="activeTab === 'projects'" class="tab-pane">
              <div 
                v-for="proj in projectsData" 
                :key="proj.id" 
                class="app-card"
              >
                <div class="app-card-header">
                  <h4 class="app-job-role">{{ proj.title }}</h4>
                  <span class="badge-pill badge-green">{{ proj.badge }}</span>
                </div>
                <span class="app-project-sub">{{ proj.subtitle }}</span>
                <p class="app-job-desc">{{ proj.summary }}</p>

                <div class="app-tech-tags">
                  <span v-for="t in proj.technologies" :key="t" class="tech-tag">
                    {{ t }}
                  </span>
                </div>
              </div>
            </div>

            <!-- TAB: RESUME -->
            <div v-else-if="activeTab === 'resume'" class="tab-pane">
              <div class="app-card resume-mobile-card">
                <div class="resume-sheet-header">
                  <h4>{{ personalInfo.name }}</h4>
                  <p class="role-red">{{ personalInfo.role }}</p>
                  <p class="contact-mini">{{ personalInfo.location }} • {{ personalInfo.phone }}</p>
                </div>

                <div class="resume-sheet-section">
                  <h5 class="sheet-title">Experience Summary</h5>
                  <p class="sheet-text">• 1.5+ years trading application development in Flutter, Vue.js, Golang, MariaDB, GORM, and KYC systems.</p>
                  <p class="sheet-text">• 4+ years 10 months operations leadership background.</p>
                </div>

                <div class="resume-sheet-section">
                  <h5 class="sheet-title">Core Qualifications</h5>
                  <p class="sheet-text"><strong>Front-End:</strong> Vue.js, HTML, CSS, JavaScript, TypeScript</p>
                  <p class="sheet-text"><strong>Mobile:</strong> Flutter</p>
                  <p class="sheet-text"><strong>Programming:</strong> Golang, Java, Python, Dart</p>
                  <p class="sheet-text"><strong>Database:</strong> MariaDB, SQL, Oracle, GORM</p>
                </div>

                <div class="resume-sheet-section">
                  <h5 class="sheet-title">Education</h5>
                  <p class="sheet-text"><strong>B.E. Computer Science:</strong> 7.25 CGPA (Mepco Schlenk Engineering College)</p>
                  <p class="sheet-text"><strong>Diploma in Polymer Tech:</strong> 86% (Tamilnadu Polytechnic College)</p>
                </div>

                <button class="btn btn-primary btn-sm full-width mt-2" @click="$emit('open-resume')">
                  <BaseIcon name="printer" :size="14" />
                  <span>Open Full Printable Resume</span>
                </button>
              </div>
            </div>

            <!-- TAB: CONTACT -->
            <div v-else-if="activeTab === 'contact'" class="tab-pane">
              <div class="app-card">
                <h4 class="app-category-heading">Connect With Prasanna</h4>
                <div class="contact-list">
                  <a :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" class="contact-entry">
                    <BaseIcon name="phone" :size="16" />
                    <span>{{ personalInfo.phone }}</span>
                  </a>
                  <a :href="`mailto:${personalInfo.email}`" class="contact-entry">
                    <BaseIcon name="mail" :size="16" />
                    <span>{{ personalInfo.email }}</span>
                  </a>
                  <a :href="`https://${personalInfo.linkedin}`" target="_blank" class="contact-entry">
                    <BaseIcon name="linkedin" :size="16" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom App Navigation Tabs -->
          <div class="phone-bottom-bar">
            <button 
              class="bar-tab" 
              :class="{ 'active': activeTab === 'home' }"
              @click="activeTab = 'home'"
            >
              <BaseIcon name="smartphone" :size="18" />
              <span>Home</span>
            </button>

            <button 
              class="bar-tab" 
              :class="{ 'active': activeTab === 'experience' }"
              @click="activeTab = 'experience'"
            >
              <BaseIcon name="briefcase" :size="18" />
              <span>Exp</span>
            </button>

            <button 
              class="bar-tab" 
              :class="{ 'active': activeTab === 'skills' }"
              @click="activeTab = 'skills'"
            >
              <BaseIcon name="cpu" :size="18" />
              <span>Skills</span>
            </button>

            <button 
              class="bar-tab" 
              :class="{ 'active': activeTab === 'projects' }"
              @click="activeTab = 'projects'"
            >
              <BaseIcon name="layout" :size="18" />
              <span>Projects</span>
            </button>

            <button 
              class="bar-tab" 
              :class="{ 'active': activeTab === 'resume' }"
              @click="activeTab = 'resume'"
            >
              <BaseIcon name="file-text" :size="18" />
              <span>CV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { personalInfo, stats, experienceData, skillsCategories, projectsData } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'
<<<<<<< HEAD
=======
import profileImg from '../assets/profile.jpg'
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close', 'open-resume'])

const activeTab = ref('home')
const currentTime = '09:41'

const tabTitles = {
  home: 'Prasanna Kumar',
  experience: 'Work Experience',
  skills: 'Technical Skills',
  projects: 'Featured Projects',
  resume: 'Curriculum Vitae',
  contact: 'Contact & Hire'
}
</script>

<style scoped>
.simulator-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--modal-overlay);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  z-index: 2500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;
}

.simulator-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  max-width: 480px;
  width: 100%;
}

.simulator-top-bar {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-md);
}

.title-with-pill {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.simulator-title {
  font-size: 0.95rem;
  font-weight: 700;
}

.simulator-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.icon-close-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Smartphone Hardware Frame */
.phone-frame {
  width: 360px;
  height: 680px;
  background: #11141d;
  border-radius: 46px;
  border: 4px solid #2d3748;
  box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 0 2px #4a5568;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.phone-screen {
  flex-grow: 1;
  background: var(--bg-primary);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

/* Status Bar */
.phone-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 1.25rem 0.2rem 1.25rem;
  font-size: 0.75rem;
  color: var(--text-secondary);
  background: var(--bg-primary);
}

.status-notch {
  width: 90px;
  height: 18px;
  background: #000000;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.notch-sensor {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1a202c;
}

.status-icons {
  display: flex;
  gap: 6px;
  font-size: 0.65rem;
}

/* App Header */
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-card);
}

.app-brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.brand-avatar {
  width: 32px;
  height: 32px;
<<<<<<< HEAD
  border-radius: 8px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.85rem;
=======
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 15%;
}

.app-avatar-center {
  display: flex;
  justify-content: center;
  margin-bottom: 0.65rem;
}

.app-avatar-img-hero {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 15%;
  border: 2px solid var(--accent-primary);
  box-shadow: 0 4px 14px var(--accent-primary-glow);
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.app-header-text {
  display: flex;
  flex-direction: column;
}

.app-header-title {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.1;
}

.app-header-sub {
  font-size: 0.7rem;
  color: var(--accent-primary);
  font-weight: 600;
}

.app-contact-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* App Body Scrollable */
.app-body {
  flex-grow: 1;
  overflow-y: auto;
  padding: 1rem;
}

.tab-pane {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Hero Card */
.app-hero-card {
  padding: 1.25rem;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
}

.app-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.7rem;
  color: var(--accent-primary);
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  background: rgba(16, 185, 129, 0.1);
  margin-bottom: 0.6rem;
}

.app-pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-primary);
}

.app-hero-name {
  font-size: 1.25rem;
  font-weight: 800;
  margin-bottom: 0.2rem;
}

.app-hero-role {
  font-size: 0.8rem;
  color: var(--accent-primary);
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.app-hero-summary {
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--text-secondary);
  margin-bottom: 0.85rem;
}

.app-quick-contacts {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.app-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  color: var(--text-primary);
}

.app-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.app-stat-tile {
  padding: 0.75rem;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  text-align: center;
}

.app-stat-val {
  display: block;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--accent-primary);
}

.app-stat-lbl {
  font-size: 0.68rem;
  color: var(--text-muted);
}

.app-terminal-tile {
  padding: 0.85rem;
  background: #111827;
  border-radius: 10px;
  border: 1px solid var(--border-color);
}

.terminal-tag {
  font-size: 0.7rem;
  color: var(--text-muted);
  display: block;
  margin-bottom: 0.5rem;
}

.terminal-chips {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.terminal-chips span {
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.08);
  font-weight: 600;
}

.chip-flutter { color: #60a5fa; }
.chip-vue { color: #34d399; }
.chip-go { color: #38bdf8; }
.chip-db { color: #fbbf24; }

/* Cards */
.app-card {
  padding: 1rem;
  background: var(--bg-card);
  border-radius: 12px;
  border: 1px solid var(--border-color);
}

.app-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.4rem;
}

.app-job-role {
  font-size: 0.95rem;
  font-weight: 700;
}

.app-job-company {
  font-size: 0.8rem;
  color: var(--accent-primary);
  font-weight: 600;
  display: block;
}

.app-job-dates {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-bottom: 0.6rem;
}

.app-job-desc {
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.app-job-bullets {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.app-job-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  font-size: 0.74rem;
  color: var(--text-secondary);
}

.app-category-heading {
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.app-skills-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.app-skill-name-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.2rem;
}

.app-skill-pct {
  color: var(--accent-primary);
  font-family: var(--font-mono);
}

.app-bar-bg {
  height: 5px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
  overflow: hidden;
}

.app-bar-fill {
  height: 100%;
  background: var(--accent-primary);
}

.app-project-sub {
  font-size: 0.75rem;
  color: var(--accent-secondary);
  margin-bottom: 0.5rem;
  display: block;
}

.app-tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.5rem;
}

/* Resume Mini Sheet */
.resume-sheet-header {
  text-align: center;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 0.5rem;
  margin-bottom: 0.75rem;
}

.role-red {
  color: #ef4444;
  font-weight: bold;
  font-size: 0.8rem;
}

.contact-mini {
  font-size: 0.68rem;
  color: var(--text-muted);
}

.resume-sheet-section {
  margin-bottom: 0.75rem;
}

.sheet-title {
  font-size: 0.78rem;
  font-weight: bold;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.2rem 0.4rem;
  margin-bottom: 0.3rem;
}

.sheet-text {
  font-size: 0.72rem;
  line-height: 1.35;
  color: var(--text-secondary);
  margin-bottom: 0.25rem;
}

.mt-2 {
  margin-top: 0.5rem;
}

.full-width {
  width: 100%;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.contact-entry {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--text-primary);
}

/* Phone Bottom Nav Bar */
.phone-bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 56px;
  background: var(--bg-card);
  border-top: 1px solid var(--border-color);
  padding: 0 0.5rem;
}

.bar-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 0.65rem;
  cursor: pointer;
  flex: 1;
}

.bar-tab.active {
  color: var(--accent-primary);
  font-weight: 700;
}
</style>
