# Sri Ram B — Developer Portfolio

A modern, responsive, lightweight personal developer portfolio built with **HTML5, CSS3, and Vanilla JavaScript**, where **100% of portfolio content is managed from a single file: [`data.js`](data.js)**.

You never need to edit `index.html`, `style.css`, or `script.js` to add projects, paste deployment URLs, upload certificates, add achievements, update social links, or create brand-new sections.

---

## Project Structure

```text
My_Portfolio/
│
├── index.html                 # Semantic HTML5 shell (no hardcoded portfolio content)
├── style.css                  # Design system, dark/light themes, responsive layouts
├── script.js                  # Data validator, safe DOM renderer, SVG icons & animations
├── data.js                    # SINGLE SOURCE OF TRUTH — edit all content here
├── README.md                  # This maintenance guide
│
├── assets/
│   ├── profile-photo.jpeg     # Your profile photograph
│   ├── project-images/        # Project screenshots
│   ├── certificates/          # Certificate images
│   └── icons/                 # Custom static assets if needed
│
└── old-portfolio/             # Backup of your original portfolio files
```

---

## 1. How to Run the Portfolio Locally

### Option A: Open directly in a browser (zero setup)
Because `data.js` is a plain script (no ES modules, no `fetch`), simply double-click `index.html` or open it directly via `file:///.../index.html` in Chrome, Edge, or Firefox.

### Option B: Run a local static server (recommended for testing)
Using Python (pre-installed on most systems):

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

---

## 2. How to Edit Personal Information, Section Text & SEO Metadata

Open `data.js` and edit `settings`, `profile`, `about`, `contact`, or any section configuration object (`skillsSection`, `projectsSection`, `trainingSection`, `certificationsSection`, `achievementsSection`, `educationSection`, `learningSection`).

All visible headings, subtitles, search placeholders, button labels, and page `<title>` / Open Graph / Twitter card metadata are read directly from `data.js` at load time:

```javascript
settings: {
  siteTitle: "Sri Ram B | Aspiring Software Developer",
  metaDescription: "Portfolio of Sri Ram B...",
  ogTitle: "Sri Ram B | Aspiring Software Developer",
  ogDescription: "Developer portfolio showcasing projects...",
  ogImage: "assets/profile-photo.jpeg",
  twitterTitle: "Sri Ram B | Aspiring Software Developer",
  twitterDescription: "Developer portfolio showcasing projects...",
  twitterImage: "assets/profile-photo.jpeg"
},

profile: {
  name: "Sri Ram B",
  headline: "Aspiring Software Developer",
  greeting: "Hello, I'm",
  roles: [
    "Aspiring Software Developer",
    "Full-Stack Development Learner",
    "Backend Development Enthusiast",
    "Problem Solver"
  ],
  shortIntro: "Your short hero bio here...",
  viewProjectsLabel: "View Projects",
  contactButtonLabel: "Contact Me",
  email: "rsbb7703@gmail.com",
  statusBadge: "Open to Learning & Collaboration"
}
```

To customize any section's heading, eyebrow, subtitle, or UI labels (for example, `projectsSection` or `contact`):

```javascript
projectsSection: {
  eyebrow: "Selected Work",
  sectionTitle: "Featured",
  sectionTitleAccent: "Projects",
  subtitle: "Practical software applications...",
  searchPlaceholder: "Search projects or tech...",
  viewDetailsLabel: "View Details"
}
```

---

## 3. How to Update Social Media & Coding Profiles

Edit the `socialLinks` array in `data.js`. The Hero, Contact section, and Footer all read from this single list. Any entry with an empty `url: ""` is automatically hidden.

```javascript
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
    platform: "HackerRank",
    url: "https://www.hackerrank.com/profile/your-handle",
    icon: "hackerrank",
    handle: "@your-handle",
    description: "Coding challenges and problem-solving profile",
    showInHero: true
  }
]
```

Supported built-in icon names: `github`, `linkedin`, `leetcode`, `mail`, `hackerrank`, `codechef`, `geeksforgeeks`, `x`, `twitter`, `instagram`, `medium`, `devto`, `youtube`, `globe`, `code`.

---

## 4. How to Add a New Project

Add an object to the `projects` array in `data.js`:

```javascript
{
  id: "my-new-project",
  name: "My New Project",
  bannerLabel: "MY PROJECT", // Shown in banner when `image` is empty (falls back to `name`)
  category: "Backend", // Matches filter tabs in projectCategories
  status: "Completed", // Optional badge, leave "" to hide
  shortDescription: "2–4 concise sentences explaining what the project does.",
  detailedDescription: "Longer explanation displayed inside the View Details modal.",
  features: [
    "Key feature 1",
    "Key feature 2"
  ],
  technologies: ["Python", "Flask", "PostgreSQL"],
  image: "",
  screenshots: [],
  links: [
    { label: "Live Demo", url: "", icon: "external-link" },
    { label: "GitHub Repository", url: "", icon: "github" },
    { label: "Documentation", url: "", icon: "file-text" }
  ]
}
```

You can also customize filter tabs in `projectCategories`:

```javascript
projectCategories: ["All Projects", "Full Stack", "Backend", "Frontend"],
```

---

## 5. How to Add a Project Deployment URL

Find the project inside `projects` in `data.js` and paste your live URL into its `Live Demo` link object:

```javascript
links: [
  { label: "Live Demo", url: "https://your-app.onrender.com", icon: "external-link" },
  { label: "GitHub Repository", url: "", icon: "github" }
]
```

The **Live Demo** button appears automatically as soon as `url` is a valid `http://` or `https://` URL.

---

## 6. How to Add GitHub Repository Links

Paste your repository URL into the `GitHub Repository` entry inside that project's `links` array:

```javascript
{ label: "GitHub Repository", url: "https://github.com/sriram230107/your-repo", icon: "github" }
```

---

## 7. How to Add Project Screenshots (Interactive Gallery)

1. Save your screenshots inside `assets/project-images/` (for example, `assets/project-images/gide-1.png`).
2. Add them to `screenshots` (and optionally `image`) in `data.js`. You can use plain path strings or objects with captions:

```javascript
image: "assets/project-images/gide-home.png",
screenshots: [
  { src: "assets/project-images/gide-home.png", caption: "Learner dashboard" },
  { src: "assets/project-images/gide-activity.png", caption: "Activity tracking flow" }
],
```

- When at least one valid screenshot is configured, clicking the project's banner or title opens an interactive screenshot gallery modal (with Next/Previous buttons, thumbnails, Escape, Left/Right arrow keys, and focus trapping).
- While `screenshots` and `image` are empty (`""` / `[]`), the card displays the styled `bannerLabel` banner (`GIDE`, `EHR`, `TASK MANAGER`, etc.) and neither the banner nor title appears clickable.

---

## 7b. Emphasis Formatting, Effect Toggles & Contact Setup

### Safe Inline Emphasis Syntax
In `profile.shortIntro`, `about.paragraphs`, project descriptions, and section descriptions in `data.js`, you can emphasize phrases without writing HTML:
- `**bold phrase**` renders as bold (`<strong>`)
- `==highlighted phrase==` renders with the blue accent highlight (`<mark class="text-highlight">`)

All text is still rendered safely using `textContent` (raw HTML tags are never parsed).

### Visual Effect Toggles
Inside `settings` in `data.js`, you can enable or disable visual effects:
```javascript
enableWaves: true,       // Full-page ambient fog mist & subtle pointer-responsive flow
enableCursorTrail: true, // Short fluid thread trail behind native mouse pointer
enable3DTilt: true       // Subtle 3D tilt on desktop profile photo & project cards
```
All pointer/trail effects are automatically disabled on touch devices, small screens, and when `prefers-reduced-motion: reduce` is active.

### Contact Presentation & `mailto:` Behavior
The Contact section and Hero top area read directly from `profile.email`, `socialLinks`, and `contact` in `data.js`, highlighting Instagram as the primary social contact option alongside `mailto:` and Copy Email actions.
- Selecting a `mailto:` email link hands off to the visitor's configured email application (or webmail handler if their browser maps `mailto:` to Gmail/Outlook web).

---

## 8. How to Add Certificates and Verification URLs

1. Optionally save certificate images in `assets/certificates/`.
2. Add entries to the `certifications` array in `data.js`:

```javascript
certifications: [
  {
    title: "Java Programming Fundamentals",
    issuer: "Issuing Organization",
    date: "July 2026",
    category: "Programming",
    credentialId: "CERT-12345",
    image: "assets/certificates/java-cert.jpg",
    links: [
      { label: "View Certificate", url: "https://example.com/cert", icon: "award" },
      { label: "Verify Credential", url: "https://example.com/verify/12345", icon: "shield-check" }
    ]
  }
]
```

When `certifications` is empty (`[]`), the entire section and its navigation link are hidden automatically. Clicking a certificate image opens a larger preview lightbox.

---

## 9. How to Add Competitions and Achievements

Add entries to `achievements` in `data.js`:

```javascript
achievements: [
  {
    title: "Annual Coding Hackathon",
    organizer: "College Tech Club",
    date: "October 2026",
    result: "Finalist",
    description: "Built a working prototype within 24 hours.",
    image: "",
    links: [
      { label: "Visit Event", url: "https://example.com/event", icon: "external-link" },
      { label: "View Results", url: "https://example.com/results", icon: "trophy" }
    ]
  }
]
```

When `achievements` is empty (`[]`), the section stays hidden automatically.

---

## 10. How to Add a New Custom Section (and Choose Its Layout)

Add an object to `customSections` in `data.js`. Choose one of the four built-in safe layouts:

- `"cards"` — Responsive card grid
- `"timeline"` — Vertical timeline
- `"list"` — Structured horizontal rows with action buttons
- `"tags"` — Compact pill/tag cluster

```javascript
customSections: [
  {
    id: "workshops",
    title: "Technical Workshops",
    eyebrow: "Hands-On Sessions",
    description: "Workshops and technical bootcamps attended.",
    enabled: true,
    showInNav: true,
    layout: "timeline", // "cards" | "timeline" | "list" | "tags"
    items: [
      {
        title: "REST API Development Workshop",
        subtitle: "Developer Student Club",
        date: "August 2026",
        badge: "Workshop",
        description: "Built and tested REST endpoints using Flask and SQLite.",
        image: "",
        tags: ["Python", "Flask", "REST"],
        links: [
          { label: "Event Details", url: "https://example.com/workshop", icon: "external-link" }
        ]
      }
    ]
  }
]
```

The new section automatically renders on the page and appears in both desktop and mobile navigation.

---

## 11. How to Enable or Disable Sections

In `data.js`, set `enabled: false` under `navigation.sections`:

```javascript
navigation: {
  sections: {
    training: { label: "Training", enabled: false },
    learning: { label: "Learning", enabled: true }
  }
}
```

Disabled sections (and empty sections like `certifications: []`) are automatically hidden from both the page and the navigation bar.

---

## 12. How to Update the Profile Photograph

1. Place your new photo inside `assets/` (for example, `assets/profile-photo.jpeg`).
2. Update `profile.profileImage` in `data.js`:

```javascript
profileImage: "assets/profile-photo.jpeg",
profileImageAlt: "Portrait of Sri Ram B",
```

---

## 13. How to Configure a Resume Link

1. Either upload your resume to Google Drive / cloud storage (get a public `https://` link) **or** place a PDF at `assets/Sri_Ram_B_Resume.pdf`.
2. Set `profile.resumeUrl` in `data.js`:

```javascript
resumeUrl: "https://drive.google.com/file/d/YOUR_FILE_ID/view",
resumeLabel: "View Resume",
```

While `resumeUrl` is `""`, the Resume button remains hidden.

---

## 14. How to Deploy as a Static Website (and Backup / SEO Notes)

This project requires zero build tools (`npm`, Webpack, React, etc.). You can deploy the folder directly to any static host:

- **GitHub Pages:** Push the repository to GitHub, open **Settings → Pages**, and select your branch root (`/`).
- **Netlify:** Drag and drop the production files (`index.html`, `style.css`, `script.js`, `data.js`, `assets/`) into Netlify Drop, or connect your GitHub repository with an empty build command and publish directory `.`.
- **Vercel / Cloudflare Pages:** Connect the repository as a static site (no build command needed, output directory `.`).

### Important: Excluding Backups from Deployment
`.gitignore` excludes `old-portfolio/`, `updated_portfolio.zip`, and `*.zip` from Git-based deployments. If you deploy manually by dragging and dropping a folder (for example, Netlify Drop), **do not include `old-portfolio/` or `.zip` archives** in the uploaded directory so backup files are never publicly accessible.

### Important: Social Link Preview (Open Graph / Twitter) Metadata Limitation
`script.js` updates `<title>`, `description`, `og:*`, and `twitter:*` tags dynamically from `data.js` when a browser loads the page. However, social-media link preview crawlers (Facebook, LinkedIn, WhatsApp, X) usually read only the raw HTML in `index.html` without executing JavaScript.
- Whenever you change `siteTitle`, `metaDescription`, `ogTitle`, `ogDescription`, or `ogImage` in `data.js`, update the matching static `<meta>` tags in `index.html` as well.
- Once deployed to a live domain, update `og:image` and `twitter:image` in `index.html` (and `data.js`) to use your full absolute `https://yourdomain.com/assets/profile-photo.jpeg` URL so social previews load the thumbnail reliably.

---

## Security & Validation Notes

- All text from `data.js` is inserted safely using `textContent` (no raw HTML parsing).
- External links strictly allow `http://`, `https://`, and `mailto:` protocols; invalid or unsafe URLs (such as `javascript:`) are rejected with a console warning.
- Malformed entries in `data.js` log helpful warnings in the browser console instead of crashing the page.
