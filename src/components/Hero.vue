<template>
  <section id="hero" class="hero-section">
    <!-- Ambient Glow Orbs -->
    <div class="bg-glow-orb bg-glow-emerald glow-hero-1"></div>
    <div class="bg-glow-orb bg-glow-blue glow-hero-2"></div>

    <div class="container hero-container">
      <div class="hero-content">
        <!-- Status Pill -->
        <div class="status-pill">
          <span class="status-dot"></span>
          <span class="status-text">{{ personalInfo.status }}</span>
        </div>

        <!-- Main Heading -->
        <h1 class="hero-title">
          Hi, I'm <span class="gradient-accent">{{ personalInfo.name }}</span>
        </h1>

        <!-- Subtitle & Role Tag -->
        <div class="hero-role-wrapper">
          <span class="role-static">Software Developer Executive</span>
          <span class="role-divider">•</span>
          <span class="role-highlight">FinTech & Trading Apps</span>
        </div>

        <!-- Concise Bio -->
        <p class="hero-bio">
          Around <strong>1.5 years of software engineering experience</strong> developing mission-critical trading platforms and KYC digital onboarding pipelines using <strong>Vue.js, Flutter, Golang, MariaDB, and GORM</strong>. Combined with 4+ years of industrial operations leadership and a B.E. in Computer Science.
        </p>

        <!-- CTA Action Buttons -->
        <div class="hero-ctas">
          <a href="#projects" class="btn btn-primary">
            <span>Explore Projects</span>
            <BaseIcon name="chevron-right" :size="18" />
          </a>
          <button class="btn btn-secondary" @click="$emit('open-resume')">
            <BaseIcon name="file-text" :size="18" />
            <span>View Resume</span>
          </button>
          <a href="#contact" class="btn btn-outline">
            <BaseIcon name="mail" :size="18" />
            <span>Get in Touch</span>
          </a>
        </div>

        <!-- Quick Contact Info Pills -->
        <div class="contact-chips">
          <div class="chip" title="Location">
            <BaseIcon name="map-pin" :size="16" />
            <span>{{ personalInfo.location }}</span>
          </div>

          <a :href="`mailto:${personalInfo.email}`" class="chip chip-interactive" title="Send Email">
            <BaseIcon name="mail" :size="16" />
            <span>{{ personalInfo.email }}</span>
          </a>

          <a :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" class="chip chip-interactive" title="Call">
            <BaseIcon name="phone" :size="16" />
            <span>{{ personalInfo.phone }}</span>
          </a>

          <a 
            :href="`https://${personalInfo.linkedin}`" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="chip chip-interactive"
            title="LinkedIn Profile"
          >
            <BaseIcon name="linkedin" :size="16" />
            <span>LinkedIn</span>
            <BaseIcon name="external-link" :size="12" />
          </a>
        </div>
      </div>

      <!-- Right Interactive Terminal / Profile Card -->
      <div class="hero-visual">
        <div class="terminal-card glass-card">
          <div class="terminal-header">
            <div class="terminal-dots">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
            </div>
            <div class="terminal-title">prasanna@developer-terminal:~</div>
            <div class="terminal-lang">Vue 3 • Go</div>
          </div>

          <div class="terminal-body">
            <div class="code-line">
              <span class="code-comment">// Developer Profile Summary</span>
            </div>
            <div class="code-line">
              <span class="code-keyword">const</span> <span class="code-var">developer</span> = {
            </div>
            <div class="code-line indent">
              <span class="code-prop">name:</span> <span class="code-string">"Prasanna Kumar J S"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">role:</span> <span class="code-string">"Software Developer Executive"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">company:</span> <span class="code-string">"Flattrade Broking Pvt Ltd"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">domain:</span> <span class="code-string">"FinTech / Trading Applications"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">frontend:</span> [<span class="code-string">"Vue.js"</span>, <span class="code-string">"TypeScript"</span>, <span class="code-string">"HTML5/CSS3"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">mobile:</span> [<span class="code-string">"Flutter"</span>, <span class="code-string">"Dart"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">backend:</span> [<span class="code-string">"Golang"</span>, <span class="code-string">"GORM"</span>, <span class="code-string">"REST APIs"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">database:</span> [<span class="code-string">"MariaDB"</span>, <span class="code-string">"SQL"</span>, <span class="code-string">"Oracle"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">specialization:</span> <span class="code-string">"KYC Onboarding & KRA Integrations"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">status:</span> <span class="code-highlight-text">"Notice Period • Ready to Join"</span>
            </div>
            <div class="code-line">
              };
            </div>
            <div class="code-line terminal-cursor-line">
              <span class="code-prompt">&gt;</span> <span class="code-cmd">developer.buildScalableApps()</span>
              <span class="terminal-cursor"></span>
            </div>
          </div>

          <!-- Bottom Floating Stack Badges -->
          <div class="terminal-footer">
            <span class="tech-tag tech-tag-primary">
              <BaseIcon name="vue" :size="14" />
              Vue.js
            </span>
            <span class="tech-tag tech-tag-primary">
              <BaseIcon name="flutter" :size="14" />
              Flutter
            </span>
            <span class="tech-tag tech-tag-primary">
              <BaseIcon name="golang" :size="14" />
              Golang
            </span>
            <span class="tech-tag">
              <BaseIcon name="database" :size="14" />
              MariaDB
            </span>
            <span class="tech-tag">
              <BaseIcon name="cloud" :size="14" />
              AWS
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { personalInfo } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

defineEmits(['open-resume'])
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 94vh;
  display: flex;
  align-items: center;
  padding: 8rem 0 4rem 0;
  overflow: hidden;
}

.glow-hero-1 {
  top: 10%;
  left: -150px;
}

.glow-hero-2 {
  bottom: 5%;
  right: -150px;
}

.hero-container {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  align-items: center;
  gap: 3.5rem;
  position: relative;
  z-index: 2;
}

/* Status Pill */
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.45rem 1rem;
  border-radius: var(--radius-full);
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  margin-bottom: 1.5rem;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { transform: scale(1.1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.status-text {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-primary);
  letter-spacing: 0.02em;
}

/* Title & Bio */
.hero-title {
  font-size: clamp(2.4rem, 4.5vw, 3.8rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1rem;
  letter-spacing: -0.03em;
}

.hero-role-wrapper {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.role-highlight {
  color: var(--accent-primary);
}

.hero-bio {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--text-secondary);
  margin-bottom: 2.25rem;
  max-width: 600px;
}

.hero-bio strong {
  color: var(--text-primary);
  font-weight: 600;
}

/* CTAs */
.hero-ctas {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
}

/* Contact Chips */
.contact-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.8rem;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: 0.825rem;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}

.chip-interactive:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  transform: translateY(-2px);
  background: rgba(16, 185, 129, 0.08);
}

/* Terminal Card */
.terminal-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  background: rgba(13, 17, 26, 0.85);
  font-family: var(--font-mono);
}

[data-theme='light'] .terminal-card {
  background: rgba(255, 255, 255, 0.95);
}

.terminal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.2rem;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid var(--border-color);
}

.terminal-dots {
  display: flex;
  gap: 6px;
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}
.dot-red { background: #ef4444; }
.dot-yellow { background: #f59e0b; }
.dot-green { background: #10b981; }

.terminal-title {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.terminal-lang {
  font-size: 0.75rem;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent-primary);
  font-weight: 600;
}

.terminal-body {
  padding: 1.25rem 1.4rem;
  font-size: 0.825rem;
  line-height: 1.65;
  overflow-x: auto;
}

.code-line {
  white-space: pre;
}

.indent {
  padding-left: 1.25rem;
}

.code-comment { color: #64748b; font-style: italic; }
.code-keyword { color: #f43f5e; font-weight: 600; }
.code-var { color: #38bdf8; }
.code-prop { color: #94a3b8; }
.code-string { color: #34d399; }
.code-highlight-text { color: #fbbf24; font-weight: 600; }
.code-prompt { color: #10b981; font-weight: bold; margin-right: 0.35rem; }
.code-cmd { color: #60a5fa; }

.terminal-cursor-line {
  margin-top: 0.75rem;
  display: flex;
  align-items: center;
}

.terminal-cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: var(--accent-primary);
  margin-left: 4px;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.terminal-footer {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
  background: rgba(255, 255, 255, 0.02);
  border-top: 1px solid var(--border-color);
  flex-wrap: wrap;
}

@media (max-width: 992px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.5rem;
  }
  .hero-role-wrapper,
  .hero-ctas,
  .contact-chips {
    justify-content: center;
  }
  .hero-bio {
    margin-left: auto;
    margin-right: auto;
  }
}
</style>
