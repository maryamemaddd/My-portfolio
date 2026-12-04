/**
 * PORTFOLIO DATA FILE
 * Single source of truth for all content on Maryam Emad Hamdy's portfolio.
 * You can edit any information here without modifying any React components.
 * 
 * NOTE: Placeholders that you can fill in later are marked with [TODO].
 * Components will automatically hide buttons or sections if fields are empty.
 */

/**
 * @typedef {Object} PipelineStep
 * @property {number} step
 * @property {string} title
 * @property {string} [subtitle]
 * @property {string} description
 *
 * @typedef {Object} ProjectMetric
 * @property {string} value
 * @property {string} label
 *
 * @typedef {Object} PortfolioProject
 * @property {string} id
 * @property {string} title
 * @property {string} shortTitle
 * @property {string} category
 * @property {boolean} featured
 * @property {string} [badge]
 * @property {string} [honorBadge]
 * @property {string} role
 * @property {string} period
 * @property {string} image
 * @property {string} githubUrl
 * @property {string} liveUrl
 * @property {string} description
 * @property {string[]} highlights
 * @property {string[]} technologies
 * @property {string} [pipelineTitle]
 * @property {PipelineStep[]} [pipelineSteps]
 * @property {string} [problem]
 * @property {string} [myContribution]
 * @property {string} [challenges]
 * @property {string} [learnings]
 * @property {string} [results]
 * @property {string} [datasetInfo]
 * @property {string} [architectureNote]
 * @property {Array<string|{image: string, title?: string, caption?: string}>} [gallery]
 * @property {ProjectMetric[]} [metrics]
 */

// Import compressed WebP assets
import genosceneCover from '../assets/projects/analyzer_preview.webp';
import buyoraCover from '../assets/projects/buyora.webp';

export const personalInfo = {
  name: "Maryam Emad Hamdy",
  initials: "ME",
  roleTitles: [
    "AI / ML Engineer",
    "Full-Stack Developer",
    "Computer Science Graduate"
  ],
  tagline: "Computer Science graduate bridging AI/ML engineering and full-stack web development—building intelligent predictive systems and scalable applications with Python, React, and Node.js.",

  // Contact details
  email: "maryamemad.nmh@gmail.com",
  phone: "+201032665038",
  location: "Cairo, Egypt",

  // Social links
  github: "https://github.com/maryamemaddd",
  linkedin: "https://www.linkedin.com/in/maryam-emad-hamdy",

  // CV download path (placed in public folder)
  cvUrl: "/cv.pdf",

  // Profile photo (served static from public/profile.webp for instant LCP preload)
  photo: "/profile.webp",
  photoAlt: "Maryam Emad Hamdy - AI/ML Engineer and Full-Stack Developer",

  // What I'm looking for
  seekingRole: "Open to entry-level roles and internships in AI / Machine Learning or Full-Stack Development where I can build production web applications, develop predictive models, and grow with strong engineering teams.",
};

export const aboutData = {
  summary: `Computer Science graduate (GPA: 3.38/4.00) focused on Artificial Intelligence, Machine Learning, and Full-Stack Web Development. Through the GenoScene graduation project, helped engineer an AI-driven forensic DNA phenotyping platform that earned an A+ grade and placed 4th nationwide among 6,500+ teams at the DIGITOPIA Innovation Competition. Alongside ML modeling, I design and ship end-to-end web applications—including e-commerce and event-ticketing platforms—using Node.js, Express.js, React.js, and MongoDB with JWT security and online payment workflows.`,

  stats: [
    {
      id: "gpa",
      label: "Cumulative GPA",
      value: "3.38",
      numericValue: 3.38,
      isDecimal: true,
      max: "4.00",
      prefix: "",
      suffix: " / 4.00",
      description: "Modern Academy CS & IT"
    },
    {
      id: "rank",
      label: "Nationwide Rank",
      value: "4th Place",
      badge: "Out of 6,500+ Teams Across Egypt",
      numericValue: null,
      prefix: "",
      suffix: "",
      description: "DIGITOPIA Innovation Competition"
    },
    {
      id: "project_grade",
      label: "Graduation Project Grade",
      value: "A+",
      badge: "Forensic DNA AI Platform",
      numericValue: null,
      prefix: "",
      suffix: "",
      description: "GenoScene Phenotyping Platform"
    },
    {
      id: "platforms",
      label: "Full-Scale Systems Built",
      value: "3+",
      numericValue: 3,
      isDecimal: false,
      prefix: "",
      suffix: "+",
      badge: "AI / ML & Full-Stack",
      description: "GenoScene, Buyora & EventOps"
    }
  ],

  languages: [
    {
      name: "Arabic",
      level: "Native",
      proficiencyPercent: 100
    },
    {
      name: "English",
      level: "Professional Working Proficiency",
      proficiencyPercent: 85
    }
  ]
};

export const skillsData = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: ["Python", "Java", "C++", "JavaScript"]
  },
  {
    category: "Artificial Intelligence",
    icon: "Brain",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Evaluation"
    ]
  },
  {
    category: "Libraries & Frameworks",
    icon: "Cpu",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn"
    ]
  },
  {
    category: "Backend & Databases",
    icon: "Server",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQL",
      "MongoDB",
      "Mongoose",
      "Authentication",
      "API Development"
    ]
  },
  {
    category: "Frontend",
    icon: "Layout",
    skills: ["HTML5", "CSS3", "JavaScript (ES5+)", "React", "Bootstrap"]
  },
  {
    category: "Tools",
    icon: "Wrench",
    skills: [
      "Git & GitHub",
      "Jupyter Notebook",
      "Google Colab",
      "VS Code",
      "Antigravity",
      "Postman",
      "Railway",
      "ngrok"
    ]
  },
  {
    category: "AI Tools",
    icon: "Bot",
    skills: [
      "ChatGPT",
      "Claude",
      "Gemini",
      "GitHub Copilot",
      "Grok",
      "NotebookLM",
      "DeepSeek"
    ]
  },
  {
    category: "Office Tools",
    icon: "FileSpreadsheet",
    skills: [
      "Microsoft Excel",
      "Microsoft Word",
      "Microsoft PowerPoint"
    ]
  }
];

/** @type {PortfolioProject[]} */
export const projectsData = [
  {
    id: "genoscene",
    title: "GenoScene — AI-Powered Forensic DNA Phenotyping Platform",
    shortTitle: "GenoScene",
    category: "AI / ML",
    featured: true,
    badge: "Graduation Project | Grade: A+",
    honorBadge: "DIGITOPIA 4th Place Nationwide (MCIT)",
    role: "AI Developer (One of three AI developers)",
    period: "08/2025 – 06/2026",
    image: genosceneCover,
    githubUrl: "https://github.com/maryamemaddd/GenoScene-DNA-Phenotyping-Intelligence-System",
    liveUrl: "",
    description: "Collaborative forensic DNA phenotyping system inferring eye color, hair color, and skin pigmentation from genomic SNP markers alongside AI facial synthesis.",
    highlights: [
      "Engineered by a three-member AI team to infer visible phenotypic traits from genomic SNP markers using feature selection and probability calibration.",
      "Integrates multi-model benchmarking on held-out test sets with generative facial composite reconstruction.",
      "Trained and evaluated multiple machine learning models (SVC, Random Forest, HistGradientBoosting, Logistic Regression, and XGBoost) for predicting visible human traits from SNP data.",
      "Contributed to model comparison and selection, with two final phenotype prediction models selected from the models I trained (including the 98.45% accurate calibrated SVC)."
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "TabNet",
      "Optuna",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn"
    ],
    // Explicit pipeline facts directly from CV
    pipelineSteps: [
      {
        step: 1,
        title: "SNP Data",
        subtitle: "40 Targeted Loci",
        description: "Genomic SNP data ingested across targeted loci."
      },
      {
        step: 2,
        title: "Feature Selection",
        subtitle: "Dosage Encoding",
        description: "High-impact SNP features selected via dosage encoding."
      },
      {
        step: 3,
        title: "Model Training",
        subtitle: "Multi-Model ML",
        description: "ML models trained and calibrated across traits."
      },
      {
        step: 4,
        title: "Model Selection",
        subtitle: "Benchmarking",
        description: "Candidate models benchmarked for top accuracy."
      },
      {
        step: 5,
        title: "Final Models & Face AI",
        subtitle: "Traits & Composite",
        description: "Final models predict traits with facial synthesis."
      }
    ],
    // Optional extensible fields (kept clean and concise like Buyora)
    problem: "",
    myContribution: "",
    challenges: "",
    learnings: "",
    results: "",
    datasetInfo: "",
    architectureNote: "",
    gallery: [],
    metrics: [
      { value: "98.45%", label: "Eye Color Accuracy (Calibrated SVC)" },
      { value: "94.5%", label: "Hair Color Accuracy (Held-Out Test)" },
      { value: "88.4%", label: "Skin Pigmentation Accuracy (Held-Out Test)" },
      { value: "40 SNPs", label: "Validated Forensic Genomic Loci" }
    ]
  },
  {
    id: "buyora",
    title: "Buyora — Full-Stack E-Commerce Web Application",
    shortTitle: "Buyora",
    category: "Full-Stack",
    featured: false,
    badge: "Full-Stack Project | 2026",
    role: "Full-Stack Developer",
    period: "2026",
    image: buyoraCover,
    // [TODO: Add your GitHub repository link once ready; empty will hide the button]
    githubUrl: "",
    // [TODO: Add your Live demo link once ready; empty will hide the button]
    liveUrl: "",
    description: "End-to-end e-commerce platform enabling product discovery, cart and order workflows, role-based access, and Stripe checkout.",
    highlights: [
      "Paired a responsive React.js storefront with a modular Node.js and Express.js REST API backed by MongoDB and Mongoose.",
      "Secured accounts and admin routes using JWT authentication, role-based guards, Joi validation, and centralized error handling.",
      "Implemented catalog management, shopping cart state, order tracking, and online card checkout with Stripe."
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Joi",
      "Stripe",
      "REST APIs"
    ],
    pipelineTitle: "Full-Stack System Architecture Pipeline",
    pipelineSteps: [
      {
        step: 1,
        title: "Frontend Client",
        subtitle: "React.js & State",
        description: "Responsive catalog, search filters, and shopping cart."
      },
      {
        step: 2,
        title: "Backend API",
        subtitle: "Express.js REST",
        description: "Modular REST routes with Joi validation and CORS."
      },
      {
        step: 3,
        title: "Authentication",
        subtitle: "JWT & Bcrypt",
        description: "Secure auth, password hashing, and role guards."
      },
      {
        step: 4,
        title: "Database Models",
        subtitle: "MongoDB & Mongoose",
        description: "Schemas linking users, products, carts, and orders."
      },
      {
        step: 5,
        title: "Payment Processing",
        subtitle: "Stripe Checkout",
        description: "Secure card checkout and order confirmation."
      }
    ],
    // Optional extensible fields (remain hidden while empty)
    problem: "",
    myContribution: "",
    challenges: "",
    learnings: "",
    results: "",
    datasetInfo: "",
    gallery: [],
    architectureNote: "",
    metrics: []
  },
  {
    id: "eventops",
    title: "EventOps — Full-Stack Event Management & Ticketing Platform",
    shortTitle: "EventOps",
    category: "Full-Stack",
    featured: false,
    badge: "Full-Stack Project | 2026",
    role: "Full-Stack Developer",
    period: "2026",
    image: "",
    // [TODO: Add your GitHub repository link once ready; empty will hide the button]
    githubUrl: "",
    // [TODO: Add your Live demo link once ready; empty will hide the button]
    liveUrl: "",
    description: "Multi-role event management and ticketing system featuring dynamic seat selection, QR-code tickets, real-time check-in, and organizer analytics.",
    highlights: [
      "Built a Node.js and Express.js REST backend with MongoDB/Mongoose models and a responsive HTML5, CSS3, Bootstrap, and JavaScript (ES6+) frontend.",
      "Implemented role-based workflows for Admins, Organizers, and Users, covering organizer applications, private invites, and timed seat holds.",
      "Added payment gateway integration, automated email notifications via Nodemailer, live QR check-in, support tickets, and ExcelJS reports."
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JWT",
      "Paymob",
      "QRCode",
      "Nodemailer",
      "ExcelJS",
      "Git"
    ],
    pipelineTitle: "EventOps Ticketing & Operations Pipeline",
    pipelineSteps: [
      {
        step: 1,
        title: "Auth & RBAC",
        subtitle: "JWT & Sessions",
        description: "Verified accounts and participant/organizer/admin roles."
      },
      {
        step: 2,
        title: "Events & Seats",
        subtitle: "Timed Holds",
        description: "Public/private events with 10-minute seat locks."
      },
      {
        step: 3,
        title: "Paymob Checkout",
        subtitle: "HMAC Verified",
        description: "Paymob payment flow with SHA-512 webhooks."
      },
      {
        step: 4,
        title: "QR Ticketing",
        subtitle: "QRCode & Email",
        description: "Automated QR ticket generation and email delivery."
      },
      {
        step: 5,
        title: "Check-in & Reports",
        subtitle: "QR & ExcelJS",
        description: "QR attendance check-in and Excel report exports."
      }
    ],
    // Optional extensible fields (remain hidden while empty)
    problem: "",
    myContribution: "",
    challenges: "",
    learnings: "",
    results: "",
    datasetInfo: "",
    gallery: [],
    architectureNote: "",
    metrics: []
  }
];

export const educationData = {
  degree: "Bachelor's Degree in Computer Science",
  institution: "Modern Academy for Computer Science and Information Technology",
  location: "Cairo, Egypt",
  period: "10/2022 – 06/2026",
  gpa: "3.38 / 4.00",
  coursework: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Analysis & Mining",
    "Natural Language Processing",
    "Image Processing",
    "Linear Algebra",
    "Probability & Statistics",
    "Web Development",
    "Computer Networks",
    "Object-Oriented Programming",
    "Data Structures",
    "Algorithms",
    "Database Systems",
    "Software Engineering"
  ]
};

export const awardsData = [
  {
    title: "4th Place Nationwide",
    event: "DIGITOPIA Innovation Competition",
    issuer: "Ministry of Communications and Information Technology (MCIT)",
    date: "29/11/2025",
    highlight: "Top 4 out of 6,500+ teams across Egypt",
    details: [
      "Achieved 4th place nationwide as part of the GenoScene graduation project team.",
      "Competed among more than 6,500 teams across Egypt.",
      "Presented the AI-based forensic DNA phenotyping platform before technical judges and industry professionals."
    ]
  }
];

export const certificatesData = [
  {
    title: "Backend Fundamentals using Node.js",
    provider: "Information Technology Institute (ITI)",
    period: "2026",
    status: "",
    certUrl: ""
  },
  {
    title: "Web Development with Node.js",
    provider: "IT Gate Academy",
    period: "2026",
    status: "",
    certUrl: ""
  },
  {
    title: "Machine Learning With Python",
    provider: "IT Gate Academy",
    period: "2025",
    status: "",
    certUrl: ""
  },
  {
    title: "Complete Data Science, Machine Learning, Deep Learning, Natural Language Processing Bootcamp",
    provider: "Udemy",
    period: "2025",
    status: "",
    certUrl: ""
  },
  {
    title: "Master Python from Beginner to Advanced",
    provider: "",
    period: "2025",
    status: "",
    certUrl: ""
  }
];

export const navigationLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education & Achievements", href: "#education-achievements" },
  { name: "Contact", href: "#contact" },
];
