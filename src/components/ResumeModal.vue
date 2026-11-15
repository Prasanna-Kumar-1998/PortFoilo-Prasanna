<template>
  <div v-if="isOpen" class="resume-modal-backdrop" @click.self="$emit('close')">
    <div class="resume-modal-container">
      <!-- Toolbar -->
      <div class="resume-toolbar glass-card no-print">
        <div class="toolbar-title">
          <BaseIcon name="file-text" :size="18" />
          <span>Curriculum Vitae Preview • Prasanna Kumar J S</span>
        </div>

        <div class="toolbar-actions">
          <button class="btn btn-primary btn-sm" @click="handlePrint">
            <BaseIcon name="printer" :size="15" />
            <span>Print / Save PDF</span>
          </button>

          <button class="btn btn-secondary btn-sm" @click="copyResumeText">
            <BaseIcon :name="copied ? 'check' : 'copy'" :size="15" />
            <span>{{ copied ? 'Copied!' : 'Copy Text' }}</span>
          </button>

          <button class="close-icon-btn" @click="$emit('close')" aria-label="Close">
            <BaseIcon name="close" :size="20" />
          </button>
        </div>
      </div>

      <!-- Printable Resume Document (Classic ATS / Clean Format) -->
      <div id="printable-resume" class="resume-paper">
        <!-- Resume Header -->
        <header class="resume-header">
          <h1 class="resume-name">{{ personalInfo.name }}</h1>
          <h2 class="resume-designation">{{ personalInfo.role }}</h2>
          <div class="resume-contact-line">
            <span>{{ personalInfo.location }}</span>
            <span class="sep">|</span>
            <span>E-mail: <a :href="`mailto:${personalInfo.email}`">{{ personalInfo.email }}</a></span>
            <span class="sep">|</span>
            <span>CT: {{ personalInfo.phone }}</span>
            <span class="sep">|</span>
            <span>LinkedIn: <a :href="`https://${personalInfo.linkedin}`" target="_blank">{{ personalInfo.linkedin }}</a></span>
          </div>
        </header>

        <!-- Experience Summary -->
        <section class="resume-section">
          <h3 class="resume-section-title">Experience Summary</h3>
          <ul class="resume-bullet-list">
            <li>Around 1.5 years of experience as a Software Developer Executive in Trading Application development.</li>
            <li>Experience in Flutter, Vue.js, Golang, MariaDB, GORM, SQL, API Integration and KYC onboarding systems.</li>
            <li>Strong knowledge of Full Stack Development, Mobile Application Development, Database Management and Software Engineering.</li>
            <li>Previous professional experience of 4 years 10 months as Senior Executive in Production at KA Prevulcanized Latex Pvt Ltd.</li>
            <li>Good problem-solving, teamwork, communication and time-management skills.</li>
          </ul>
        </section>

        <!-- Core Qualifications -->
        <section class="resume-section">
          <h3 class="resume-section-title">Core Qualifications</h3>
          <div class="resume-qualifications-grid">
            <div class="qual-row">
              <span class="qual-label">• Front-End:</span>
              <span class="qual-val">Vue.js, HTML, CSS, JavaScript, TypeScript</span>
            </div>
            <div class="qual-row">
              <span class="qual-label">• Mobile:</span>
              <span class="qual-val">Flutter</span>
            </div>
            <div class="qual-row">
              <span class="qual-label">• Programming:</span>
              <span class="qual-val">Golang, Java, Python, Dart</span>
            </div>
            <div class="qual-row">
              <span class="qual-label">• Database:</span>
              <span class="qual-val">MariaDB, SQL, Oracle, GORM</span>
            </div>
            <div class="qual-row">
              <span class="qual-label">• Tools:</span>
              <span class="qual-val">Visual Studio, MS Office, PowerBI, Tableau</span>
            </div>
            <div class="qual-row">
              <span class="qual-label">• Technologies:</span>
              <span class="qual-val">MERN Stack, MEAN Stack, REST APIs, Cloud Computing</span>
            </div>
          </div>
        </section>

        <!-- Education -->
        <section class="resume-section">
          <h3 class="resume-section-title">Education</h3>
          <div class="resume-edu-list">
            <div class="edu-resume-item">
              <div class="edu-top">
                <span class="edu-degree-bold">• Bachelor in Computer Science Engineering (2021-2024)</span>
                <span class="edu-score-bold">7.25 CGPA</span>
              </div>
              <div class="edu-school">Mepco Schlenk Engineering College, Sivakasi</div>
            </div>

            <div class="edu-resume-item">
              <div class="edu-top">
                <span class="edu-degree-bold">• Diploma in Polymer Technology (2013-2016)</span>
                <span class="edu-score-bold">86%</span>
              </div>
              <div class="edu-school">Tamilnadu Polytechnic College, Madurai</div>
            </div>

            <div class="edu-resume-item">
              <div class="edu-top">
                <span class="edu-degree-bold">• SSLC from Sourashtra Boys. Hr. Sec. School-Madurai (2013)</span>
                <span class="edu-score-bold">86.2%</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Professional Experience -->
        <section class="resume-section">
          <h3 class="resume-section-title">Professional Experience</h3>
          
          <div class="work-block">
            <div class="work-header">
              <div class="work-company-name">Flattrade Broking Pvt Ltd – Chennai</div>
            </div>
            <div class="work-meta">
              <span class="work-role-bold">Role: Software Developer Executive</span>
              <span class="work-dates-bold">Apr 2025 – Till</span>
            </div>
            <div class="work-notice">
              <em>Notice Period: Currently Serving</em>
            </div>

            <ul class="resume-bullet-list">
              <li>Developed and maintained trading applications for web and mobile platforms using Flutter and Vue.js.</li>
              <li>Integrated REST APIs and modular application components to support maintainable and scalable application development.</li>
              <li>Developed integrations with multiple KYC Registration Agencies (KRAs) as part of client onboarding workflows.</li>
              <li>Worked on e-sign, stamping and client onboarding workflows, integrating required APIs and handling application responses.</li>
              <li>Developed and maintained backend services and APIs using Golang, along with frontend and mobile application features.</li>
              <li>Worked on debugging, issue resolution and application maintenance across development and testing environments.</li>
            </ul>
          </div>
        </section>

        <!-- Academic Projects -->
        <section class="resume-section">
          <h3 class="resume-section-title">Academic Projects</h3>

          <div class="project-resume-block">
            <div class="proj-title-bold">Auto-Encoder Based Anomaly Detection for Cyber-Threat Monitoring (Python, Colab)</div>
            <ul class="resume-bullet-list">
              <li>To identify and defend networks against attacks such as Distributed Denial of Service (DDoS), Probe assaults, Remote-to-Local (R2L), and User-to-Root (U2R), the Intrusion Detection System (IDS), we used autoencoders and machine learning algorithms.</li>
              <li>We applied label encoding on the NSL KDD-99 dataset.</li>
              <li>To address class imbalances, many autoencoder models are used along with the generation of synthetic data via a Conditional Tabular Generative Adversarial Network (CTGAN).</li>
              <li>To extract ensemble features, autoencoder models like SNDAE, SAE, and SSDAE are coupled.</li>
              <li>Prior to training, dimensionality reduction is implemented.</li>
              <li>The collected characteristics are concatenated and utilized to train various classifiers (Random Forest, KNN, and SVM-OVO).</li>
              <li>A testing dataset is used to evaluate the trained model.</li>
            </ul>
          </div>

          <div class="project-resume-block">
            <div class="proj-title-bold">Airport Details Management System (MEAN Stack)</div>
            <ul class="resume-bullet-list">
              <li>Implemented a comprehensive airport management system to track flight departures and arrivals, manage staff, gather feedback, and oversee lounge facilities, taxi services, parking, and transportation options.</li>
              <li>Enabled seamless booking of taxis, parking spaces, and lounge access, while facilitating the addition or removal of transit services operating within the airport premises.</li>
              <li>Enhanced efficiency and customer satisfaction by centralizing vital airport operations and services.</li>
            </ul>
          </div>

          <div class="project-resume-block">
            <div class="proj-title-bold">Movie Recommendation System (Python, SQL, Power BI, Tableau)</div>
            <ul class="resume-bullet-list">
              <li>A Movie Recommendation System suggests movies to users based on their past interactions, preferences and behaviours.</li>
              <li>It employs techniques like content-based filtering (analysing movie features) and collaborative filtering (leveraging similar user's preferences) to make personalized recommendations.</li>
              <li>Modern systems often use Machine Learning models to enhance accuracy, and they continuously adapt based on user input.</li>
              <li>The goal is to help users discover movies they are likely to enjoy.</li>
            </ul>
          </div>
        </section>

        <!-- Certifications -->
        <section class="resume-section">
          <h3 class="resume-section-title">Certifications</h3>
          <ul class="resume-bullet-list">
            <li>I Completed the HTML5, CSS, Bootstrap, Java-script, Type-script, AngularJS certification offered by Infosys Springboard.</li>
            <li>I Completed the Data Structures and Algorithms Using Python, Database Management system, Introduction to NoSQL Databases, Programming Fundamentals using Python, Object Oriented Programming using Python, Software Engineering and Agile Software Development certification offered by Infosys Springboard.</li>
            <li>I Completed the AWS Cloud Solution Architect certification offered by AWS Academy Graduate.</li>
            <li>Master Class in Full Stack Development, Bootcamp in Artificial Intelligence, Bootcamp in GitHub for Developers: Managing Code and Project with Ease.</li>
            <li>Fundamentals of Docker and Kubernetes Masterclass, Build a Career in DevOps Engineering Masterclass.</li>
            <li>Master Class in Cyber Security</li>
            <li>Master Class in ReactJS.</li>
            <li>I completed the JAVA Full Stack Development Training offered by QSpiders.</li>
          </ul>
        </section>

        <!-- Personal Details -->
        <section class="resume-section">
          <h3 class="resume-section-title">Personal Details</h3>
          <div class="resume-personal-grid">
            <div class="pers-row">
              <span class="pers-key">Marital Status :</span>
              <span class="pers-val">{{ personalInfo.personalDetails.maritalStatus }}</span>
            </div>
            <div class="pers-row">
              <span class="pers-key">DOB :</span>
              <span class="pers-val">{{ personalInfo.personalDetails.dob }}</span>
            </div>
            <div class="pers-row">
              <span class="pers-key">Languages Known :</span>
              <span class="pers-val">{{ personalInfo.personalDetails.languages.join(' & ') }}</span>
            </div>
          </div>
        </section>

        <!-- Declaration -->
        <footer class="resume-declaration-footer">
          <p>I hereby declare that the information furnished above is true to my knowledge.</p>
          <div class="declaration-signature-row">
            <div>Place : Chennai</div>
            <div class="signature-name">{{ personalInfo.name }}</div>
          </div>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { personalInfo } from '../data/portfolioData'
import BaseIcon from './BaseIcon.vue'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close'])

const copied = ref(false)

function handlePrint() {
  window.print()
}

function copyResumeText() {
  const text = `
PRASANNA KUMAR J S
Software Developer-Executive
Chennai, Tamilnadu | E-mail: prasannadpt98@gmail.com | CT: +91 9597715630 | LinkedIn: linkedin.com/in/prasanna-kumar-j-s

Experience Summary:
- Around 1.5 years of experience as a Software Developer Executive in Trading Application development.
- Experience in Flutter, Vue.js, Golang, MariaDB, GORM, SQL, API Integration and KYC onboarding systems.
- Strong knowledge of Full Stack Development, Mobile Application Development, Database Management and Software Engineering.
- Previous professional experience of 4 years 10 months as Senior Executive in Production at KA Prevulcanized Latex Pvt Ltd.
- Good problem-solving, teamwork, communication and time-management skills.

Core Qualifications:
- Front-End: Vue.js, HTML, CSS, JavaScript, TypeScript
- Mobile: Flutter
- Programming: Golang, Java, Python, Dart
- Database: MariaDB, SQL, Oracle, GORM
- Tools: Visual Studio, MS Office, PowerBI, Tableau
- Technologies: MERN Stack, MEAN Stack, REST APIs, Cloud Computing

Education:
- Bachelor in Computer Science Engineering (2021-2024) - 7.25 CGPA - Mepco Schlenk Engineering College, Sivakasi
- Diploma in Polymer Technology (2013-2016) - 86% - Tamilnadu Polytechnic College, Madurai
- SSLC from Sourashtra Boys. Hr. Sec. School-Madurai (2013) - 86.2%

Professional Experience:
Flattrade Broking Pvt Ltd – Chennai
Role: Software Developer Executive (Apr 2025 – Till)
Notice Period: Currently Serving
- Developed and maintained trading applications for web and mobile platforms using Flutter and Vue.js.
- Integrated REST APIs and modular application components to support maintainable and scalable application development.
- Developed integrations with multiple KYC Registration Agencies (KRAs) as part of client onboarding workflows.
- Worked on e-sign, stamping and client onboarding workflows, integrating required APIs and handling application responses.
- Developed and maintained backend services and APIs using Golang, along with frontend and mobile application features.
- Worked on debugging, issue resolution and application maintenance across development and testing environments.
  `.trim()

  navigator.clipboard.writeText(text).then(() => {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2500)
  })
}
</script>

<style scoped>
.resume-modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--modal-overlay);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 3000;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 1.5rem;
  overflow-y: auto;
}

.resume-modal-container {
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 1rem 0;
}

.resume-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  gap: 1rem;
  flex-wrap: wrap;
}

.toolbar-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.close-icon-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.close-icon-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

/* Printable Paper ATS Styling */
.resume-paper {
  background: #ffffff;
  color: #111827;
  padding: 3rem 3.5rem;
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-lg);
  font-family: 'Times New Roman', Times, serif;
  font-size: 11pt;
  line-height: 1.4;
  margin-bottom: 2rem;
}

.resume-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.resume-name {
  font-size: 19pt;
  font-weight: bold;
  letter-spacing: 0.05em;
  color: #000000;
  margin-bottom: 0.25rem;
}

.resume-designation {
  font-size: 13pt;
  font-weight: bold;
  color: #c00000;
  margin-bottom: 0.5rem;
}

.resume-contact-line {
  font-size: 10pt;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  color: #1f2937;
}

.resume-contact-line a {
  color: #0044cc;
  text-decoration: underline;
}

.sep {
  color: #6b7280;
}

/* Sections */
.resume-section {
  margin-bottom: 1.35rem;
}

.resume-section-title {
  font-size: 12.5pt;
  font-weight: bold;
  color: #000000;
  background-color: #d9e1f2;
  padding: 0.2rem 0.5rem;
  margin-bottom: 0.55rem;
  border-bottom: 1px solid #b4c6e7;
}

.resume-bullet-list {
  padding-left: 1.5rem;
  margin: 0;
  list-style-type: disc;
}

.resume-bullet-list li {
  margin-bottom: 0.35rem;
  font-size: 10.5pt;
  line-height: 1.35;
  color: #111827;
}

/* Qualifications Grid */
.resume-qualifications-grid {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-left: 0.5rem;
}

.qual-row {
  display: flex;
  gap: 0.5rem;
  font-size: 10.5pt;
}

.qual-label {
  font-weight: bold;
  min-width: 130px;
}

.qual-val {
  color: #111827;
}

/* Education */
.resume-edu-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-left: 0.5rem;
}

.edu-resume-item {
  display: flex;
  flex-direction: column;
}

.edu-top {
  display: flex;
  justify-content: space-between;
  font-size: 10.5pt;
}

.edu-degree-bold {
  font-weight: bold;
}

.edu-score-bold {
  font-weight: bold;
}

.edu-school {
  padding-left: 1rem;
  font-size: 10pt;
  color: #374151;
}

/* Work Block */
.work-block {
  padding-left: 0.5rem;
}

.work-header {
  margin-bottom: 0.2rem;
}

.work-company-name {
  font-weight: bold;
  font-size: 11pt;
}

.work-meta {
  display: flex;
  justify-content: space-between;
  font-size: 10.5pt;
  margin-bottom: 0.2rem;
}

.work-role-bold, .work-dates-bold {
  font-weight: bold;
}

.work-notice {
  font-size: 10pt;
  margin-bottom: 0.4rem;
  color: #374151;
}

/* Projects */
.project-resume-block {
  margin-bottom: 0.75rem;
  padding-left: 0.5rem;
}

.proj-title-bold {
  font-weight: bold;
  font-size: 10.5pt;
  margin-bottom: 0.25rem;
}

/* Personal Details */
.resume-personal-grid {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-left: 0.5rem;
  font-size: 10.5pt;
}

.pers-row {
  display: flex;
  gap: 0.5rem;
}

.pers-key {
  min-width: 130px;
}

.pers-val {
  font-weight: 500;
}

/* Declaration */
.resume-declaration-footer {
  margin-top: 1.5rem;
  padding-left: 0.5rem;
  font-size: 10.5pt;
}

.declaration-signature-row {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  font-weight: bold;
}

.signature-name {
  font-weight: bold;
}

/* Print Rules */
@media print {
  .no-print,
  .resume-modal-backdrop {
    position: static !important;
    background: transparent !important;
    padding: 0 !important;
    overflow: visible !important;
  }
  .resume-modal-container {
    max-width: 100% !important;
    margin: 0 !important;
  }
  .resume-paper {
    box-shadow: none !important;
    padding: 0 !important;
    margin: 0 !important;
  }
}
</style>
