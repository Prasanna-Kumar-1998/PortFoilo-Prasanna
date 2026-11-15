# Prasanna Kumar J S — Developer Portfolio (Vue 3 + Vite)

A modern, high-performance developer portfolio website engineered in **Vue 3 (Composition API & `<script setup>`)** and **Vite**, tailored for **Prasanna Kumar J S** (Software Developer Executive).

The portfolio is structured directly from the resume and showcases expertise across **Vue.js**, **Flutter**, **Golang**, **MariaDB**, and **FinTech Trading Systems**.

---

## 🌟 Key Features

1. **FinTech Terminal & Hero Showcase**
   - Notice period status pill (*Currently Serving • Immediate Joiner*)
   - Terminal profile simulator with live code styling and floating tech stack badges
   - 1-click contact chips (Chennai, Email, Phone, LinkedIn)

2. **Impact Stats Bar**
   - 1.5+ Years FinTech & Trading Application Experience
   - 4.8 Years Prior Industrial Operations Leadership
   - 4+ Enterprise Technical Stacks
   - 8+ Professional Certifications & Badges

3. **In-Depth Professional Experience Timeline**
   - **Flattrade Broking Pvt Ltd** (Software Developer Executive):
     - Trading applications in Vue.js and Flutter
     - Real-time KRA KYC integrations (CVL, NDML, CAMS, Karvy)
     - Aadhaar e-sign and digital document stamping
     - High-speed Golang microservices & MariaDB/GORM backend
   - **KA Prevulcanized Latex Pvt Ltd** (Senior Executive in Production):
     - 4 years 10 months of operations management and cross-functional leadership

4. **Interactive Skills Matrix**
   - Category filtering (*Frontend, Mobile, Backend & Programming, Databases, Cloud & DevOps*)
   - Proficiency meters and production-focus indicators
   - Stack architecture summary banner

5. **Project Gallery & Deep-Dive Architecture Modal**
   - Filterable projects (*All, FinTech & Trading, Cyber Security & ML, Full Stack Web, Data Analytics*)
   - In-depth modal with architecture breakdown, features list, metrics, and tech badges:
     - *FinTech Trading & Digital KYC Onboarding Platform*
     - *Auto-Encoder Based Anomaly Detection for Cyber-Threat Monitoring (Python, CTGAN, Colab)*
     - *Airport Details Management System (MEAN Stack)*
     - *Personalized Movie Recommendation Engine (Python, SQL, Power BI, Tableau)*

6. **Education & Certifications Hub**
   - Tab switcher between Academic Degrees (B.E. Computer Science from Mepco Schlenk, Diploma, SSLC) and Professional Certifications (AWS Cloud Solution Architect Graduate, Infosys Springboard Web/Python/Agile, QSpiders Java, Docker/K8s, Cyber Security)

7. **Interactive Printable Resume Modal**
   - Pixel-perfect ATS & printable resume replica
   - **"Print / Save PDF"** button (triggers browser print stylesheet optimized for A4/Letter)
   - **"Copy Text"** button for quick pasting to recruiters

8. **Direct Contact Section with Toast Feedback**
   - Direct communication channels with 1-click clipboard copy
   - Interactive message form with quick subject selection pills
   - Automatic fallback opening recruiter's default mail client

9. **Polished High-Tech UI / UX**
   - Dark / Light mode toggle with persistent preference
   - Glassmorphism, smooth scrolling, floating back-to-top button
   - Fully responsive for mobile, tablet, and desktop screens

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v16.20+ or newer
- **NPM**: v8+ or newer

### 2. Installation & Run
```bash
# Navigate to the portfolio project
cd prasanna-portfolio

# Start the Vite development server
npm run dev
```

Open your browser at `http://localhost:5173` (or the port shown in terminal).

### 3. Production Build
```bash
# Build optimized static production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## 📂 Project Architecture

```
prasanna-portfolio/
├── index.html                     # Entry HTML with Google Fonts & meta tags
├── package.json                   # Dependencies (Vue 3, Vite, Lucide)
├── vite.config.js                 # Vite configuration
└── src/
    ├── main.js                    # Vue application bootstrap
    ├── style.css                  # Theme variables, typography & glassmorphism
    ├── App.vue                    # Root component with state & modals
    ├── data/
    │   └── portfolioData.js       # All resume data (experience, skills, projects, certs)
    └── components/
        ├── BaseIcon.vue           # Vector SVG icons (Vue, Flutter, Go, AWS, etc.)
        ├── Navbar.vue             # Sticky glass navbar with theme toggle
        ├── Hero.vue               # Hero section & developer terminal
        ├── StatsBar.vue           # Metrics counters
        ├── AboutSection.vue       # Professional story & personal snapshot
        ├── ExperienceTimeline.vue # Interactive career timeline
        ├── SkillsSection.vue      # Filterable skills matrix
        ├── ProjectsSection.vue    # Project cards & category filters
        ├── ProjectModal.vue       # Architecture & details modal
        ├── EducationCertifications.vue # Degrees & certifications tabs
        ├── ContactSection.vue     # Contact cards & interactive form
        ├── ResumeModal.vue        # Printable ATS resume & download modal
        └── Footer.vue             # Sitemap, social links & back-to-top
```

---

## ✏️ Customization

All personal details, experience bullet points, skills, and projects are centralized in [`src/data/portfolioData.js`](./src/data/portfolioData.js). To update any information, simply edit that file!
