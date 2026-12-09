/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *
 * Welcome! Edit ONLY this file (`data.js`) to update your entire portfolio.
 * You do NOT need to modify `index.html`, `style.css`, or `script.js` for
 * regular content updates.
 *
 * HOW THIS FILE WORKS:
 * 1. Plain JavaScript object (`portfolioData`) so the site works directly
 *    from your filesystem (`file:///.../index.html`) and on any static host.
 * 2. Empty optional fields are automatically hidden on the page.
 * 3. Empty sections (e.g., `certifications: []` or `achievements: []`) are
 *    automatically hidden from both the page and the navigation bar.
 * 4. URLs are validated for safety: only `http://`, `https://`, `mailto:`,
 *    and local `assets/...` paths are accepted. Leave any URL as `""` until
 *    you are ready to publish it — empty URLs will never render broken buttons.
 *
 * ICON NAMES YOU CAN USE:
 * - Social / Coding: "github", "linkedin", "leetcode", "mail", "hackerrank",
 *   "codechef", "geeksforgeeks", "x", "twitter", "instagram", "medium",
 *   "devto", "youtube", "globe", "code"
 * - Actions / Links: "external-link", "github", "file-text", "video",
 *   "award", "shield-check", "book-open", "eye", "download", "calendar"
 * - Categories / Skills: "code", "layers", "database", "wrench", "terminal",
 *   "cpu", "sparkles", "briefcase", "graduation-cap", "trophy"
 * ============================================================================
 */

const portfolioData = {
  /**
   * --------------------------------------------------------------------------
   * 1. SITE SETTINGS & THEME CONFIGURATION
   * --------------------------------------------------------------------------
   */
  settings: {
    siteTitle: "Sri Ram B | Aspiring Software Developer",
    metaDescription:
      "Portfolio of Sri Ram B — Aspiring Software Developer and B.E. Electrical and Electronics Engineering student passionate about full-stack and backend development.",
    // Open Graph & Twitter/X metadata (falls back to siteTitle, metaDescription, profileImage)
    ogTitle: "Sri Ram B | Aspiring Software Developer",
    ogDescription:
      "Developer portfolio showcasing projects, technical skills, education, training, and coding profiles.",
    ogImage: "assets/profile-photo.jpeg",
    twitterTitle: "Sri Ram B | Aspiring Software Developer",
    twitterDescription:
      "Developer portfolio showcasing projects, technical skills, education, training, and coding profiles.",
    twitterImage: "assets/profile-photo.jpeg",
    // Brand text displayed in the top-left navbar logo
    logoPrimary: "SRI",
    logoAccent: "RAM",
    // Default theme on first visit: "dark" or "light"
    defaultTheme: "dark",
    // Visual effects toggles (automatically reduced/disabled on touch & reduced-motion)
    enableWaves: true,
    enableCursorTrail: true,
    enable3DTilt: true,
    // Footer copyright owner (year is updated automatically in script.js)
    copyrightName: "Sri Ram B",
    footerTagline:
      "Designed and developed with modern web technologies, with a focus on simplicity, performance, and usability."
  },

  /**
   * --------------------------------------------------------------------------
   * 2. SECTION VISIBILITY & NAVIGATION SETTINGS
   * --------------------------------------------------------------------------
   * Set `enabled: false` on any section to hide it completely (both from the
   * page and from the navigation bar), even if it contains data.
   * Sections with empty arrays are ALSO automatically hidden.
   */
  navigation: {
    showScrollProgress: true,
    showBackToTop: true,
    sections: {
      hero: { label: "Home", enabled: true },
      about: { label: "About", enabled: true },
      skills: { label: "Skills", enabled: true },
      projects: { label: "Projects", enabled: true },
      training: { label: "Training", enabled: true },
      certifications: { label: "Certifications", enabled: true },
      achievements: { label: "Achievements", enabled: true },
      education: { label: "Education", enabled: true },
      learning: { label: "Learning", enabled: true },
      contact: { label: "Contact", enabled: true }
    }
  },

  /**
   * --------------------------------------------------------------------------
   * 3. HERO / PERSONAL PROFILE
   * --------------------------------------------------------------------------
   * - Update `profileImage` by placing a photo in `assets/` and setting its path.
   * - Paste your resume link (e.g., Google Drive / PDF in `assets/resume.pdf`)
   *   into `resumeUrl`. While empty (`""`), the Resume button stays hidden.
   */
  profile: {
    name: "Sri Ram B",
    headline: "Aspiring Software Developer",
    greeting: "Hello, I'm",
    // Roles cycled by the typing animation in the hero section
    roles: [
      "Aspiring Software Developer",
      "Full-Stack Development Learner",
      "Backend Development Enthusiast",
      "Problem Solver"
    ],
    shortIntro:
      "Undergraduate **B.E. Electrical and Electronics Engineering** student at ==Bannari Amman Institute of Technology==, building practical ==full-stack and backend== software projects step by step.",
    typingPrefix: ">",
    viewProjectsLabel: "View Projects",
    contactButtonLabel: "Contact Me",
    profileImage: "assets/profile-photo.jpeg",
    profileImageAlt: "Portrait of Sri Ram B",
    // ADD YOUR RESUME URL OR LOCAL PATH HERE (e.g. "assets/Sri_Ram_B_Resume.pdf")
    resumeUrl: "",
    resumeLabel: "View Resume",
    // Primary email used for the contact form mailto draft and contact display
    email: "rsbb7703@gmail.com",
    location: "Tamil Nadu, India",
    // Optional current availability badge in Hero (leave "" to hide)
    statusBadge: "Open to Learning & Collaboration"
  },

  /**
   * --------------------------------------------------------------------------
   * 4. ABOUT ME SECTION
   * --------------------------------------------------------------------------
   */
  about: {
    eyebrow: "Introduction",
    sectionTitle: "About",
    sectionTitleAccent: "Me",
    subtitle: "Background, academic foundation, and technical focus",
    interestsLabel: "Focus & Interests",
    paragraphs: [
      "I am **Sri Ram B**, an undergraduate student pursuing a **B.E. in Electrical and Electronics Engineering** at ==Bannari Amman Institute of Technology== (Expected Graduation: 2028).",
      "Alongside my core engineering studies, I actively learn and build software applications with a strong focus on ==software development==, ==backend systems==, and ==full-stack web development==.",
      "I enjoy turning ideas into **practical, maintainable projects** while strengthening my foundation in ==programming, databases, and structured problem-solving==."
    ],
    // Concise factual summary cards shown beside the introduction
    highlights: [
      {
        label: "Degree",
        value: "B.E. Electrical and Electronics Engineering",
        icon: "graduation-cap"
      },
      {
        label: "Institution",
        value: "Bannari Amman Institute of Technology",
        icon: "map-pin"
      },
      {
        label: "Primary Focus",
        value: "Backend & Full-Stack Development",
        icon: "code"
      },
      {
        label: "Approach",
        value: "Practical Projects & Problem-Solving",
        icon: "terminal"
      }
    ],
    // Focus areas displayed as clean tags under the bio
    interests: [
      "Software Development",
      "Backend Development",
      "Full-Stack Development",
      "Practical Project Development",
      "Programming & Problem-Solving"
    ]
  },

  /**
   * --------------------------------------------------------------------------
   * 5. SOCIAL MEDIA & CODING PROFILES (SINGLE SOURCE OF TRUTH)
   * --------------------------------------------------------------------------
   * Used consistently across Hero, Contact section, and Footer.
   * Only entries with a valid `url` are rendered.
   *
   * To add a new platform (HackerRank, CodeChef, GeeksforGeeks, X, Instagram,
   * Medium, Dev.to, YouTube, etc.), copy one of the template objects below.
   */
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/sriram230107",
      icon: "github",
      handle: "@sriram230107",
      description: "Source code, repositories, and ongoing projects",
      showInHero: true
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/sri-ram-b-0a7749311/",
      icon: "linkedin",
      handle: "Sri Ram B",
      description: "Academic profile, training updates, and connections",
      showInHero: true
    },
    {
      platform: "LeetCode",
      url: "https://leetcode.com/u/JBJXOJ0lpW/",
      icon: "leetcode",
      handle: "JBJXOJ0lpW",
      description: "Data structures, algorithms, and problem-solving practice",
      showInHero: true
    },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/sr__sri_ram?bqrl=czRsb2Vsc2k1cW5h",
      icon: "instagram",
      handle: "@sr__sri_ram",
      description: "Primary social contact for quick messages and updates",
      showInHero: true
    },
    {
      platform: "Email",
      // ADD YOUR EMAIL HERE if you change it (keep mailto: prefix)
      url: "mailto:rsbb7703@gmail.com",
      icon: "mail",
      handle: "rsbb7703@gmail.com",
      description: "Opens your email application for direct correspondence",
      showInHero: true
    }
    // --- OPTIONAL PLATFORMS (Fill in a URL to display automatically) ---
    // {
    //   platform: "HackerRank",
    //   url: "",
    //   icon: "hackerrank",
    //   handle: "",
    //   description: "Coding challenges and problem-solving profile",
    //   showInHero: false
    // },
    // {
    //   platform: "CodeChef",
    //   url: "",
    //   icon: "codechef",
    //   handle: "",
    //   description: "Competitive programming profile",
    //   showInHero: false
    // },
    // {
    //   platform: "GeeksforGeeks",
    //   url: "",
    //   icon: "geeksforgeeks",
    //   handle: "",
    //   description: "DSA practice and coding profile",
    //   showInHero: false
    // },
    // {
    //   platform: "X (Twitter)",
    //   url: "",
    //   icon: "x",
    //   handle: "",
    //   description: "Developer updates and notes",
    //   showInHero: false
    // },
    // {
    //   platform: "Dev.to",
    //   url: "",
    //   icon: "devto",
    //   handle: "",
    //   description: "Technical articles and learning logs",
    //   showInHero: false
    // }
  ],

  /**
   * --------------------------------------------------------------------------
   * 6. TECHNICAL SKILLS
   * --------------------------------------------------------------------------
   * Organized by category. No fake proficiency percentages.
   */
  skillsSection: {
    eyebrow: "Capabilities",
    sectionTitle: "Technical",
    sectionTitleAccent: "Skills",
    subtitle: "Technologies, languages, and tools I work with across projects."
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "code",
      description: "Core languages used for problem-solving and application logic",
      items: [
        { name: "C", icon: "terminal" },
        { name: "Java", icon: "code" },
        { name: "Python", icon: "code" }
      ]
    },
    {
      category: "Frontend Development",
      icon: "layers",
      description: "Building responsive, accessible user interfaces for the web",
      items: [
        { name: "HTML", icon: "code" },
        { name: "CSS", icon: "layers" },
        { name: "JavaScript", icon: "code" },
        { name: "TypeScript", icon: "code" }
      ]
    },
    {
      category: "Backend and Database",
      icon: "database",
      description: "Server-side frameworks, APIs, and relational data storage",
      items: [
        { name: "Flask", icon: "terminal" },
        { name: "Node.js", icon: "cpu" },
        { name: "Express", icon: "terminal" },
        { name: "SQLite", icon: "database" },
        { name: "PostgreSQL", icon: "database" }
      ]
    },
    {
      category: "Tools and Platforms",
      icon: "wrench",
      description: "Version control, development environments, and design tools",
      items: [
        { name: "Git", icon: "git-branch" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "terminal" },
        { name: "Figma", icon: "layers" },
        { name: "Canva", icon: "sparkles" }
      ]
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * 7. PROJECTS & FILTER CATEGORIES
   * --------------------------------------------------------------------------
   * - Configure filter tabs in `projectCategories`.
   * - Add/edit projects inside `projects`.
   * - Leave `image: ""` to show a clean gradient + initials placeholder.
   * - Paste URLs into `links` (e.g., Live Demo, GitHub, Documentation, Video).
   *   Buttons only appear when `url` is non-empty and valid.
   */
  projectsSection: {
    eyebrow: "Selected Work",
    sectionTitle: "Featured",
    sectionTitleAccent: "Projects",
    subtitle:
      "Practical software applications built to solve real problems and deepen engineering skills.",
    allCategoryLabel: "All Projects",
    searchPlaceholder: "Search projects or tech...",
    emptyStateMessage: "No projects match the current filter or search query.",
    resetFiltersLabel: "Reset Filters",
    viewDetailsLabel: "View Details",
    galleryHintLabel: "View Screenshots",
    modalHighlightsLabel: "Key Highlights",
    modalTechnologiesLabel: "Technologies",
    modalResourcesLabel: "Project Links"
  },

  projectCategories: ["All Projects", "Full Stack", "Backend", "Frontend"],

  projects: [
    {
      id: "gide-learning-platform",
      name: "GIDE – Full-Stack Learning Platform",
      bannerLabel: "GIDE",
      category: "Full Stack",
      // Optional status badge (e.g., "Completed", "In Progress", or "" to hide)
      status: "In Development",
      shortDescription:
        "A full-stack learning platform focused on providing an interactive learning experience and managing learner activities. Designed with a structured TypeScript codebase and relational PostgreSQL persistence for organizing learning workflows.",
      // Expanded details shown in the "View Details" modal
      detailedDescription:
        "GIDE is a full-stack web application built to structure interactive learning flows and track learner activities. It emphasizes clear data modeling with PostgreSQL and type-safe application development with TypeScript, keeping the architecture modular as features are iteratively developed.",
      features: [
        "Interactive learning activity management and structured user flows",
        "Type-safe application logic built with TypeScript",
        "Relational data modeling and storage backed by PostgreSQL"
      ],
      technologies: ["TypeScript", "PostgreSQL"],
      // Place cover image in `assets/project-images/` or leave "" for the styled banner
      image: "",
      // Add screenshots to enable clicking the project banner or title to open the gallery.
      // Supports strings ("assets/project-images/gide-1.png") or objects:
      // { src: "assets/project-images/gide-1.png", caption: "Dashboard overview" }
      screenshots: [],
      links: [
        { label: "Live Demo", url: "", icon: "external-link" }, // PASTE DEPLOYMENT URL HERE
        { label: "GitHub Repository", url: "", icon: "github" }, // PASTE GITHUB REPO URL HERE
        { label: "Documentation", url: "", icon: "file-text" }
      ]
    },
    {
      id: "ehr-clinical-portal",
      name: "Electronic Health Record (EHR) Clinical Portal with Automated ICD Coding Assist",
      bannerLabel: "EHR",
      category: "Full Stack",
      status: "",
      shortDescription:
        "A web-based clinical portal designed to manage patient records and clinical workflows. Includes text-similarity-based ICD code suggestions using TF-IDF and cosine similarity to assist clinical documentation.",
      detailedDescription:
        "This clinical portal centralizes patient record management and day-to-day clinical workflows using a Python and Flask backend backed by SQLite, paired with a responsive Bootstrap interface. To support faster medical coding lookups during documentation, it provides text-similarity-based ICD code suggestions computed with TF-IDF vectorization and cosine similarity.",
      features: [
        "Patient record storage and clinical workflow organization",
        "Text-similarity-based ICD code suggestion engine using TF-IDF and cosine similarity",
        "Lightweight SQLite persistence with Flask server-side routing",
        "Responsive multi-screen interface built with Bootstrap"
      ],
      technologies: ["Python", "Flask", "SQLite", "Bootstrap", "TF-IDF", "Cosine Similarity"],
      image: "",
      screenshots: [],
      links: [
        { label: "Live Demo", url: "", icon: "external-link" }, // PASTE DEPLOYMENT URL HERE
        { label: "GitHub Repository", url: "", icon: "github" }, // PASTE GITHUB REPO URL HERE
        { label: "Demo Video", url: "", icon: "video" }
      ]
    },
    {
      id: "enterprise-workforce-portal",
      name: "Role-Based Enterprise Workforce and Task Management Portal",
      bannerLabel: "TASK MANAGER",
      category: "Full Stack",
      status: "",
      shortDescription:
        "A role-based enterprise portal designed to organize workforce activities and task management.",
      detailedDescription: "",
      // Add verified features, technology tags, screenshots, and links here when ready
      features: [],
      technologies: [],
      image: "",
      screenshots: [],
      links: [
        { label: "Live Demo", url: "", icon: "external-link" }, // PASTE DEPLOYMENT URL HERE
        { label: "GitHub Repository", url: "", icon: "github" }, // PASTE GITHUB REPO URL HERE
        { label: "Documentation", url: "", icon: "file-text" }
      ]
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * 8. TRAINING & EXPERIENCE
   * --------------------------------------------------------------------------
   * Section hides automatically if this array is empty (`[]`).
   * Fill in `organization`, `date`, and certificate URL when available.
   */
  trainingSection: {
    eyebrow: "Practical Learning",
    sectionTitle: "Training &",
    sectionTitleAccent: "Experience",
    subtitle: "Structured technical training programs and hands-on learning milestones."
  },

  training: [
    {
      title: "30-Day Java Training Program",
      // ADD ORGANIZATION / TRAINER NAME HERE
      organization: "",
      duration: "30 Days",
      // ADD COMPLETION DATE HERE (e.g., "June 2025")
      date: "",
      description:
        "Completed a 30-day structured Java training program focused on strengthening core Java programming fundamentals and problem-solving practice.",
      skills: ["Java"],
      // ADD CERTIFICATE OR TRAINING PROVIDER URLS HERE
      links: [
        { label: "Certificate", url: "", icon: "award" },
        { label: "Training Provider", url: "", icon: "external-link" }
      ]
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * 9. CERTIFICATIONS
   * --------------------------------------------------------------------------
   * Starts empty — the entire section is hidden automatically until you add
   * verified certificates below.
   *
   * Example entry:
   * {
   *   title: "Python Basics Certification",
   *   issuer: "Coursera / HackerRank",
   *   date: "March 2026",
   *   category: "Programming",
   *   credentialId: "ABC-123456",
   *   image: "assets/certificates/python-cert.jpg",
   *   links: [
   *     { label: "View Certificate", url: "https://...", icon: "award" },
   *     { label: "Verify Credential", url: "https://...", icon: "shield-check" }
   *   ]
   * }
   */
  certificationsSection: {
    eyebrow: "Credentials",
    sectionTitle: "Verified",
    sectionTitleAccent: "Certifications",
    subtitle: "Completed courses and verified technical credentials.",
    allFilterLabel: "All",
    previewHintLabel: "Preview"
  },

  certifications: [],

  /**
   * --------------------------------------------------------------------------
   * 10. COMPETITIONS & ACHIEVEMENTS
   * --------------------------------------------------------------------------
   * Starts empty — the entire section is hidden automatically until you add
   * verified competitions, hackathons, or achievements below.
   *
   * Example entry:
   * {
   *   title: "Smart India Hackathon — Internal Round",
   *   organizer: "Bannari Amman Institute of Technology",
   *   date: "September 2025",
   *   result: "Shortlisted Team",
   *   description: "Developed a prototype addressing ...",
   *   image: "",
   *   links: [
   *     { label: "Visit Event", url: "https://...", icon: "external-link" },
   *     { label: "View Results", url: "https://...", icon: "trophy" }
   *   ]
   * }
   */
  achievementsSection: {
    eyebrow: "Recognition",
    sectionTitle: "Competitions &",
    sectionTitleAccent: "Achievements",
    subtitle: "Hackathons, coding contests, and verified academic accomplishments."
  },

  achievements: [],

  /**
   * --------------------------------------------------------------------------
   * 11. EDUCATION
   * --------------------------------------------------------------------------
   * Supports optional fields: `institutionUrl`, `duration`, `location`,
   * `details`, and `links`.
   */
  educationSection: {
    eyebrow: "Academic Background",
    sectionTitle: "My",
    sectionTitleAccent: "Education",
    subtitle: "Formal academic qualifications and ongoing undergraduate studies."
  },

  education: [
    {
      degree: "B.E. Electrical and Electronics Engineering",
      institution: "Bannari Amman Institute of Technology",
      institutionUrl: "", // Optional: e.g. "https://www.bitsathy.ac.in/"
      duration: "Expected Graduation: 2028",
      grade: "CGPA: 7.74 (through 5th semester)",
      location: "Sathyamangalam, Tamil Nadu",
      details:
        "Pursuing undergraduate engineering studies while building software development, backend, and full-stack programming skills through practical projects.",
      links: []
    },
    {
      // Preserved from your original portfolio — edit or remove anytime
      degree: "Higher Secondary Education (HSE)",
      institution: "Cambridge Matric Higher Secondary School, Panthampalayam",
      institutionUrl: "",
      duration: "Completed 2024",
      grade: "Percentage: 89.8%",
      location: "Panthampalayam, Tamil Nadu",
      details: "",
      links: []
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * 12. CURRENTLY LEARNING
   * --------------------------------------------------------------------------
   * No fake completion percentages — just honest focus topics.
   */
  learningSection: {
    eyebrow: "Continuous Growth",
    sectionTitle: "Currently",
    sectionTitleAccent: "Learning",
    subtitle: "Core engineering topics and workflows I am actively practicing right now."
  },

  currentlyLearning: [
    {
      topic: "Linux Fundamentals",
      category: "Systems & CLI",
      description: "Command-line navigation, file permissions, processes, and shell workflows.",
      icon: "terminal"
    },
    {
      topic: "Backend Development",
      category: "Server & APIs",
      description: "RESTful API design, authentication patterns, and relational database modeling.",
      icon: "database"
    },
    {
      topic: "Data Structures and Algorithms",
      category: "Problem Solving",
      description: "Core data structures, algorithmic thinking, and consistent coding practice.",
      icon: "cpu"
    },
    {
      topic: "Git and GitHub Workflows",
      category: "Version Control",
      description: "Branching, pull requests, clean commit histories, and collaborative workflows.",
      icon: "git-branch"
    }
  ],

  /**
   * --------------------------------------------------------------------------
   * 13. CUSTOM SECTIONS (EXTENSIBLE ARCHITECTURE)
   * --------------------------------------------------------------------------
   * Add any brand-new section (Workshops, Open Source, Publications, Volunteering,
   * Coding Profiles, etc.) purely from `data.js` — no HTML/CSS/JS changes needed.
   *
   * Supported `layout` values:
   * - "cards"    -> Responsive card grid with optional images, badges, tags, links
   * - "timeline" -> Vertical timeline layout for chronological items
   * - "list"     -> Clean structured rows with metadata and action links
   * - "tags"     -> Compact pill/tag grid with optional links
   *
   * Note: Unknown `layout` names automatically fall back to "cards" with a
   * console warning. Raw HTML is never parsed from `data.js`.
   *
   * Example custom section:
   * {
   *   id: "workshops",
   *   title: "Workshops & Seminars",
   *   description: "Hands-on technical sessions attended.",
   *   enabled: true,
   *   showInNav: true,
   *   layout: "timeline", // "cards" | "timeline" | "list" | "tags"
   *   items: [
   *     {
   *       title: "Backend APIs Workshop",
   *       subtitle: "College Tech Club",
   *       date: "2026",
   *       badge: "Workshop",
   *       description: "Built a sample REST API with Flask and SQLite.",
   *       image: "",
   *       tags: ["Python", "Flask"],
   *       links: [{ label: "Notes", url: "https://...", icon: "file-text" }]
   *     }
   *   ]
   * }
   */
  customSections: [],

  /**
   * --------------------------------------------------------------------------
   * 14. CONTACT SECTION TEXT
   * --------------------------------------------------------------------------
   */
  contact: {
    eyebrow: "Contact",
    sectionTitle: "Get In",
    sectionTitleAccent: "Touch",
    subtitle: "Have a question, project idea, or opportunity to discuss? Reach out directly.",
    connectHeading: "Profiles & Links",
    connectDescription:
      "Connect with me across my developer profiles or reach out directly.",
    directHeading: "Let's Connect",
    directDescription:
      "Feel free to message me on Instagram for a quick conversation, or reach out via email.",
    primaryInstagramLabel: "Connect on Instagram",
    secondaryEmailLabel: "Send an Email",
    copyEmailLabel: "Copy Email",
    copiedEmailLabel: "Copied!",
    emailClientNote:
      "Selecting the email link opens your device's configured email application."
  }
};
