<template>
  <section id="hero" class="hero-section">
    <!-- Ambient Glow Orbs -->
    <div class="bg-glow-orb bg-glow-emerald glow-hero-1"></div>
    <div class="bg-glow-orb bg-glow-blue glow-hero-2"></div>

    <div class="container hero-container">
      <div class="hero-content">
<<<<<<< HEAD
=======
        <!-- Profile Image Avatar -->
        <div class="hero-avatar-wrapper">
          <div class="avatar-ring">
            <img 
              :src="profileImg" 
              alt="Prasanna Kumar J S" 
              class="hero-avatar-img"
            />
          </div>
          <div class="avatar-status-badge" title="Active & Ready to Join">
            <span class="status-online-dot"></span>
          </div>
        </div>

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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

<<<<<<< HEAD
        <!-- Concise Bio -->
=======
        <!-- Concise Bio (Centered with balanced padding) -->
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
        <p class="hero-bio">
          Around <strong>1.5 years of software engineering experience</strong> developing mission-critical trading platforms and KYC digital onboarding pipelines using <strong>Vue.js, Flutter, Golang, MariaDB, and GORM</strong>. Combined with 4+ years of industrial operations leadership and a B.E. in Computer Science.
        </p>

        <!-- CTA Action Buttons -->
        <div class="hero-ctas">
<<<<<<< HEAD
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
=======
          <a href="#projects" class="btn btn-primary cta-btn">
            <BaseIcon name="layout" :size="17" />
            <span>Explore Projects</span>
          </a>
          <button class="btn btn-secondary cta-btn" @click="$emit('open-resume')">
            <BaseIcon name="file-text" :size="17" />
            <span>View Resume</span>
          </button>
          <a href="#contact" class="btn btn-outline cta-btn cta-btn-full">
            <BaseIcon name="mail" :size="17" />
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
            <span>Get in Touch</span>
          </a>
        </div>

<<<<<<< HEAD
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
=======
        <!-- Quick Contact Info Chips (Equal 2x2 grid on mobile) -->
        <div class="contact-chips">
          <div class="chip" title="Location: Chennai, Tamil Nadu, India">
            <BaseIcon name="map-pin" :size="15" />
            <span class="chip-text">Chennai, India</span>
          </div>

          <a :href="`mailto:${personalInfo.email}`" class="chip chip-interactive" title="Send Email">
            <BaseIcon name="mail" :size="15" />
            <span class="chip-text">Email Me</span>
          </a>

          <a :href="`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`" class="chip chip-interactive" title="Call">
            <BaseIcon name="phone" :size="15" />
            <span class="chip-text">{{ personalInfo.phone }}</span>
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
          </a>

          <a 
            :href="`https://${personalInfo.linkedin}`" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="chip chip-interactive"
            title="LinkedIn Profile"
          >
<<<<<<< HEAD
            <BaseIcon name="linkedin" :size="16" />
            <span>LinkedIn</span>
            <BaseIcon name="external-link" :size="12" />
=======
            <BaseIcon name="linkedin" :size="15" />
            <span class="chip-text">LinkedIn Profile</span>
            <BaseIcon name="external-link" :size="11" />
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
            <div class="terminal-title">prasanna@developer-terminal:~</div>
            <div class="terminal-lang">Vue 3 • Go</div>
=======
            <div class="terminal-title">prasanna@portfolio:~</div>
            <div class="terminal-lang">Vue 3 • Go • Flutter</div>
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
          </div>

          <div class="terminal-body">
            <div class="code-line">
<<<<<<< HEAD
              <span class="code-comment">// Developer Profile Summary</span>
=======
              <span class="code-comment">// Software Developer Profile</span>
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
              <span class="code-prop">domain:</span> <span class="code-string">"FinTech / Trading Applications"</span>,
            </div>
            <div class="code-line indent">
              <span class="code-prop">frontend:</span> [<span class="code-string">"Vue.js"</span>, <span class="code-string">"TypeScript"</span>, <span class="code-string">"HTML5/CSS3"</span>],
=======
              <span class="code-prop">frontend:</span> [<span class="code-string">"Vue.js"</span>, <span class="code-string">"TypeScript"</span>],
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
            </div>
            <div class="code-line indent">
              <span class="code-prop">mobile:</span> [<span class="code-string">"Flutter"</span>, <span class="code-string">"Dart"</span>],
            </div>
            <div class="code-line indent">
<<<<<<< HEAD
              <span class="code-prop">backend:</span> [<span class="code-string">"Golang"</span>, <span class="code-string">"GORM"</span>, <span class="code-string">"REST APIs"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">database:</span> [<span class="code-string">"MariaDB"</span>, <span class="code-string">"SQL"</span>, <span class="code-string">"Oracle"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">specialization:</span> <span class="code-string">"KYC Onboarding & KRA Integrations"</span>,
=======
              <span class="code-prop">backend:</span> [<span class="code-string">"Golang"</span>, <span class="code-string">"MariaDB"</span>, <span class="code-string">"GORM"</span>],
            </div>
            <div class="code-line indent">
              <span class="code-prop">specialty:</span> <span class="code-string">"Trading & KYC Systems"</span>,
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
=======
import profileImg from '../assets/profile.jpg'
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)

defineEmits(['open-resume'])
</script>

<style scoped>
.hero-section {
  position: relative;
<<<<<<< HEAD
  min-height: 94vh;
  display: flex;
  align-items: center;
  padding: 8rem 0 4rem 0;
  overflow: hidden;
=======
  min-height: 90vh;
  display: flex;
  align-items: center;
  padding: 7.5rem 0 3.5rem 0;
  overflow: hidden;
  width: 100%;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
=======
  width: 100%;
  box-sizing: border-box;
}

.hero-content {
  width: 100%;
  box-sizing: border-box;
}

/* Profile Avatar */
.hero-avatar-wrapper {
  position: relative;
  width: 130px;
  height: 130px;
  margin: 0 0 1.5rem 0;
  display: inline-block;
}

.avatar-ring {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%);
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2), 0 12px 30px -5px rgba(16, 185, 129, 0.4);
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

.avatar-ring:hover {
  transform: scale(1.03);
  box-shadow: 0 0 0 5px rgba(16, 185, 129, 0.35), 0 16px 36px -4px rgba(16, 185, 129, 0.5);
}

.hero-avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 15%;
  display: block;
  background: var(--bg-card);
}

.avatar-status-badge {
  position: absolute;
  bottom: 6px;
  right: 6px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.status-online-dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #10b981;
  border: 2px solid var(--bg-primary);
  animation: pulseDot 2s infinite;
}

@keyframes pulseDot {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  margin-bottom: 1.5rem;
=======
  margin-bottom: 1.25rem;
  max-width: 100%;
  box-sizing: border-box;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulse 2s infinite;
<<<<<<< HEAD
=======
  flex-shrink: 0;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
=======
  white-space: normal;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

/* Title & Bio */
.hero-title {
<<<<<<< HEAD
  font-size: clamp(2.4rem, 4.5vw, 3.8rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1rem;
  letter-spacing: -0.03em;
=======
  font-size: clamp(2.2rem, 4.2vw, 3.6rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 0.85rem;
  letter-spacing: -0.03em;
  word-break: break-word;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.hero-role-wrapper {
  display: flex;
  align-items: center;
<<<<<<< HEAD
  gap: 0.75rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

=======
  gap: 0.65rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.role-static {
  color: var(--text-primary);
}

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
.role-highlight {
  color: var(--accent-primary);
}

.hero-bio {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--text-secondary);
<<<<<<< HEAD
  margin-bottom: 2.25rem;
=======
  margin-bottom: 2rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
=======
  gap: 0.85rem;
  flex-wrap: wrap;
  margin-bottom: 2.25rem;
  width: 100%;
  box-sizing: border-box;
}

.cta-btn {
  font-size: 0.95rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

/* Contact Chips */
.contact-chips {
  display: flex;
  flex-wrap: wrap;
<<<<<<< HEAD
  gap: 0.75rem;
=======
  gap: 0.65rem;
  width: 100%;
  box-sizing: border-box;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
<<<<<<< HEAD
  padding: 0.35rem 0.8rem;
=======
  padding: 0.4rem 0.85rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  font-size: 0.825rem;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
<<<<<<< HEAD
=======
  box-sizing: border-box;
}

.chip-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  background: rgba(13, 17, 26, 0.85);
  font-family: var(--font-mono);
=======
  background: rgba(13, 17, 26, 0.9);
  font-family: var(--font-mono);
  width: 100%;
  box-sizing: border-box;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  font-size: 0.75rem;
=======
  font-size: 0.72rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.15);
  color: var(--accent-primary);
  font-weight: 600;
}

.terminal-body {
  padding: 1.25rem 1.4rem;
  font-size: 0.825rem;
<<<<<<< HEAD
  line-height: 1.65;
  overflow-x: auto;
}

.code-line {
  white-space: pre;
=======
  line-height: 1.6;
}

.code-line {
  white-space: pre-wrap;
  word-break: break-word;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  margin-top: 0.75rem;
=======
  margin-top: 0.65rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  display: flex;
  align-items: center;
}

.terminal-cursor {
  display: inline-block;
  width: 8px;
<<<<<<< HEAD
  height: 16px;
=======
  height: 15px;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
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
<<<<<<< HEAD
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
=======
  gap: 0.45rem;
  padding: 0.75rem 1.2rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  background: rgba(255, 255, 255, 0.02);
  border-top: 1px solid var(--border-color);
  flex-wrap: wrap;
}

<<<<<<< HEAD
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
=======
/* Tablet & Mobile Breakpoints */
@media (max-width: 992px) {
  .hero-section {
    padding: 6.5rem 0 2.5rem 0;
    min-height: auto;
  }

  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .hero-avatar-wrapper {
    margin: 0 auto 1.25rem auto;
  }

  .status-pill {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-role-wrapper {
    justify-content: center;
  }

  .hero-bio {
    margin-left: auto;
    margin-right: auto;
    text-align: center;
  }

  .hero-ctas {
    justify-content: center;
  }

  .contact-chips {
    justify-content: center;
  }

  .terminal-card {
    max-width: 580px;
    margin: 0 auto;
    text-align: left;
  }
}

/* Phone Screen Optimization (< 600px) */
@media (max-width: 600px) {
  .hero-section {
    padding: 5rem 0 1.5rem 0;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .hero-avatar-wrapper {
    width: 115px;
    height: 115px;
    margin: 0 auto 1.1rem auto;
  }

  .status-pill {
    margin-bottom: 0.85rem;
    padding: 0.35rem 0.85rem;
  }

  .status-text {
    font-size: 0.76rem;
  }

  .hero-title {
    font-size: clamp(1.8rem, 7.2vw, 2.3rem);
    line-height: 1.18;
    margin-bottom: 0.6rem;
    text-align: center;
  }

  .hero-role-wrapper {
    font-size: 0.95rem;
    gap: 0.35rem;
    margin-bottom: 1rem;
    flex-direction: column;
    align-items: center;
  }

  .role-divider {
    display: none;
  }

  .role-highlight {
    font-size: 0.84rem;
    background: rgba(16, 185, 129, 0.1);
    padding: 0.2rem 0.65rem;
    border-radius: var(--radius-full);
    border: 1px solid rgba(16, 185, 129, 0.25);
    display: inline-block;
  }

  /* Centered, balanced bio with equal spacing */
  .hero-bio {
    font-size: 0.92rem;
    line-height: 1.6;
    margin: 0 auto 1.4rem auto;
    text-align: center;
    padding: 0 0.5rem;
    max-width: 100%;
  }

  /* 2-row Thumb-Friendly CTAs with equal columns */
  .hero-ctas {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.65rem;
    margin-bottom: 1.25rem;
    width: 100%;
  }

  .cta-btn {
    min-width: 0;
    padding: 0.7rem 0.4rem;
    font-size: 0.825rem;
    gap: 0.35rem;
    width: 100%;
    justify-content: center;
  }

  .cta-btn span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cta-btn-full {
    grid-column: 1 / -1;
    padding: 0.75rem 1rem;
    font-size: 0.88rem;
  }

  /* 2x2 Grid for Contact Chips with strictly equal 50% width and no overflow */
  .contact-chips {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
    width: 100%;
  }

  .chip {
    min-width: 0;
    width: 100%;
    padding: 0.55rem 0.5rem;
    font-size: 0.76rem;
    justify-content: center;
    border-radius: var(--radius-sm);
  }

  .chip-text {
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Compact Terminal Card on Mobile */
  .terminal-card {
    font-size: 0.72rem;
    width: 100%;
  }

  .terminal-header {
    padding: 0.6rem 0.9rem;
  }

  .terminal-lang {
    display: none;
  }

  .terminal-body {
    padding: 0.85rem 0.95rem;
    font-size: 0.72rem;
    line-height: 1.45;
  }

  .indent {
    padding-left: 0.75rem;
  }

  .terminal-footer {
    padding: 0.6rem 0.9rem;
    gap: 0.35rem;
  }

  .terminal-footer .tech-tag {
    font-size: 0.68rem;
    padding: 0.18rem 0.4rem;
  }
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
}
</style>
