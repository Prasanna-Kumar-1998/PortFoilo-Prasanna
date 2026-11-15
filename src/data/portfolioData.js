export const personalInfo = {
  name: "Prasanna Kumar J S",
  role: "Software Developer Executive",
  tagline: "Full Stack & Mobile Developer | Vue.js • Flutter • Golang • FinTech Systems",
  location: "Chennai, Tamil Nadu, India",
  email: "prasannadpt98@gmail.com",
  phone: "+91 9597715630",
  linkedin: "https://linkedin.com/in/prasanna-kumar-j-s",
  github: "https://github.com",
  status: "Serving Notice Period | Available for Immediate / Near-term Hiring",
  summary: `Results-driven Software Developer Executive with around 1.5 years of experience in FinTech and high-performance Trading Application development. Specialized in building scalable web and mobile applications using Vue.js, Flutter, Golang, MariaDB, GORM, and RESTful APIs. 

Proven expertise in designing and integrating end-to-end KYC onboarding workflows with multiple KYC Registration Agencies (KRAs), Aadhaar e-sign, digital stamping, and robust microservices. Backed by 4+ years of prior executive operations experience and a Bachelor's in Computer Science Engineering, combining engineering rigor with disciplined problem-solving and cross-functional leadership.`,
  personalDetails: {
    dob: "11th April 1998",
    maritalStatus: "Single",
    languages: ["English", "Tamil", "Sourashtra"],
    currentLocation: "Chennai, Tamil Nadu"
  }
}

export const stats = [
  { label: "FinTech & Software Experience", value: "1.5+", unit: "Years" },
  { label: "Prior Operations Leadership", value: "4.8", unit: "Years" },
  { label: "Core Technical Stacks", value: "4+", unit: "Stacks" },
  { label: "Certifications & Specializations", value: "8+", unit: "Badges" }
]

export const experienceData = [
  {
    id: "flattrade",
    company: "Flattrade Broking Pvt Ltd",
    location: "Chennai, Tamil Nadu",
    role: "Software Developer Executive",
    period: "Apr 2025 – Present",
    type: "Full-Time",
    isCurrent: true,
    badge: "Current Role (FinTech Trading)",
    description: "Engineering robust, real-time trading interfaces and mission-critical client onboarding infrastructure for web and mobile platforms.",
    highlights: [
      "Engineered and maintained mission-critical trading platforms across web and mobile leveraging Vue.js and Flutter for low-latency market user interactions.",
      "Architected seamless integrations with multiple KYC Registration Agencies (KRAs) as a core part of digital client onboarding pipelines.",
      "Implemented and streamlined digital e-sign, stamping, and automated identity verification workflows, handling asynchronous API payloads and error recoveries.",
      "Developed, optimized, and maintained backend microservices and RESTful APIs using Golang, GORM, and MariaDB for resilient financial data processing.",
      "Collaborated closely with QA and cross-functional teams on debugging, performance profiling, issue resolution, and zero-downtime production maintenance."
    ],
    technologies: ["Vue.js", "Flutter", "Golang", "MariaDB", "GORM", "REST APIs", "KRA Integration", "E-sign & Stamping", "Git"]
  },
  {
    id: "ka-latex",
    company: "KA Prevulcanized Latex Pvt Ltd",
    location: "Tamil Nadu, India",
    role: "Senior Executive in Production",
    period: "4 Years 10 Months",
    type: "Full-Time",
    isCurrent: false,
    badge: "Leadership & Operations",
    description: "Led production management, operational quality assurance, and cross-functional teams prior to transitioning into Computer Science Engineering and Full Stack Software Development.",
    highlights: [
      "Managed production schedules, raw material throughput, and strict process compliance, ensuring superior output quality.",
      "Supervised technical teams and plant workflows, honing deep expertise in time-management, systematic root cause analysis, and operational efficiency.",
      "Channelled exceptional problem-solving and analytical aptitude into successfully pursuing a B.E. in Computer Science Engineering and mastering modern software architecture."
    ],
    technologies: ["Process Engineering", "Team Leadership", "Quality Assurance", "Operations Management", "Root-Cause Analysis"]
  }
]

export const educationData = [
  {
    degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
    institution: "Mepco Schlenk Engineering College",
    location: "Sivakasi, Tamil Nadu",
    period: "2021 – 2024",
    score: "7.25 CGPA",
    details: "Specialized in Core Data Structures, Algorithms, Software Engineering, Database Systems, Computer Networks, and Machine Learning."
  },
  {
    degree: "Diploma in Polymer Technology",
    institution: "Tamilnadu Polytechnic College",
    location: "Madurai, Tamil Nadu",
    period: "2013 – 2016",
    score: "86.0%",
    details: "Graduated with High Distinction, establishing a solid foundation in industrial engineering, precision manufacturing, and process workflows."
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Sourashtra Boys Higher Secondary School",
    location: "Madurai, Tamil Nadu",
    period: "2013",
    score: "86.2%",
    details: "Academic distinction with focus on Mathematics and Science."
  }
]

export const skillsCategories = [
  {
    category: "Frontend Development",
    icon: "code",
    skills: [
      { name: "Vue.js (Vue 3 / Composition API)", level: 90, primary: true },
      { name: "JavaScript (ES6+)", level: 88, primary: true },
      { name: "TypeScript", level: 82, primary: true },
      { name: "HTML5 & CSS3 / SCSS", level: 92, primary: false },
      { name: "Bootstrap & Responsive UI", level: 85, primary: false },
      { name: "State Management & Vite", level: 84, primary: false }
    ]
  },
  {
    category: "Mobile Application",
    icon: "smartphone",
    skills: [
      { name: "Flutter", level: 88, primary: true },
      { name: "Dart", level: 86, primary: true },
      { name: "Cross-Platform UI/UX", level: 85, primary: false },
      { name: "State Management (Provider/Bloc)", level: 80, primary: false },
      { name: "Mobile REST API Integration", level: 88, primary: true }
    ]
  },
  {
    category: "Backend & Programming",
    icon: "server",
    skills: [
      { name: "Golang (Go)", level: 84, primary: true },
      { name: "RESTful API Architecture", level: 88, primary: true },
      { name: "Python", level: 82, primary: false },
      { name: "Java (Core & OOP)", level: 78, primary: false },
      { name: "GORM & Microservices", level: 80, primary: false },
      { name: "MERN / MEAN Stacks", level: 80, primary: false }
    ]
  },
  {
    category: "Databases & Data Management",
    icon: "database",
    skills: [
      { name: "MariaDB", level: 85, primary: true },
      { name: "SQL & Query Optimization", level: 86, primary: true },
      { name: "Oracle DB", level: 75, primary: false },
      { name: "NoSQL & MongoDB", level: 78, primary: false },
      { name: "Database Schema Design", level: 82, primary: false }
    ]
  },
  {
    category: "Cloud, DevOps & Tools",
    icon: "cloud",
    skills: [
      { name: "AWS Cloud (Architect Graduate)", level: 80, primary: true },
      { name: "Docker & Kubernetes Basics", level: 75, primary: false },
      { name: "Git & GitHub Workflow", level: 88, primary: true },
      { name: "Visual Studio & VS Code", level: 90, primary: false },
      { name: "Power BI & Tableau", level: 80, primary: false },
      { name: "Postman & API Testing", level: 88, primary: false }
    ]
  }
]

export const projectsData = [
  {
    id: "flattrade-trading-kyc",
    title: "FinTech Trading & Digital KYC Onboarding Platform",
    subtitle: "Production Enterprise Application at Flattrade Broking",
    category: "fintech",
    badge: "Enterprise Production",
    timeline: "Apr 2025 – Present",
    image: "trading",
    summary: "Production-grade web and mobile trading client onboarding platform built with Vue.js, Flutter, and Golang backend services, featuring complete KRA KYC integrations and automated Aadhaar e-sign/stamping workflows.",
    description: `As part of the core software engineering team at Flattrade Broking, developed and maintained the client onboarding and trading ecosystem. 
The system integrates with multiple national KYC Registration Agencies (KRAs) to verify investor identities in real-time, executing cryptographic digital e-signatures and stamp document rendering.`,
    features: [
      "Real-time KYC verification pipelines with leading Indian KRAs (CVL, NDML, CAMS, Karvy)",
      "Automated e-sign and digital document stamping integration for compliant investor account opening",
      "Unified cross-platform user experience across web (Vue.js) and mobile (Flutter)",
      "High-speed Golang RESTful microservices paired with MariaDB & GORM ORM",
      "Resilient error handling and retry mechanisms for asynchronous regulatory API calls"
    ],
    technologies: ["Vue.js", "Flutter", "Golang", "MariaDB", "GORM", "REST APIs", "KRA Systems", "E-sign / Aadhaar"],
    metrics: "Reduced onboarding drop-offs and accelerated KYC approval speed for active trading clients."
  },
  {
    id: "cyber-threat-ids",
    title: "Auto-Encoder Based Anomaly Detection for Cyber-Threat Monitoring",
    subtitle: "AI/ML Intrusion Detection System (IDS)",
    category: "ai",
    badge: "Academic Research / ML",
    timeline: "2023 – 2024",
    image: "security",
    summary: "State-of-the-art Deep Learning Intrusion Detection System built with stacked autoencoders (SNDAE, SAE, SSDAE) and CTGAN to detect DDoS, Probe, R2L, and U2R attacks on the NSL-KDD-99 dataset.",
    description: `Engineered an advanced anomaly detection pipeline to safeguard enterprise computer networks against sophisticated cyber attacks.
To solve acute class imbalance common in network threat datasets, synthesized realistic attack vectors using a Conditional Tabular Generative Adversarial Network (CTGAN). Coupled ensemble autoencoder models to extract robust non-linear feature representations before final classification.`,
    features: [
      "Trained on benchmark NSL-KDD-99 dataset with custom preprocessing and label encoding",
      "Synthetic data generation via Conditional Tabular GAN (CTGAN) to solve class imbalance",
      "Ensemble autoencoder feature extraction combining SNDAE, SAE, and SSDAE architectures",
      "Dimensionality reduction pipeline prior to multi-classifier training",
      "Benchmarked and evaluated on Random Forest, K-Nearest Neighbors (KNN), and SVM-OVO classifiers"
    ],
    technologies: ["Python", "Google Colab", "Deep Learning", "Autoencoders", "CTGAN", "Scikit-Learn", "SVM", "Random Forest"],
    metrics: "Demonstrated superior detection accuracy and drastically reduced false alarms across scarce attack classes."
  },
  {
    id: "airport-management",
    title: "Airport Details Management System",
    subtitle: "Comprehensive Operations & Passenger Hub",
    category: "fullstack",
    badge: "Full Stack Engineering",
    timeline: "2023",
    image: "airport",
    summary: "Enterprise MEAN Stack portal centralizing flight tracking, staff schedules, passenger feedback, parking reservations, taxi transit bookings, and VIP lounge access.",
    description: `Designed and built an end-to-end airport management hub to streamline operational efficiency for terminal authorities and travelers alike.
Centralized flight departure and arrival tracking, passenger service allocations, and transit management within an integrated full-stack dashboard.`,
    features: [
      "Real-time flight schedule monitoring (departures, arrivals, terminal gates, and status)",
      "Integrated booking portal for long-term parking, airport taxi transit, and lounge access",
      "Role-based access control (RBAC) for airport ground staff, terminal managers, and travelers",
      "Dynamic passenger feedback collection and service rating analytics",
      "Scalable NoSQL schema on MongoDB with Express and Node.js REST endpoints"
    ],
    technologies: ["MongoDB", "Express.js", "AngularJS / Angular", "Node.js", "REST APIs", "Bootstrap"],
    metrics: "Enhanced operational visibility and enabled single-click reservation for airport passenger amenities."
  },
  {
    id: "movie-recommendation",
    title: "Personalized Movie Recommendation Engine",
    subtitle: "Machine Learning & Business Intelligence Dashboard",
    category: "data",
    badge: "Data Science & Analytics",
    timeline: "2023",
    image: "movie",
    summary: "Hybrid recommendation platform combining content-based feature filtering and collaborative filtering with interactive Power BI and Tableau visualization dashboards.",
    description: `Developed an intelligent movie recommendation system that predicts user preference patterns based on historical viewer interactions, ratings, and genre metadata.
Engineered interactive visual reports using Power BI and Tableau to uncover viewership trends, genre affinities, and model prediction behavior.`,
    features: [
      "Hybrid engine combining content-based filtering (metadata, plot keywords, actors) with collaborative filtering",
      "Cosine similarity and matrix factorization to compute preference affinity scores",
      "Relational data pipeline querying SQL databases for fast retrieval of movie catalogs",
      "Interactive analytics dashboards created in Power BI and Tableau for visual insights",
      "Continuous model adaptation based on incremental user rating submissions"
    ],
    technologies: ["Python", "SQL", "Machine Learning", "Power BI", "Tableau", "Pandas", "Scikit-Learn"],
    metrics: "Delivered highly relevant suggestions tailored to individual user taste profiles."
  }
]

export const certificationsData = [
  {
    title: "AWS Cloud Solution Architect",
    issuer: "AWS Academy Graduate",
    category: "Cloud",
    icon: "cloud",
    highlight: "Enterprise Cloud Architecture",
    description: "In-depth cloud architecture, scalable VPC networking, compute (EC2, ECS, Lambda), S3 storage, IAM security, and resilient fault-tolerant multi-tier design."
  },
  {
    title: "HTML5, CSS, Bootstrap, JavaScript, TypeScript & AngularJS",
    issuer: "Infosys Springboard",
    category: "Frontend",
    icon: "code",
    highlight: "Certified Web Professional",
    description: "Comprehensive front-end engineering certification covering modern semantic HTML5, responsive CSS grid/flexbox, advanced JavaScript/TypeScript, and SPA architecture."
  },
  {
    title: "Data Structures & Algorithms Using Python",
    issuer: "Infosys Springboard",
    category: "Computer Science",
    icon: "cpu",
    highlight: "Core Algorithmic Problem Solving",
    description: "Certified in computational complexity, linked lists, trees, graphs, sorting algorithms, dynamic programming, and efficient algorithmic memory optimization."
  },
  {
    title: "DBMS, NoSQL Databases & Software Engineering Agile",
    issuer: "Infosys Springboard",
    category: "Database & Process",
    icon: "database",
    highlight: "Database & Agile Methods",
    description: "Relational database modeling, query optimization, NoSQL document stores, object-oriented programming in Python, and Agile/Scrum software lifecycle."
  },
  {
    title: "JAVA Full Stack Development Training",
    issuer: "QSpiders",
    category: "Backend",
    icon: "server",
    highlight: "Enterprise Java",
    description: "Intensive full-stack software development training covering Java OOP, J2EE, Hibernate, Spring, SQL database integration, and microservices architecture."
  },
  {
    title: "Docker & Kubernetes Masterclass & DevOps Engineering",
    issuer: "DevOps Masterclass",
    category: "DevOps",
    icon: "terminal",
    highlight: "Containerization & Orchestration",
    description: "Container fundamentals, Dockerfile optimization, multi-container compose, Kubernetes pods, deployments, services, ingress, and CI/CD automation."
  },
  {
    title: "Master Class in Full Stack Development & ReactJS",
    issuer: "Tech Masterclass",
    category: "Full Stack",
    icon: "layout",
    highlight: "Full Stack Mastery",
    description: "Modern component-driven application architecture, hooks, state management, REST integration, and production application build tooling."
  },
  {
    title: "Master Class in Cyber Security & AI Bootcamp",
    issuer: "Specialized Masterclass",
    category: "Security & AI",
    icon: "shield",
    highlight: "Information Security & AI",
    description: "Core cybersecurity defense mechanisms, threat landscape analysis, penetration testing concepts, and artificial intelligence foundation principles."
  },
  {
    title: "GitHub for Developers: Managing Code & Projects with Ease",
    issuer: "Developer Bootcamp",
    category: "DevOps",
    icon: "git-branch",
    highlight: "Version Control & GitOps",
    description: "Branching strategies, Git rebase, pull requests, collaborative project boards, merge conflict resolution, and automated GitHub actions."
  }
]
