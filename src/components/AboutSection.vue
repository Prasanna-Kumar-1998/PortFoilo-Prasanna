<template>
  <section id="about" class="section-wrapper">
    <div class="container">
      <div class="section-header">
        <div class="section-tag">
          <BaseIcon name="user" :size="14" />
          <span>Professional Background</span>
        </div>
        <h2 class="section-title">
          Blending Technical Expertise with <span class="gradient-accent">Operational Discipline</span>
        </h2>
        <p class="section-subtitle">
          Dedicated Software Developer Executive with hands-on experience building enterprise FinTech products, backed by a strong foundation in Computer Science.
        </p>
      </div>

      <div class="about-grid">
        <!-- Main Bio Card -->
        <div class="about-main glass-card">
          <h3 class="about-heading">
            Engineering High-Performance Solutions for Real-World Users
          </h3>

          <div class="about-paragraphs">
            <p>
              I am a <strong>Software Developer Executive</strong> at <strong>Flattrade Broking Pvt Ltd</strong> with over 1.5 years of specialized experience developing high-performance trading applications and mission-critical client onboarding systems.
            </p>
            <p>
              My day-to-day engineering spans across modern <strong>Vue.js</strong> for responsive web interfaces, <strong>Flutter</strong> for cross-platform mobile trading apps, and <strong>Golang</strong> alongside <strong>MariaDB & GORM</strong> for high-throughput, low-latency microservices. I have deep domain expertise in integrating with multiple <strong>KYC Registration Agencies (KRAs)</strong>, digital Aadhaar e-sign, and automated stamp paper processing.
            </p>
            <p>
              Before dedicating my career full-time to software engineering, I spent <strong>4 years and 10 months</strong> as a Senior Executive in Production at <em>KA Prevulcanized Latex Pvt Ltd</em>. This unique background instilled in me rigorous time management, process optimization, and leadership under pressure. I then graduated with a <strong>Bachelor of Engineering in Computer Science (7.25 CGPA)</strong> from Mepco Schlenk Engineering College to turn my passion for software into scalable digital systems.
            </p>
          </div>

          <!-- Key Pillars -->
          <div class="about-pillars">
            <div class="pillar-card">
              <div class="pillar-icon">
                <BaseIcon name="code" :size="20" />
              </div>
              <div class="pillar-content">
                <h4>Full Stack & Mobile</h4>
                <p>Vue.js 3, Flutter, Golang, MariaDB, GORM, and RESTful APIs.</p>
              </div>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">
                <BaseIcon name="shield" :size="20" />
              </div>
              <div class="pillar-content">
                <h4>FinTech & KYC Systems</h4>
                <p>End-to-end KRA integrations, digital e-sign, and regulatory compliance.</p>
              </div>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">
                <BaseIcon name="cpu" :size="20" />
              </div>
              <div class="pillar-content">
                <h4>Algorithmic Mindset</h4>
                <p>Certified in DSA, Machine Learning, and Cloud Architecture (AWS).</p>
              </div>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">
                <BaseIcon name="briefcase" :size="20" />
              </div>
              <div class="pillar-content">
                <h4>Industrial Reliability</h4>
                <p>Root-cause analysis, production readiness, and zero-downtime maintenance.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Personal & Career Details Card -->
        <div class="about-sidebar glass-card">
          <div class="sidebar-header">
            <h3 class="sidebar-title">Profile Snapshot</h3>
            <span class="badge-pill badge-green">Open to Work</span>
          </div>

<<<<<<< HEAD
=======
          <!-- Profile Photo Meta Row -->
          <div class="sidebar-avatar-row">
            <img :src="profileImg" alt="Prasanna Kumar J S" class="sidebar-avatar-img" />
            <div class="sidebar-avatar-meta">
              <span class="sidebar-name">{{ personalInfo.name }}</span>
              <span class="sidebar-role">{{ personalInfo.role }}</span>
            </div>
          </div>

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
          <div class="details-list">
            <div class="detail-item">
              <span class="detail-label">Current Role</span>
              <span class="detail-value text-accent">Software Developer Executive</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Company</span>
              <span class="detail-value">Flattrade Broking Pvt Ltd</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Notice Period</span>
              <span class="detail-value highlight-badge">Currently Serving</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Location</span>
              <span class="detail-value">{{ personalInfo.location }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Education</span>
              <span class="detail-value">B.E. Computer Science (2021-2024)</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Date of Birth</span>
              <span class="detail-value">{{ personalInfo.personalDetails.dob }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Marital Status</span>
              <span class="detail-value">{{ personalInfo.personalDetails.maritalStatus }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Languages Known</span>
              <div class="language-tags">
                <span 
                  v-for="lang in personalInfo.personalDetails.languages" 
                  :key="lang" 
                  class="lang-pill"
                >
                  {{ lang }}
                </span>
              </div>
            </div>
          </div>

          <div class="sidebar-footer">
            <a :href="`mailto:${personalInfo.email}`" class="btn btn-primary btn-sm full-width">
              <BaseIcon name="mail" :size="16" />
              <span>Contact Directly</span>
            </a>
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
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 2rem;
  align-items: start;
}

.about-main {
  padding: 2.5rem;
}

.about-heading {
  font-size: 1.45rem;
  margin-bottom: 1.25rem;
  color: var(--text-primary);
}

.about-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 1rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.about-paragraphs strong {
  color: var(--text-primary);
}

.about-pillars {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.pillar-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

[data-theme='light'] .pillar-card {
  background: rgba(0, 0, 0, 0.02);
}

.pillar-card:hover {
  border-color: rgba(16, 185, 129, 0.3);
  transform: translateY(-2px);
}

.pillar-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-content h4 {
  font-size: 0.925rem;
  margin-bottom: 0.25rem;
  color: var(--text-primary);
}

.pillar-content p {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.45;
}

/* Sidebar Card */
.about-sidebar {
  padding: 2rem;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
<<<<<<< HEAD
  margin-bottom: 1.5rem;
=======
  margin-bottom: 1.25rem;
>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

<<<<<<< HEAD
=======
.sidebar-avatar-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.65rem 0.85rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  margin-bottom: 1.25rem;
}

[data-theme='light'] .sidebar-avatar-row {
  background: rgba(0, 0, 0, 0.02);
}

.sidebar-avatar-img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 15%;
  border: 2px solid var(--accent-primary);
  box-shadow: 0 4px 12px var(--accent-primary-glow);
  flex-shrink: 0;
}

.sidebar-avatar-meta {
  display: flex;
  flex-direction: column;
}

.sidebar-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
}

.sidebar-role {
  font-size: 0.76rem;
  color: var(--accent-primary);
  font-weight: 600;
}

>>>>>>> 7730c72 (fix:Prasanna Portfolio Mobile View Bugs Fixed and Profile Photo Add)
.sidebar-title {
  font-size: 1.2rem;
  font-weight: 700;
}

.details-list {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 1.75rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.detail-label {
  font-size: 0.775rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  font-weight: 600;
}

.detail-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
}

.text-accent {
  color: var(--accent-primary);
}

.highlight-badge {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  background: rgba(245, 158, 11, 0.15);
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: #f59e0b;
  border-radius: var(--radius-sm);
  font-size: 0.825rem;
  font-weight: 600;
  width: fit-content;
}

.language-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.25rem;
}

.lang-pill {
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.2);
  color: var(--accent-primary);
  font-size: 0.775rem;
  font-weight: 600;
}

.full-width {
  width: 100%;
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
  .about-pillars {
    grid-template-columns: 1fr;
  }
}
</style>
