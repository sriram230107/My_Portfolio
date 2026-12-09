/* ============================================================================
   PORTFOLIO APPLICATION SCRIPT (VANILLA JS)
   Reads all content from `portfolioData` (defined in data.js), validates
   entries, renders sections safely via DOM APIs, and powers interactivity.
   ============================================================================ */

(function () {
    "use strict";

    /* ------------------------------------------------------------------------
       1. INLINE SVG ICON MAP (No external CDN icon libraries)
       ------------------------------------------------------------------------ */
    const ICONS = {
        github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
        leetcode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/><path d="M19 12H10"/><path d="m17 17-2 2a5 5 0 0 1-7-7l2-2 5-5"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        hackerrank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M9 8v8"/><path d="M15 8v8"/><path d="M9 12h6"/></svg>',
        codechef: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>',
        geeksforgeeks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 12H6a4 4 0 1 1 3.3-6.3"/><path d="M13 12h5a4 4 0 1 0-3.3-6.3"/><path d="M6 12a4 4 0 1 0 3.3 6.3"/><path d="M18 12a4 4 0 1 1-3.3 6.3"/></svg>',
        x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>',
        twitter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
        medium: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6"/><path d="M12 9v6"/><path d="M7 9l2.5 4L12 9"/><path d="M17 9v6"/></svg>',
        devto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9v6h2a2 2 0 0 0 0-4V9"/><path d="M13 9v6"/><path d="M13 12h2"/><path d="M17 9l1.5 6L20 9"/></svg>',
        youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>',
        globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
        code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        "external-link": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
        "arrow-right": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
        "arrow-up": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
        download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
        "file-text": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
        award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
        "shield-check": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
        clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        "map-pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
        "graduation-cap": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
        briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>',
        trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
        "x-close": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
        menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
        sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
        moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
        copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
        layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
        terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
        database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',
        cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
        wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
        "book-open": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
        sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
        eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
        video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
        "git-branch": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
        "zoom-in": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>',
        "chevron-left": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
        "chevron-right": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'
    };

    const VALID_CUSTOM_LAYOUTS = new Set(["cards", "timeline", "list", "tags"]);

    /* ------------------------------------------------------------------------
       2. SAFETY & DOM HELPERS
       ------------------------------------------------------------------------ */
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
    }

    /**
     * Safely parses **bold** and ==highlight== markers into <strong> and <mark>
     * nodes using textContent only. Never uses innerHTML or parses raw HTML.
     */
    function appendFormattedText(parentEl, rawText) {
        if (rawText === undefined || rawText === null) return parentEl;
        const text = String(rawText);
        const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==)/g;
        let lastIndex = 0;
        let match;

        while ((match = tokenRegex.exec(text)) !== null) {
            if (match.index > lastIndex) {
                parentEl.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }
            const token = match[0];
            if (token.startsWith("**") && token.endsWith("**")) {
                parentEl.appendChild(el("strong", "", token.slice(2, -2)));
            } else if (token.startsWith("==") && token.endsWith("==")) {
                parentEl.appendChild(el("mark", "text-highlight", token.slice(2, -2)));
            }
            lastIndex = tokenRegex.lastIndex;
        }

        if (lastIndex < text.length) {
            parentEl.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        return parentEl;
    }

    function parseSvgMarkup(svgMarkup, iconName) {
        if (typeof svgMarkup !== "string" || !svgMarkup.trim()) {
            console.warn(`[portfolio] Empty SVG markup for icon "${iconName}". Falling back to default icon.`);
            return null;
        }
        const doc = new DOMParser().parseFromString(svgMarkup, "text/html");
        const parserError = doc.querySelector("parsererror");
        const svgEl = doc.body ? doc.body.querySelector("svg") : null;
        if (
            parserError ||
            !svgEl ||
            svgEl.tagName.toLowerCase() !== "svg" ||
            svgEl.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
            console.warn(`[portfolio] Invalid SVG icon "${iconName}". Falling back to default icon.`);
            return null;
        }
        return svgEl;
    }

    function createIcon(name) {
        const iconKey =
            typeof name === "string" && Object.prototype.hasOwnProperty.call(ICONS, name)
                ? name
                : "external-link";
        let svgEl = parseSvgMarkup(ICONS[iconKey], iconKey);
        if (!svgEl && iconKey !== "external-link") {
            svgEl = parseSvgMarkup(ICONS["external-link"], "external-link");
        }
        if (!svgEl) {
            const svgNs = "http://www.w3.org/2000/svg";
            const fallback = document.createElementNS(svgNs, "svg");
            fallback.setAttribute("viewBox", "0 0 24 24");
            fallback.setAttribute("fill", "none");
            fallback.setAttribute("stroke", "currentColor");
            fallback.setAttribute("stroke-width", "2");
            fallback.setAttribute("stroke-linecap", "round");
            fallback.setAttribute("stroke-linejoin", "round");
            const circle = document.createElementNS(svgNs, "circle");
            circle.setAttribute("cx", "12");
            circle.setAttribute("cy", "12");
            circle.setAttribute("r", "8");
            const dot = document.createElementNS(svgNs, "circle");
            dot.setAttribute("cx", "12");
            dot.setAttribute("cy", "12");
            dot.setAttribute("r", "2");
            fallback.appendChild(circle);
            fallback.appendChild(dot);
            fallback.setAttribute("aria-hidden", "true");
            fallback.setAttribute("focusable", "false");
            return fallback;
        }
        const imported = document.importNode(svgEl, true);
        imported.setAttribute("aria-hidden", "true");
        imported.setAttribute("focusable", "false");
        return imported;
    }

    /**
     * Strictly accepts only http:, https:, and mailto: URLs.
     * Empty values return "" silently; invalid non-empty URLs warn & return "".
     */
    function sanitizeExternalUrl(rawUrl, contextLabel) {
        if (typeof rawUrl !== "string") return "";
        const trimmed = rawUrl.trim();
        if (!trimmed) return "";

        try {
            const parsed = new URL(trimmed);
            if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
                return parsed.href;
            }
            console.warn(`[portfolio] Rejected unsafe URL protocol in ${contextLabel || "link"}: "${trimmed}"`);
            return "";
        } catch (_err) {
            console.warn(`[portfolio] Invalid URL ignored in ${contextLabel || "link"}: "${trimmed}"`);
            return "";
        }
    }

    /**
     * Allows http:, https:, or safe local asset paths (e.g. "assets/photo.jpeg").
     * Rejects javascript:, data:, vbscript:, etc.
     */
    function sanitizeImageSrc(rawSrc, contextLabel) {
        if (typeof rawSrc !== "string") return "";
        const trimmed = rawSrc.trim();
        if (!trimmed) return "";

        const lower = trimmed.toLowerCase();
        if (lower.startsWith("javascript:") || lower.startsWith("data:") || lower.startsWith("vbscript:")) {
            console.warn(`[portfolio] Rejected unsafe image path in ${contextLabel || "image"}: "${trimmed}"`);
            return "";
        }

        if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
            return sanitizeExternalUrl(trimmed, contextLabel);
        }

        return trimmed;
    }

    function getInitials(text) {
        if (typeof text !== "string" || !text.trim()) return "PR";
        const words = text.trim().split(/[\s–—-]+/).filter(Boolean);
        if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
        return (words[0][0] + words[1][0]).toUpperCase();
    }

    function createMediaPlaceholder(bannerText, variantIndex) {
        const variant = Number.isFinite(variantIndex) ? Math.abs(variantIndex) % 3 : 0;
        const wrap = el("div", `media-placeholder banner-variant-${variant}`);
        wrap.appendChild(el("div", "banner-identity-text", bannerText || "Project"));
        return wrap;
    }

    function createSafeImage(src, alt, fallbackBannerText, variantIndex) {
        const cleanSrc = sanitizeImageSrc(src, alt);
        if (!cleanSrc) {
            return createMediaPlaceholder(fallbackBannerText, variantIndex);
        }

        const img = document.createElement("img");
        img.src = cleanSrc;
        img.alt = alt || fallbackBannerText || "Portfolio visual";
        img.loading = "lazy";

        const container = document.createDocumentFragment();
        img.addEventListener("error", () => {
            if (img.parentNode) {
                img.parentNode.replaceChild(createMediaPlaceholder(fallbackBannerText, variantIndex), img);
            }
        });
        container.appendChild(img);
        return container;
    }

    function getProjectScreenshots(proj) {
        const items = [];
        const seen = new Set();

        function addShot(rawSrc, caption) {
            const clean = sanitizeImageSrc(rawSrc, `project-screenshot:${proj.name || "project"}`);
            if (!clean || seen.has(clean)) return;
            seen.add(clean);
            items.push({ src: clean, caption: typeof caption === "string" ? caption.trim() : "" });
        }

        if (proj && proj.image) {
            addShot(proj.image, "");
        }
        if (proj && Array.isArray(proj.screenshots)) {
            proj.screenshots.forEach((entry) => {
                if (typeof entry === "string") {
                    addShot(entry, "");
                } else if (entry && typeof entry === "object") {
                    addShot(entry.src || entry.url || entry.image || "", entry.caption || "");
                }
            });
        }
        return items;
    }

    function getProjectLinks(proj) {
        const rawLinks = Array.isArray(proj && proj.links) ? [...proj.links] : [];
        const shorthand = [
            { key: "liveDemoUrl", label: "Live Demo", icon: "external-link" },
            { key: "githubUrl", label: "GitHub Repository", icon: "github" },
            { key: "docsUrl", label: "Documentation", icon: "file-text" },
            { key: "videoUrl", label: "Demo Video", icon: "video" }
        ];
        shorthand.forEach((spec) => {
            if (proj && typeof proj[spec.key] === "string" && proj[spec.key].trim()) {
                rawLinks.push({ label: spec.label, url: proj[spec.key], icon: spec.icon });
            }
        });
        return rawLinks;
    }

    function buildExternalAnchor(linkItem, className, contextLabel) {
        if (!linkItem || typeof linkItem !== "object") return null;
        const cleanUrl = sanitizeExternalUrl(linkItem.url, contextLabel || linkItem.label);
        if (!cleanUrl) return null;

        const a = el("a", className);
        a.href = cleanUrl;
        if (!cleanUrl.startsWith("mailto:")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        a.appendChild(createIcon(linkItem.icon || "external-link"));
        a.appendChild(el("span", "", linkItem.label || "Open Link"));
        return a;
    }

    function renderActionButtons(links, contextLabel) {
        if (!Array.isArray(links)) return [];
        const buttons = [];
        links.forEach((link) => {
            const btn = buildExternalAnchor(link, "btn btn-sm btn-outline", contextLabel);
            if (btn) buttons.push(btn);
        });
        return buttons;
    }

    function createSectionHeader(eyebrow, titleMain, titleAccent, subtitle, headingId) {
        const header = el("div", "section-header");
        if (eyebrow) {
            header.appendChild(el("span", "section-eyebrow", eyebrow));
        }
        const h2 = el("h2", "section-title");
        if (headingId) h2.id = headingId;
        h2.appendChild(document.createTextNode(titleMain || ""));
        if (titleAccent) {
            h2.appendChild(document.createTextNode(" "));
            h2.appendChild(el("span", "", titleAccent));
        }
        header.appendChild(h2);
        if (subtitle) {
            header.appendChild(el("p", "section-subtitle", subtitle));
        }
        return header;
    }

    function isSectionEnabled(key, data) {
        const navSections = data.navigation && data.navigation.sections;
        if (!navSections || !navSections[key]) return true;
        return navSections[key].enabled !== false;
    }

    function getNavLabel(key, fallback, data) {
        const navSections = data.navigation && data.navigation.sections;
        if (navSections && navSections[key] && navSections[key].label) {
            return navSections[key].label;
        }
        return fallback;
    }

    /* ------------------------------------------------------------------------
       3. DATA VALIDATION ON LOAD
       ------------------------------------------------------------------------ */
    function validatePortfolioData(data) {
        if (!data || typeof data !== "object") {
            console.error("[portfolio] `portfolioData` is missing or invalid in data.js.");
            return false;
        }

        if (!data.profile || typeof data.profile !== "object" || !data.profile.name) {
            console.warn("[portfolio] `profile.name` is missing in data.js.");
        }

        if (Array.isArray(data.socialLinks)) {
            data.socialLinks.forEach((item, idx) => {
                if (!item || !item.platform) {
                    console.warn(`[portfolio] socialLinks[${idx}] is missing a 'platform' name.`);
                }
                if (item && item.url) {
                    sanitizeExternalUrl(item.url, `socialLinks[${idx}] (${item.platform || "unknown"})`);
                }
            });
        }

        if (Array.isArray(data.skills)) {
            data.skills.forEach((group, idx) => {
                if (!group || !group.category) {
                    console.warn(`[portfolio] skills[${idx}] is missing a 'category' title.`);
                }
                if (!group || !Array.isArray(group.items)) {
                    console.warn(`[portfolio] skills[${idx}] should have an 'items' array.`);
                }
            });
        }

        if (Array.isArray(data.projects)) {
            data.projects.forEach((proj, idx) => {
                if (!proj || !proj.name) {
                    console.warn(`[portfolio] projects[${idx}] is missing a 'name'.`);
                }
            });
        }

        if (Array.isArray(data.training)) {
            data.training.forEach((item, idx) => {
                if (!item || !item.title) {
                    console.warn(`[portfolio] training[${idx}] is missing a 'title'.`);
                }
            });
        }

        if (Array.isArray(data.certifications)) {
            data.certifications.forEach((cert, idx) => {
                if (!cert || !cert.title) {
                    console.warn(`[portfolio] certifications[${idx}] is missing a 'title'.`);
                }
            });
        }

        if (Array.isArray(data.achievements)) {
            data.achievements.forEach((ach, idx) => {
                if (!ach || !ach.title) {
                    console.warn(`[portfolio] achievements[${idx}] is missing a 'title'.`);
                }
            });
        }

        if (Array.isArray(data.education)) {
            data.education.forEach((edu, idx) => {
                if (!edu || !edu.degree || !edu.institution) {
                    console.warn(`[portfolio] education[${idx}] should specify both 'degree' and 'institution'.`);
                }
            });
        }

        if (Array.isArray(data.customSections)) {
            data.customSections.forEach((sec, idx) => {
                if (!sec || !sec.id || !sec.title) {
                    console.warn(`[portfolio] customSections[${idx}] requires both 'id' and 'title'.`);
                }
                if (sec && sec.layout && !VALID_CUSTOM_LAYOUTS.has(sec.layout)) {
                    console.warn(
                        `[portfolio] customSections[${idx}] ("${sec.title || sec.id || idx}") has unknown layout "${sec.layout}". Falling back to "cards".`
                    );
                }
            });
        }

        return true;
    }

    /* ------------------------------------------------------------------------
       4. THEME & ENVIRONMENT DETECTION
       ------------------------------------------------------------------------ */
    const THEME_STORAGE_KEY = "portfolio-theme";
    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

    function initTheme(data) {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        const defaultTheme = (data.settings && data.settings.defaultTheme) === "light" ? "light" : "dark";
        const initialTheme = saved === "light" || saved === "dark" ? saved : defaultTheme;
        applyTheme(initialTheme);

        const toggleBtn = document.getElementById("theme-toggle");
        if (toggleBtn) {
            toggleBtn.addEventListener("click", () => {
                const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
                const next = current === "dark" ? "light" : "dark";
                applyTheme(next);
                localStorage.setItem(THEME_STORAGE_KEY, next);
            });
        }
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        const toggleBtn = document.getElementById("theme-toggle");
        if (!toggleBtn) return;
        toggleBtn.textContent = "";
        toggleBtn.appendChild(createIcon(theme === "dark" ? "sun" : "moon"));
        toggleBtn.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
        );
    }

    /* ------------------------------------------------------------------------
       5. SECTION RENDERERS
       ------------------------------------------------------------------------ */
    function setMetaContent(selector, value) {
        if (typeof value !== "string" || !value.trim()) return;
        const meta = document.querySelector(selector);
        if (meta) {
            meta.setAttribute("content", value.trim());
        }
    }

    function renderMetadataAndBrand(data) {
        const settings = data.settings || {};
        const profile = data.profile || {};
        const fallbackTitle = profile.name
            ? `${profile.name}${profile.headline ? " | " + profile.headline : ""}`
            : "Developer Portfolio";
        const siteTitle = settings.siteTitle || fallbackTitle;
        const metaDescText = settings.metaDescription || profile.shortIntro || "";
        const ogTitle = settings.ogTitle || siteTitle;
        const ogDesc = settings.ogDescription || metaDescText;
        const rawOgImage = settings.ogImage || profile.profileImage || "";
        const ogImage = sanitizeImageSrc(rawOgImage, "settings.ogImage");
        const twitterTitle = settings.twitterTitle || ogTitle;
        const twitterDesc = settings.twitterDescription || ogDesc;
        const rawTwitterImage = settings.twitterImage || rawOgImage;
        const twitterImage = sanitizeImageSrc(rawTwitterImage, "settings.twitterImage");

        document.title = siteTitle;
        setMetaContent('meta[name="description"]', metaDescText);
        setMetaContent('meta[property="og:title"]', ogTitle);
        setMetaContent('meta[property="og:description"]', ogDesc);
        setMetaContent('meta[property="og:image"]', ogImage);
        setMetaContent('meta[name="twitter:title"]', twitterTitle);
        setMetaContent('meta[name="twitter:description"]', twitterDesc);
        setMetaContent('meta[name="twitter:image"]', twitterImage);

        const brand = document.getElementById("brand-logo");
        if (brand) {
            brand.textContent = "";
            brand.appendChild(document.createTextNode(settings.logoPrimary || "PORT"));
            brand.appendChild(el("span", "", settings.logoAccent || "FOLIO"));
        }
    }

    function getValidSocialLinks(data) {
        if (!Array.isArray(data.socialLinks)) return [];
        return data.socialLinks
            .map((item) => {
                if (!item || !item.platform) return null;
                const cleanUrl = sanitizeExternalUrl(item.url, `social:${item.platform}`);
                if (!cleanUrl) return null;
                return { ...item, cleanUrl };
            })
            .filter(Boolean);
    }

    function renderHero(data) {
        const section = document.getElementById("hero");
        if (!section) return false;

        if (!isSectionEnabled("hero", data)) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const profile = data.profile || {};
        const socials = getValidSocialLinks(data).filter((s) => s.showInHero !== false);

        // Subtle hero grid overlay (ambient waves canvas lives full-page in <body>)
        section.appendChild(el("div", "hero-bg-grid"));

        const container = el("div", "container hero-inner");

        // Left column: intro, typing, CTAs, socials
        const contentCol = el("div", "hero-content");

        if (profile.statusBadge) {
            const pill = el("div", "hero-status-pill");
            pill.appendChild(el("span", "status-pulse"));
            pill.appendChild(el("span", "", profile.statusBadge));
            contentCol.appendChild(pill);
        }

        if (profile.greeting) {
            contentCol.appendChild(el("p", "hero-greeting", profile.greeting));
        }

        const nameH1 = el("h1", "hero-name");
        nameH1.id = "hero-name";
        const fullName = profile.name || "Developer";
        const parts = fullName.trim().split(" ");
        if (parts.length > 1) {
            const last = parts.pop();
            nameH1.appendChild(document.createTextNode(parts.join(" ") + " "));
            nameH1.appendChild(el("span", "", last));
        } else {
            nameH1.textContent = fullName;
        }
        contentCol.appendChild(nameH1);

        if (profile.headline) {
            contentCol.appendChild(el("p", "hero-headline", profile.headline));
        }

        const roles = Array.isArray(profile.roles) && profile.roles.length
            ? profile.roles
            : [profile.headline || "Software Developer"];

        const typingLine = el("div", "hero-typing-line");
        typingLine.appendChild(el("span", "typing-prefix", profile.typingPrefix || ">"));
        const typedSpan = el("span", "typed-role", prefersReducedMotion ? roles[0] : "");
        typedSpan.id = "typed-role";
        typingLine.appendChild(typedSpan);
        if (!prefersReducedMotion) {
            const caret = el("span", "typing-caret");
            caret.setAttribute("aria-hidden", "true");
            typingLine.appendChild(caret);
        }
        contentCol.appendChild(typingLine);

        if (profile.shortIntro) {
            const introP = el("p", "hero-intro");
            appendFormattedText(introP, profile.shortIntro);
            contentCol.appendChild(introP);
        }

        // Action buttons
        const actions = el("div", "hero-actions");
        if (isSectionEnabled("projects", data) && Array.isArray(data.projects) && data.projects.length) {
            const viewProjectsBtn = el("a", "btn btn-primary");
            viewProjectsBtn.href = "#projects";
            viewProjectsBtn.appendChild(el("span", "", profile.viewProjectsLabel || "View Projects"));
            viewProjectsBtn.appendChild(createIcon("arrow-right"));
            actions.appendChild(viewProjectsBtn);
        }

        if (isSectionEnabled("contact", data)) {
            const contactBtn = el("a", "btn btn-secondary");
            contactBtn.href = "#contact";
            contactBtn.appendChild(createIcon("mail"));
            contactBtn.appendChild(el("span", "", profile.contactButtonLabel || "Contact Me"));
            actions.appendChild(contactBtn);
        }

        // Resume button: ONLY displayed when a valid resume URL exists in data.js
        const cleanResumeUrl = sanitizeImageSrc(profile.resumeUrl || "", "profile.resumeUrl");
        // Accept http/https or local assets/*.pdf; reject empty or unsafe schemes
        const isAllowedResume =
            cleanResumeUrl &&
            (/^https?:\/\//i.test(cleanResumeUrl) || /^assets\/.+\.pdf$/i.test(cleanResumeUrl));
        if (isAllowedResume) {
            const resumeBtn = el("a", "btn btn-outline");
            resumeBtn.href = cleanResumeUrl;
            resumeBtn.target = "_blank";
            resumeBtn.rel = "noopener noreferrer";
            resumeBtn.appendChild(createIcon("download"));
            resumeBtn.appendChild(el("span", "", profile.resumeLabel || "Resume"));
            actions.appendChild(resumeBtn);
        }

        contentCol.appendChild(actions);

        // Hero Social icons (Instagram, GitHub, LinkedIn, LeetCode — no mailto:)
        const heroSocials = socials.filter((s) => !s.cleanUrl.startsWith("mailto:"));
        if (heroSocials.length) {
            const socialsRow = el("div", "hero-socials");
            heroSocials.forEach((soc) => {
                const a = el("a", "social-pill");
                a.href = soc.cleanUrl;
                a.setAttribute("aria-label", soc.platform);
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.appendChild(createIcon(soc.icon || soc.platform.toLowerCase()));
                a.appendChild(el("span", "", soc.platform));
                socialsRow.appendChild(a);
            });
            contentCol.appendChild(socialsRow);
        }

        // Non-clickable email display near the top of the Hero section
        const rawTopEmail = typeof profile.email === "string" ? profile.email.trim() : "";
        if (rawTopEmail) {
            const emailRow = el("div", "hero-email-row");
            const emailText = el("span", "hero-email-text");
            emailText.appendChild(createIcon("mail"));
            emailText.appendChild(el("span", "", rawTopEmail));
            emailRow.appendChild(emailText);
            contentCol.appendChild(emailRow);
        }

        // Right column: Floating 3D Profile Photo
        const visualCol = el("div", "hero-visual");
        const frame = el("div", "profile-frame");
        frame.id = "hero-profile-frame";
        frame.appendChild(el("div", "profile-glow"));
        frame.appendChild(el("div", "profile-ring"));

        const photoWrap = el("div", "profile-photo-wrap");
        photoWrap.id = "hero-profile-photo-wrap";
        const photoSrc = sanitizeImageSrc(profile.profileImage || "", "profile.profileImage");
        if (photoSrc) {
            const img = document.createElement("img");
            img.src = photoSrc;
            img.alt = profile.profileImageAlt || fullName;
            img.className = "profile-photo";
            img.addEventListener("error", () => {
                photoWrap.textContent = "";
                photoWrap.appendChild(el("div", "profile-fallback", getInitials(fullName)));
                photoWrap.appendChild(el("div", "profile-lighting-overlay"));
            });
            photoWrap.appendChild(img);
        } else {
            photoWrap.appendChild(el("div", "profile-fallback", getInitials(fullName)));
        }
        photoWrap.appendChild(el("div", "profile-lighting-overlay"));
        frame.appendChild(photoWrap);
        visualCol.appendChild(frame);

        container.appendChild(contentCol);
        container.appendChild(visualCol);
        section.appendChild(container);

        if (!prefersReducedMotion && roles.length > 0) {
            startTypingEffect(typedSpan, roles);
        }

        return true;
    }

    function startTypingEffect(targetEl, roles) {
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function tick() {
            const currentRole = String(roles[roleIndex] || "");
            if (!deleting) {
                charIndex += 1;
                targetEl.textContent = currentRole.slice(0, charIndex);
                if (charIndex >= currentRole.length) {
                    deleting = true;
                    window.setTimeout(tick, 1800);
                    return;
                }
                window.setTimeout(tick, 75);
            } else {
                charIndex -= 1;
                targetEl.textContent = currentRole.slice(0, Math.max(0, charIndex));
                if (charIndex <= 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    window.setTimeout(tick, 450);
                    return;
                }
                window.setTimeout(tick, 40);
            }
        }

        window.setTimeout(tick, 500);
    }

    function renderAbout(data) {
        const section = document.getElementById("about");
        if (!section) return false;
        const about = data.about;

        if (!isSectionEnabled("about", data) || !about || !Array.isArray(about.paragraphs) || !about.paragraphs.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                about.eyebrow || "Introduction",
                about.sectionTitle || "About",
                about.sectionTitleAccent || "Me",
                about.subtitle,
                "about-heading"
            )
        );

        const grid = el("div", "about-grid");

        const storyCard = el("div", "about-story");
        about.paragraphs.forEach((pText) => {
            if (pText) {
                const pEl = el("p");
                appendFormattedText(pEl, pText);
                storyCard.appendChild(pEl);
            }
        });

        if (Array.isArray(about.interests) && about.interests.length) {
            const interestsWrap = el("div", "about-interests");
            interestsWrap.appendChild(el("div", "about-interests-label", about.interestsLabel || "Focus & Interests"));
            const chips = el("div", "chip-list");
            about.interests.forEach((interest) => {
                if (interest) chips.appendChild(el("span", "chip", interest));
            });
            interestsWrap.appendChild(chips);
            storyCard.appendChild(interestsWrap);
        }
        grid.appendChild(storyCard);

        if (Array.isArray(about.highlights) && about.highlights.length) {
            const highlightsCol = el("div", "about-highlights");
            about.highlights.forEach((item) => {
                if (!item || !item.value) return;
                const card = el("div", "highlight-card");
                const iconBox = el("div", "highlight-icon");
                iconBox.appendChild(createIcon(item.icon || "info"));
                card.appendChild(iconBox);

                const body = el("div");
                if (item.label) body.appendChild(el("div", "highlight-label", item.label));
                body.appendChild(el("div", "highlight-value", item.value));
                card.appendChild(body);
                highlightsCol.appendChild(card);
            });
            grid.appendChild(highlightsCol);
        }

        container.appendChild(grid);
        section.appendChild(container);
        return true;
    }

    function renderSkills(data) {
        const section = document.getElementById("skills");
        if (!section) return false;

        const skills = Array.isArray(data.skills)
            ? data.skills.filter((g) => g && g.category && Array.isArray(g.items) && g.items.length)
            : [];

        if (!isSectionEnabled("skills", data) || !skills.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const skillsCfg = data.skillsSection || {};
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                skillsCfg.eyebrow || "Capabilities",
                skillsCfg.sectionTitle || "Technical",
                skillsCfg.sectionTitleAccent || "Skills",
                skillsCfg.subtitle || "Technologies, languages, and tools I work with across projects.",
                "skills-heading"
            )
        );

        const grid = el("div", "skills-categories");
        skills.forEach((group) => {
            const card = el("article", "skill-category-card");

            const header = el("div", "skill-category-header");
            const iconBox = el("div", "skill-category-icon");
            iconBox.appendChild(createIcon(group.icon || "code"));
            header.appendChild(iconBox);
            header.appendChild(el("h3", "skill-category-title", group.category));
            card.appendChild(header);

            if (group.description) {
                card.appendChild(el("p", "skill-category-desc", group.description));
            }

            const tagsGrid = el("div", "skill-tags-grid");
            group.items.forEach((skill) => {
                const skillName = typeof skill === "string" ? skill : skill && skill.name;
                if (!skillName) return;
                const skillIcon = typeof skill === "object" && skill.icon ? skill.icon : "code";
                const pill = el("span", "skill-pill");
                pill.appendChild(createIcon(skillIcon));
                pill.appendChild(el("span", "", skillName));
                tagsGrid.appendChild(pill);
            });
            card.appendChild(tagsGrid);
            grid.appendChild(card);
        });

        container.appendChild(grid);
        section.appendChild(container);
        return true;
    }

    function renderProjects(data) {
        const section = document.getElementById("projects");
        if (!section) return false;

        const projects = Array.isArray(data.projects)
            ? data.projects.filter((p) => p && p.name)
            : [];

        if (!isSectionEnabled("projects", data) || !projects.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const projCfg = data.projectsSection || {};
        const allCatLabel = projCfg.allCategoryLabel || "All Projects";

        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                projCfg.eyebrow || "Selected Work",
                projCfg.sectionTitle || "Featured",
                projCfg.sectionTitleAccent || "Projects",
                projCfg.subtitle || "Practical software applications built to solve real problems and deepen engineering skills.",
                "projects-heading"
            )
        );

        // Configurable filter categories + auto-discovered project categories
        const configuredCats = Array.isArray(data.projectCategories) && data.projectCategories.length
            ? [...data.projectCategories]
            : [allCatLabel];
        projects.forEach((p) => {
            if (p.category && !configuredCats.includes(p.category)) {
                configuredCats.push(p.category);
            }
        });

        let activeCategory = configuredCats[0] || allCatLabel;
        let searchQuery = "";

        // Toolbar: Filter pills + Search box
        const toolbar = el("div", "projects-toolbar");
        const filterGroup = el("div", "filter-group");
        filterGroup.setAttribute("role", "group");
        filterGroup.setAttribute("aria-label", "Filter projects by category");

        const filterButtons = [];
        configuredCats.forEach((cat) => {
            const btn = el("button", "filter-btn" + (cat === activeCategory ? " active" : ""), cat);
            btn.type = "button";
            btn.setAttribute("aria-pressed", cat === activeCategory ? "true" : "false");
            btn.addEventListener("click", () => {
                activeCategory = cat;
                filterButtons.forEach((b) => {
                    const isActive = b.textContent === activeCategory;
                    b.classList.toggle("active", isActive);
                    b.setAttribute("aria-pressed", isActive ? "true" : "false");
                });
                updateProjectsGrid();
            });
            filterButtons.push(btn);
            filterGroup.appendChild(btn);
        });
        toolbar.appendChild(filterGroup);

        const searchBox = el("div", "search-box");
        const searchIcon = el("span", "search-box-icon");
        searchIcon.appendChild(createIcon("search"));
        searchBox.appendChild(searchIcon);

        const searchInput = document.createElement("input");
        searchInput.type = "search";
        searchInput.className = "search-input";
        searchInput.placeholder = projCfg.searchPlaceholder || "Search projects or tech...";
        searchInput.setAttribute("aria-label", "Search projects by title, description, or technology");

        const clearBtn = el("button", "search-clear");
        clearBtn.type = "button";
        clearBtn.setAttribute("aria-label", "Clear project search");
        clearBtn.hidden = true;
        clearBtn.appendChild(createIcon("x-close"));

        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value.trim().toLowerCase();
            clearBtn.hidden = !searchQuery;
            updateProjectsGrid();
        });

        clearBtn.addEventListener("click", () => {
            searchInput.value = "";
            searchQuery = "";
            clearBtn.hidden = true;
            searchInput.focus();
            updateProjectsGrid();
        });

        searchBox.appendChild(searchInput);
        searchBox.appendChild(clearBtn);
        toolbar.appendChild(searchBox);
        container.appendChild(toolbar);

        const gridWrap = el("div");
        container.appendChild(gridWrap);
        section.appendChild(container);

        function updateProjectsGrid() {
            gridWrap.textContent = "";

            const filtered = projects.filter((proj) => {
                const matchesCategory =
                    activeCategory === allCatLabel ||
                    activeCategory === "All Projects" ||
                    (proj.category && proj.category.toLowerCase() === activeCategory.toLowerCase()) ||
                    (Array.isArray(proj.categories) &&
                        proj.categories.some((c) => String(c).toLowerCase() === activeCategory.toLowerCase()));

                if (!matchesCategory) return false;
                if (!searchQuery) return true;

                const haystack = [
                    proj.name,
                    proj.shortDescription,
                    proj.detailedDescription,
                    proj.category,
                    proj.status,
                    ...(Array.isArray(proj.technologies) ? proj.technologies : [])
                ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();

                return haystack.includes(searchQuery);
            });

            if (!filtered.length) {
                const emptyBox = el("div", "empty-filter-state");
                emptyBox.appendChild(
                    el("p", "", projCfg.emptyStateMessage || "No projects match the current filter or search query.")
                );
                const resetBtn = el("button", "btn btn-sm btn-outline", projCfg.resetFiltersLabel || "Reset Filters");
                resetBtn.type = "button";
                resetBtn.style.marginTop = "0.9rem";
                resetBtn.addEventListener("click", () => {
                    activeCategory = configuredCats[0] || allCatLabel;
                    searchInput.value = "";
                    searchQuery = "";
                    clearBtn.hidden = true;
                    filterButtons.forEach((b) => {
                        const isActive = b.textContent === activeCategory;
                        b.classList.toggle("active", isActive);
                        b.setAttribute("aria-pressed", isActive ? "true" : "false");
                    });
                    updateProjectsGrid();
                });
                emptyBox.appendChild(resetBtn);
                gridWrap.appendChild(emptyBox);
                return;
            }

            const grid = el("div", "projects-grid");
            filtered.forEach((proj, idx) => {
                grid.appendChild(createProjectCard(proj, projCfg, idx));
            });
            gridWrap.appendChild(grid);

            if (data.settings && data.settings.enable3DTilt !== false) {
                attachCardTiltEffects(grid.querySelectorAll(".project-card"));
            }
        }

        updateProjectsGrid();
        return true;
    }

    function createProjectCard(proj, projCfg, variantIndex) {
        const cfg = projCfg || {};
        const card = el("article", "project-card");
        const bannerText = proj.bannerLabel || proj.name;
        const screenshots = getProjectScreenshots(proj);
        const hasScreenshots = screenshots.length > 0;

        // Project banner: interactive gallery trigger ONLY when screenshots are configured
        const media = el("div", "project-media");
        const mediaVisual = createSafeImage(proj.image, `${proj.name} preview`, bannerText, variantIndex);

        if (hasScreenshots) {
            const mediaTrigger = el("button", "project-media-trigger");
            mediaTrigger.type = "button";
            mediaTrigger.setAttribute("aria-label", `${cfg.galleryHintLabel || "View Screenshots"}: ${proj.name}`);
            mediaTrigger.appendChild(mediaVisual);

            const badge = el("span", "project-gallery-badge");
            badge.appendChild(createIcon("layers"));
            badge.appendChild(
                el(
                    "span",
                    "",
                    screenshots.length > 1 ? `${screenshots.length} Screenshots` : (cfg.galleryHintLabel || "View Screenshots")
                )
            );
            mediaTrigger.appendChild(badge);
            mediaTrigger.addEventListener("click", () => openGalleryModal(proj, screenshots, mediaTrigger));
            media.appendChild(mediaTrigger);
        } else {
            media.appendChild(mediaVisual);
        }
        card.appendChild(media);

        const body = el("div", "project-body");

        // Category + optional status badge
        if (proj.category || proj.status) {
            const metaRow = el("div", "project-meta-row");
            if (proj.category) metaRow.appendChild(el("span", "badge", proj.category));
            if (proj.status) metaRow.appendChild(el("span", "badge badge-neutral", proj.status));
            body.appendChild(metaRow);
        }

        const titleEl = el("h3", "project-title");
        if (hasScreenshots) {
            const titleBtn = el("button", "project-title-btn", proj.name);
            titleBtn.type = "button";
            titleBtn.setAttribute("aria-label", `${cfg.galleryHintLabel || "View Screenshots"}: ${proj.name}`);
            titleBtn.addEventListener("click", () => openGalleryModal(proj, screenshots, titleBtn));
            titleEl.appendChild(titleBtn);
        } else {
            titleEl.textContent = proj.name;
        }
        body.appendChild(titleEl);

        if (proj.shortDescription) {
            const pDesc = el("p", "project-desc");
            appendFormattedText(pDesc, proj.shortDescription);
            body.appendChild(pDesc);
        }

        if (Array.isArray(proj.technologies) && proj.technologies.length) {
            const techWrap = el("div", "tech-tags");
            proj.technologies.forEach((tech) => {
                if (tech) techWrap.appendChild(el("span", "tech-tag", tech));
            });
            body.appendChild(techWrap);
        }

        // Action buttons: external links + View Details modal trigger (only when expanded details exist)
        const actions = el("div", "card-actions");
        const extButtons = renderActionButtons(getProjectLinks(proj), `project:${proj.name}`);
        extButtons.forEach((b) => actions.appendChild(b));

        const hasDistinctDetailedDesc = Boolean(
            proj.detailedDescription &&
            proj.detailedDescription.trim() &&
            proj.detailedDescription.trim() !== (proj.shortDescription || "").trim()
        );
        const hasExpandedDetails =
            hasDistinctDetailedDesc ||
            (Array.isArray(proj.features) && proj.features.length > 0) ||
            (Array.isArray(proj.technologies) && proj.technologies.length > 0) ||
            extButtons.length > 0;

        if (hasExpandedDetails) {
            const detailsBtn = el("button", "btn btn-sm btn-secondary");
            detailsBtn.type = "button";
            detailsBtn.appendChild(createIcon("eye"));
            detailsBtn.appendChild(el("span", "", cfg.viewDetailsLabel || "View Details"));
            detailsBtn.addEventListener("click", () => openProjectModal(proj, detailsBtn, cfg));
            actions.appendChild(detailsBtn);
        }

        if (actions.children.length) {
            body.appendChild(actions);
        }

        card.appendChild(body);
        return card;
    }

    function renderTraining(data) {
        const section = document.getElementById("training");
        if (!section) return false;

        const items = Array.isArray(data.training)
            ? data.training.filter((item) => item && item.title)
            : [];

        if (!isSectionEnabled("training", data) || !items.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const trainCfg = data.trainingSection || {};
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                trainCfg.eyebrow || "Practical Learning",
                trainCfg.sectionTitle || "Training &",
                trainCfg.sectionTitleAccent || "Experience",
                trainCfg.subtitle || "Structured technical training programs and hands-on learning milestones.",
                "training-heading"
            )
        );

        const timeline = el("div", "timeline-list");
        items.forEach((item) => {
            const row = el("article", "timeline-item");
            row.appendChild(el("div", "timeline-marker"));

            const card = el("div", "timeline-card");
            const top = el("div", "timeline-top");
            top.appendChild(el("h3", "timeline-title", item.title));
            if (item.duration) top.appendChild(el("span", "badge", item.duration));
            card.appendChild(top);

            if (item.organization) {
                card.appendChild(el("div", "timeline-org", item.organization));
            }

            if (item.date) {
                const meta = el("div", "timeline-meta");
                const dateItem = el("span", "timeline-meta-item");
                dateItem.appendChild(createIcon("calendar"));
                dateItem.appendChild(el("span", "", item.date));
                meta.appendChild(dateItem);
                card.appendChild(meta);
            }

            if (item.description) {
                const tDesc = el("p", "timeline-desc");
                appendFormattedText(tDesc, item.description);
                card.appendChild(tDesc);
            }

            if (Array.isArray(item.skills) && item.skills.length) {
                const tags = el("div", "tech-tags");
                item.skills.forEach((sk) => {
                    if (sk) tags.appendChild(el("span", "tech-tag", sk));
                });
                card.appendChild(tags);
            }

            // Support optional certificateUrl field in addition to links array
            const combinedLinks = Array.isArray(item.links) ? [...item.links] : [];
            if (item.certificateUrl && !combinedLinks.some((l) => l && l.url === item.certificateUrl)) {
                combinedLinks.unshift({ label: "View Certificate", url: item.certificateUrl, icon: "award" });
            }
            const btns = renderActionButtons(combinedLinks, `training:${item.title}`);
            if (btns.length) {
                const actions = el("div", "card-actions");
                btns.forEach((b) => actions.appendChild(b));
                card.appendChild(actions);
            }

            row.appendChild(card);
            timeline.appendChild(row);
        });

        container.appendChild(timeline);
        section.appendChild(container);
        return true;
    }

    function renderCertifications(data) {
        const section = document.getElementById("certifications");
        if (!section) return false;

        const certs = Array.isArray(data.certifications)
            ? data.certifications.filter((c) => c && c.title)
            : [];

        if (!isSectionEnabled("certifications", data) || !certs.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const certCfg = data.certificationsSection || {};
        const allCertLabel = certCfg.allFilterLabel || "All";
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                certCfg.eyebrow || "Credentials",
                certCfg.sectionTitle || "Verified",
                certCfg.sectionTitleAccent || "Certifications",
                certCfg.subtitle || "Completed courses and verified technical credentials.",
                "certifications-heading"
            )
        );

        // Optional category filter if certs carry categories
        const categories = [];
        certs.forEach((c) => {
            if (c.category && !categories.includes(c.category)) categories.push(c.category);
        });

        let activeCat = allCertLabel;
        const gridWrap = el("div");

        if (categories.length > 1) {
            const toolbar = el("div", "projects-toolbar");
            const group = el("div", "filter-group");
            const allCats = [allCertLabel, ...categories];
            const btns = [];
            allCats.forEach((cat) => {
                const b = el("button", "filter-btn" + (cat === activeCat ? " active" : ""), cat);
                b.type = "button";
                b.addEventListener("click", () => {
                    activeCat = cat;
                    btns.forEach((btn) => btn.classList.toggle("active", btn.textContent === activeCat));
                    paintCerts();
                });
                btns.push(b);
                group.appendChild(b);
            });
            toolbar.appendChild(group);
            container.appendChild(toolbar);
        }

        function paintCerts() {
            gridWrap.textContent = "";
            const filtered = activeCat === allCertLabel
                ? certs
                : certs.filter((c) => c.category === activeCat);

            const grid = el("div", "cards-grid");
            filtered.forEach((cert) => {
                const card = el("article", "cert-card");
                const cleanImg = sanitizeImageSrc(cert.image || "", `certification:${cert.title}`);

                if (cleanImg) {
                    const imgBtn = el("button", "cert-image-btn");
                    imgBtn.type = "button";
                    imgBtn.setAttribute("aria-label", `Preview ${cert.title} certificate`);
                    imgBtn.appendChild(createSafeImage(cleanImg, `${cert.title} certificate`, cert.title, cert.issuer || "Certificate"));
                    const zoom = el("span", "cert-zoom-hint");
                    zoom.appendChild(createIcon("zoom-in"));
                    zoom.appendChild(el("span", "", certCfg.previewHintLabel || "Preview"));
                    imgBtn.appendChild(zoom);
                    imgBtn.addEventListener("click", () => openImageModal(cleanImg, cert.title, cert.issuer, imgBtn));
                    card.appendChild(imgBtn);
                } else {
                    const media = el("div", "project-media");
                    media.appendChild(createMediaPlaceholder(cert.title, cert.issuer || "Certificate"));
                    card.appendChild(media);
                }

                const body = el("div", "card-body");
                body.appendChild(el("h3", "card-title", cert.title));
                if (cert.issuer) body.appendChild(el("div", "card-subtitle", cert.issuer));

                const metaParts = [];
                if (cert.date) metaParts.push(cert.date);
                if (cert.credentialId) metaParts.push(`ID: ${cert.credentialId}`);
                if (metaParts.length) {
                    body.appendChild(el("div", "card-meta-line", metaParts.join(" · ")));
                }

                const combinedLinks = Array.isArray(cert.links) ? [...cert.links] : [];
                if (cert.verificationUrl && !combinedLinks.some((l) => l && l.url === cert.verificationUrl)) {
                    combinedLinks.unshift({ label: "View Certificate", url: cert.verificationUrl, icon: "award" });
                }
                const btns = renderActionButtons(combinedLinks, `cert:${cert.title}`);
                if (btns.length) {
                    const actions = el("div", "card-actions");
                    btns.forEach((b) => actions.appendChild(b));
                    body.appendChild(actions);
                }

                card.appendChild(body);
                grid.appendChild(card);
            });
            gridWrap.appendChild(grid);
        }

        paintCerts();
        container.appendChild(gridWrap);
        section.appendChild(container);
        return true;
    }

    function renderAchievements(data) {
        const section = document.getElementById("achievements");
        if (!section) return false;

        const items = Array.isArray(data.achievements)
            ? data.achievements.filter((a) => a && a.title)
            : [];

        if (!isSectionEnabled("achievements", data) || !items.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const achCfg = data.achievementsSection || {};
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                achCfg.eyebrow || "Recognition",
                achCfg.sectionTitle || "Competitions &",
                achCfg.sectionTitleAccent || "Achievements",
                achCfg.subtitle || "Hackathons, coding contests, and verified academic accomplishments.",
                "achievements-heading"
            )
        );

        const grid = el("div", "cards-grid");
        items.forEach((ach) => {
            const card = el("article", "achievement-card");

            if (ach.image && sanitizeImageSrc(ach.image, `achievement:${ach.title}`)) {
                const media = el("div", "project-media");
                media.appendChild(createSafeImage(ach.image, ach.title, ach.title, ach.result || "Achievement"));
                card.appendChild(media);
            }

            const body = el("div", "card-body");
            if (ach.result) {
                const metaRow = el("div", "project-meta-row");
                metaRow.appendChild(el("span", "badge badge-success", ach.result));
                body.appendChild(metaRow);
            }

            body.appendChild(el("h3", "card-title", ach.title));

            const subParts = [ach.organizer, ach.date].filter(Boolean);
            if (subParts.length) {
                body.appendChild(el("div", "card-meta-line", subParts.join(" · ")));
            }

            if (ach.description) {
                body.appendChild(el("p", "card-text", ach.description));
            }

            const combinedLinks = Array.isArray(ach.links) ? [...ach.links] : [];
            if (ach.eventUrl) combinedLinks.push({ label: "Visit Event", url: ach.eventUrl, icon: "external-link" });
            if (ach.resultUrl) combinedLinks.push({ label: "View Results", url: ach.resultUrl, icon: "trophy" });

            const btns = renderActionButtons(combinedLinks, `achievement:${ach.title}`);
            if (btns.length) {
                const actions = el("div", "card-actions");
                btns.forEach((b) => actions.appendChild(b));
                body.appendChild(actions);
            }

            card.appendChild(body);
            grid.appendChild(card);
        });

        container.appendChild(grid);
        section.appendChild(container);
        return true;
    }

    function renderEducation(data) {
        const section = document.getElementById("education");
        if (!section) return false;

        const items = Array.isArray(data.education)
            ? data.education.filter((e) => e && e.degree && e.institution)
            : [];

        if (!isSectionEnabled("education", data) || !items.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const eduCfg = data.educationSection || {};
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                eduCfg.eyebrow || "Academic Background",
                eduCfg.sectionTitle || "My",
                eduCfg.sectionTitleAccent || "Education",
                eduCfg.subtitle || "Formal academic qualifications and ongoing undergraduate studies.",
                "education-heading"
            )
        );

        const timeline = el("div", "timeline-list");
        items.forEach((edu) => {
            const row = el("article", "timeline-item");
            row.appendChild(el("div", "timeline-marker"));

            const card = el("div", "timeline-card");
            const top = el("div", "timeline-top");
            top.appendChild(el("h3", "timeline-title", edu.degree));
            if (edu.grade) top.appendChild(el("span", "badge", edu.grade));
            card.appendChild(top);

            const orgWrap = el("div", "timeline-org");
            const cleanInstUrl = sanitizeExternalUrl(edu.institutionUrl || "", `education:${edu.institution}`);
            if (cleanInstUrl) {
                const a = el("a", "", edu.institution);
                a.href = cleanInstUrl;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                orgWrap.appendChild(a);
            } else {
                orgWrap.textContent = edu.institution;
            }
            card.appendChild(orgWrap);

            if (edu.duration || edu.location) {
                const meta = el("div", "timeline-meta");
                if (edu.duration) {
                    const m = el("span", "timeline-meta-item");
                    m.appendChild(createIcon("calendar"));
                    m.appendChild(el("span", "", edu.duration));
                    meta.appendChild(m);
                }
                if (edu.location) {
                    const m = el("span", "timeline-meta-item");
                    m.appendChild(createIcon("map-pin"));
                    m.appendChild(el("span", "", edu.location));
                    meta.appendChild(m);
                }
                card.appendChild(meta);
            }

            if (edu.details) {
                card.appendChild(el("p", "timeline-desc", edu.details));
            }

            const btns = renderActionButtons(edu.links, `education:${edu.institution}`);
            if (btns.length) {
                const actions = el("div", "card-actions");
                btns.forEach((b) => actions.appendChild(b));
                card.appendChild(actions);
            }

            row.appendChild(card);
            timeline.appendChild(row);
        });

        container.appendChild(timeline);
        section.appendChild(container);
        return true;
    }

    function renderCurrentlyLearning(data) {
        const section = document.getElementById("learning");
        if (!section) return false;

        const topics = Array.isArray(data.currentlyLearning)
            ? data.currentlyLearning.filter((t) => (typeof t === "string" ? t.trim() : t && t.topic))
            : [];

        if (!isSectionEnabled("learning", data) || !topics.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const learnCfg = data.learningSection || {};
        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                learnCfg.eyebrow || "Continuous Growth",
                learnCfg.sectionTitle || "Currently",
                learnCfg.sectionTitleAccent || "Learning",
                learnCfg.subtitle || "Core engineering topics and workflows I am actively practicing right now.",
                "learning-heading"
            )
        );

        const grid = el("div", "learning-grid");
        topics.forEach((entry) => {
            const topic = typeof entry === "string" ? entry : entry.topic;
            const category = typeof entry === "object" ? entry.category : "";
            const description = typeof entry === "object" ? entry.description : "";
            const icon = typeof entry === "object" && entry.icon ? entry.icon : "book-open";

            const card = el("article", "learning-card");
            const top = el("div", "learning-card-top");
            const iconBox = el("div", "learning-icon");
            iconBox.appendChild(createIcon(icon));
            top.appendChild(iconBox);
            if (category) top.appendChild(el("span", "badge", category));
            card.appendChild(top);

            card.appendChild(el("h3", "learning-title", topic));
            if (description) card.appendChild(el("p", "learning-desc", description));

            grid.appendChild(card);
        });

        container.appendChild(grid);
        section.appendChild(container);
        return true;
    }

    /* ------------------------------------------------------------------------
       6. CUSTOM SECTIONS (PREDEFINED SAFE TEMPLATES ONLY)
       ------------------------------------------------------------------------ */
    function renderCustomSections(data) {
        const root = document.getElementById("custom-sections-root");
        if (!root) return [];
        root.textContent = "";

        if (!Array.isArray(data.customSections)) return [];

        const renderedNavEntries = [];

        data.customSections.forEach((sec) => {
            if (!sec || !sec.id || !sec.title) return;
            if (sec.enabled === false) return;

            const items = Array.isArray(sec.items) ? sec.items.filter(Boolean) : [];
            if (!items.length) return;

            const requestedLayout = sec.layout || "cards";
            const layout = VALID_CUSTOM_LAYOUTS.has(requestedLayout) ? requestedLayout : "cards";

            const sectionEl = document.createElement("section");
            sectionEl.id = sec.id;
            sectionEl.className = "portfolio-section reveal-section";
            sectionEl.setAttribute("aria-labelledby", `${sec.id}-heading`);

            const container = el("div", "container");
            const words = sec.title.trim().split(" ");
            const accent = words.length > 1 ? words.pop() : "";
            const mainTitle = words.join(" ") || sec.title;

            container.appendChild(
                createSectionHeader(
                    sec.eyebrow || "",
                    mainTitle,
                    accent,
                    sec.description || "",
                    `${sec.id}-heading`
                )
            );

            if (layout === "timeline") {
                container.appendChild(buildCustomTimeline(items, sec.id));
            } else if (layout === "list") {
                container.appendChild(buildCustomList(items, sec.id));
            } else if (layout === "tags") {
                container.appendChild(buildCustomTags(items, sec.id));
            } else {
                container.appendChild(buildCustomCards(items, sec.id));
            }

            sectionEl.appendChild(container);
            root.appendChild(sectionEl);

            if (sec.showInNav !== false) {
                renderedNavEntries.push({ id: sec.id, label: sec.navLabel || sec.title });
            }
        });

        return renderedNavEntries;
    }

    function buildCustomCards(items, secId) {
        const grid = el("div", "cards-grid");
        items.forEach((item) => {
            const card = el("article", "custom-card");
            if (item.image && sanitizeImageSrc(item.image, `custom:${secId}`)) {
                const media = el("div", "project-media");
                media.appendChild(createSafeImage(item.image, item.title || "Item image", item.title || secId, item.badge || ""));
                card.appendChild(media);
            }

            const body = el("div", "card-body");
            if (item.badge) {
                const meta = el("div", "project-meta-row");
                meta.appendChild(el("span", "badge", item.badge));
                body.appendChild(meta);
            }
            if (item.title) body.appendChild(el("h3", "card-title", item.title));
            if (item.subtitle) body.appendChild(el("div", "card-subtitle", item.subtitle));
            if (item.date) body.appendChild(el("div", "card-meta-line", item.date));
            if (item.description) body.appendChild(el("p", "card-text", item.description));

            if (Array.isArray(item.tags) && item.tags.length) {
                const tags = el("div", "tech-tags");
                item.tags.forEach((t) => {
                    if (t) tags.appendChild(el("span", "tech-tag", t));
                });
                body.appendChild(tags);
            }

            const btns = renderActionButtons(item.links, `custom:${secId}`);
            if (btns.length) {
                const actions = el("div", "card-actions");
                btns.forEach((b) => actions.appendChild(b));
                body.appendChild(actions);
            }

            card.appendChild(body);
            grid.appendChild(card);
        });
        return grid;
    }

    function buildCustomTimeline(items, secId) {
        const timeline = el("div", "timeline-list");
        items.forEach((item) => {
            const row = el("article", "timeline-item");
            row.appendChild(el("div", "timeline-marker"));

            const card = el("div", "timeline-card");
            const top = el("div", "timeline-top");
            if (item.title) top.appendChild(el("h3", "timeline-title", item.title));
            if (item.badge) top.appendChild(el("span", "badge", item.badge));
            card.appendChild(top);

            if (item.subtitle) card.appendChild(el("div", "timeline-org", item.subtitle));
            if (item.date) {
                const meta = el("div", "timeline-meta");
                const dateEl = el("span", "timeline-meta-item");
                dateEl.appendChild(createIcon("calendar"));
                dateEl.appendChild(el("span", "", item.date));
                meta.appendChild(dateEl);
                card.appendChild(meta);
            }
            if (item.description) card.appendChild(el("p", "timeline-desc", item.description));

            if (Array.isArray(item.tags) && item.tags.length) {
                const tags = el("div", "tech-tags");
                item.tags.forEach((t) => {
                    if (t) tags.appendChild(el("span", "tech-tag", t));
                });
                card.appendChild(tags);
            }

            const btns = renderActionButtons(item.links, `custom:${secId}`);
            if (btns.length) {
                const actions = el("div", "card-actions");
                btns.forEach((b) => actions.appendChild(b));
                card.appendChild(actions);
            }

            row.appendChild(card);
            timeline.appendChild(row);
        });
        return timeline;
    }

    function buildCustomList(items, secId) {
        const list = el("div", "custom-list-layout");
        items.forEach((item) => {
            const row = el("article", "custom-list-row");
            const main = el("div", "custom-list-main");

            if (item.badge || item.date) {
                const meta = el("div", "project-meta-row");
                if (item.badge) meta.appendChild(el("span", "badge", item.badge));
                if (item.date) meta.appendChild(el("span", "badge badge-neutral", item.date));
                main.appendChild(meta);
            }
            if (item.title) main.appendChild(el("h3", "card-title", item.title));
            if (item.subtitle) main.appendChild(el("div", "card-subtitle", item.subtitle));
            if (item.description) main.appendChild(el("p", "card-text", item.description));

            if (Array.isArray(item.tags) && item.tags.length) {
                const tags = el("div", "tech-tags");
                tags.style.marginBottom = "0";
                item.tags.forEach((t) => {
                    if (t) tags.appendChild(el("span", "tech-tag", t));
                });
                main.appendChild(tags);
            }

            row.appendChild(main);

            const btns = renderActionButtons(item.links, `custom:${secId}`);
            if (btns.length) {
                const actions = el("div", "custom-list-actions");
                btns.forEach((b) => actions.appendChild(b));
                row.appendChild(actions);
            }

            list.appendChild(row);
        });
        return list;
    }

    function buildCustomTags(items, secId) {
        const wrap = el("div", "custom-tags-layout");
        items.forEach((item) => {
            const label = typeof item === "string" ? item : item.title || item.label || "";
            if (!label) return;

            const firstLink =
                typeof item === "object" && Array.isArray(item.links) && item.links[0]
                    ? sanitizeExternalUrl(item.links[0].url, `custom:${secId}`)
                    : "";

            const node = firstLink ? el("a", "custom-tag-item") : el("div", "custom-tag-item");
            if (firstLink) {
                node.href = firstLink;
                if (!firstLink.startsWith("mailto:")) {
                    node.target = "_blank";
                    node.rel = "noopener noreferrer";
                }
            }

            node.appendChild(createIcon((typeof item === "object" && item.icon) || "sparkles"));
            node.appendChild(el("span", "", label));
            if (typeof item === "object" && (item.subtitle || item.date)) {
                node.appendChild(el("span", "custom-tag-sub", item.subtitle || item.date));
            }
            if (firstLink) node.appendChild(createIcon("external-link"));

            wrap.appendChild(node);
        });
        return wrap;
    }

    /* ------------------------------------------------------------------------
       7. CONTACT & FOOTER (SINGLE SOURCE OF TRUTH FROM data.js)
       ------------------------------------------------------------------------ */
    function renderContact(data) {
        const section = document.getElementById("contact");
        if (!section) return false;

        const socials = getValidSocialLinks(data).filter((s) => !s.cleanUrl.startsWith("mailto:"));
        if (!isSectionEnabled("contact", data) || !socials.length) {
            section.hidden = true;
            return false;
        }
        section.hidden = false;
        section.textContent = "";

        const contactCfg = data.contact || {};

        const container = el("div", "container");
        container.appendChild(
            createSectionHeader(
                contactCfg.eyebrow || "Contact",
                contactCfg.sectionTitle || "Get In",
                contactCfg.sectionTitleAccent || "Touch",
                contactCfg.subtitle,
                "contact-heading"
            )
        );

        const shell = el("div", "contact-shell");
        const infoPanel = el("div", "contact-panel");
        infoPanel.appendChild(el("h3", "", contactCfg.connectHeading || "Let's Connect"));
        if (contactCfg.connectDescription) {
            infoPanel.appendChild(el("p", "contact-panel-desc", contactCfg.connectDescription));
        }

        const list = el("div", "social-cards-list");
        socials.forEach((soc) => {
            const a = el("a", "social-card-link");
            a.href = soc.cleanUrl;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.setAttribute("aria-label", `${soc.platform} profile`);

            const iconBox = el("div", "social-card-icon");
            iconBox.appendChild(createIcon(soc.icon || soc.platform.toLowerCase()));
            a.appendChild(iconBox);

            const meta = el("div", "social-card-meta");
            const titleRow = el("div", "social-card-title");
            titleRow.appendChild(el("span", "", soc.platform));
            if (soc.handle) titleRow.appendChild(el("span", "social-card-handle", soc.handle));
            meta.appendChild(titleRow);
            if (soc.description) meta.appendChild(el("div", "social-card-desc", soc.description));
            a.appendChild(meta);

            const arrow = el("span", "social-card-arrow");
            arrow.appendChild(createIcon("external-link"));
            a.appendChild(arrow);

            list.appendChild(a);
        });
        infoPanel.appendChild(list);
        shell.appendChild(infoPanel);
        container.appendChild(shell);
        section.appendChild(container);
        return true;
    }

    function renderFooter(data) {
        const footer = document.getElementById("site-footer");
        if (!footer) return;
        footer.textContent = "";

        const settings = data.settings || {};
        const socials = getValidSocialLinks(data);

        const container = el("div", "container footer-inner");

        const left = el("div");
        const year = new Date().getFullYear();
        left.appendChild(
            el("p", "footer-copy", `© ${year} ${settings.copyrightName || (data.profile && data.profile.name) || "Portfolio"}.`)
        );
        if (settings.footerTagline) {
            left.appendChild(el("p", "footer-tagline", settings.footerTagline));
        }
        container.appendChild(left);

        const footerSocials = socials.filter((s) => !s.cleanUrl.startsWith("mailto:"));
        if (footerSocials.length) {
            const right = el("div", "footer-socials");
            footerSocials.forEach((soc) => {
                const a = el("a", "footer-social-btn");
                a.href = soc.cleanUrl;
                a.setAttribute("aria-label", soc.platform);
                a.title = soc.platform;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.appendChild(createIcon(soc.icon || soc.platform.toLowerCase()));
                right.appendChild(a);
            });
            container.appendChild(right);
        }

        footer.appendChild(container);
    }

    /* ------------------------------------------------------------------------
       8. NAVIGATION & ALTERNATING SECTION SURFACES
       ------------------------------------------------------------------------ */
    function renderNavigation(navItems) {
        const desktopList = document.getElementById("nav-links");
        const mobileList = document.getElementById("mobile-nav-links");
        const mobileNav = document.getElementById("mobile-nav");
        const mobileToggle = document.getElementById("mobile-menu-toggle");

        if (!desktopList || !mobileList) return;
        desktopList.textContent = "";
        mobileList.textContent = "";

        navItems.forEach((item) => {
            const liDesktop = el("li");
            const aDesktop = el("a", "nav-link", item.label);
            aDesktop.href = `#${item.id}`;
            aDesktop.dataset.sectionId = item.id;
            liDesktop.appendChild(aDesktop);
            desktopList.appendChild(liDesktop);

            const liMobile = el("li");
            const aMobile = el("a", "nav-link", item.label);
            aMobile.href = `#${item.id}`;
            aMobile.dataset.sectionId = item.id;
            aMobile.addEventListener("click", () => closeMobileMenu());
            liMobile.appendChild(aMobile);
            mobileList.appendChild(liMobile);
        });

        function closeMobileMenu() {
            if (!mobileNav || !mobileToggle) return;
            mobileNav.hidden = true;
            mobileToggle.setAttribute("aria-expanded", "false");
            mobileToggle.textContent = "";
            mobileToggle.appendChild(createIcon("menu"));
        }

        if (mobileToggle && mobileNav) {
            mobileToggle.textContent = "";
            mobileToggle.appendChild(createIcon("menu"));

            mobileToggle.addEventListener("click", () => {
                const isOpen = !mobileNav.hidden;
                if (isOpen) {
                    closeMobileMenu();
                } else {
                    mobileNav.hidden = false;
                    mobileToggle.setAttribute("aria-expanded", "true");
                    mobileToggle.textContent = "";
                    mobileToggle.appendChild(createIcon("x-close"));
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && !mobileNav.hidden) {
                    closeMobileMenu();
                    mobileToggle.focus();
                }
            });
        }
    }

    function applyAlternatingSurfaces() {
        const visibleSections = Array.from(document.querySelectorAll("main section.portfolio-section"))
            .filter((sec) => !sec.hidden);

        visibleSections.forEach((sec, idx) => {
            sec.classList.toggle("alt-surface", idx % 2 === 0);
        });
    }

    /* ------------------------------------------------------------------------
       9. MODALS (PROJECT DETAILS, SCREENSHOT GALLERY & CERTIFICATE LIGHTBOX)
       ------------------------------------------------------------------------ */
    let lastFocusedBeforeModal = null;
    let activeGalleryState = null;

    function trapModalFocus(modalEl, e) {
        if (e.key !== "Tab" || !modalEl || modalEl.hidden) return;
        const focusables = Array.from(
            modalEl.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
        ).filter((node) => !node.hidden);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }

    function setupModals() {
        const projectModal = document.getElementById("project-modal");
        const projectClose = document.getElementById("project-modal-close");
        const galleryModal = document.getElementById("gallery-modal");
        const galleryClose = document.getElementById("gallery-modal-close");
        const imageModal = document.getElementById("image-modal");
        const imageClose = document.getElementById("image-modal-close");

        [projectClose, galleryClose, imageClose].forEach((btn) => {
            if (btn) {
                btn.textContent = "";
                btn.appendChild(createIcon("x-close"));
            }
        });

        function closeModal(modalEl) {
            if (!modalEl || modalEl.hidden) return;
            modalEl.hidden = true;
            if (modalEl === galleryModal) activeGalleryState = null;
            document.body.classList.remove("modal-open");
            if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
                lastFocusedBeforeModal.focus();
            }
            lastFocusedBeforeModal = null;
        }

        if (projectClose) projectClose.addEventListener("click", () => closeModal(projectModal));
        if (galleryClose) galleryClose.addEventListener("click", () => closeModal(galleryModal));
        if (imageClose) imageClose.addEventListener("click", () => closeModal(imageModal));

        [projectModal, galleryModal, imageModal].forEach((backdrop) => {
            if (!backdrop) return;
            backdrop.addEventListener("click", (e) => {
                if (e.target === backdrop) closeModal(backdrop);
            });
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeModal(projectModal);
                closeModal(galleryModal);
                closeModal(imageModal);
                return;
            }

            if (galleryModal && !galleryModal.hidden && activeGalleryState) {
                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    activeGalleryState.step(-1);
                } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    activeGalleryState.step(1);
                }
            }

            const openModal = [projectModal, galleryModal, imageModal].find((m) => m && !m.hidden);
            if (openModal) trapModalFocus(openModal, e);
        });
    }

    function openGalleryModal(proj, screenshots, triggerEl) {
        const modal = document.getElementById("gallery-modal");
        const body = document.getElementById("gallery-modal-body");
        const closeBtn = document.getElementById("gallery-modal-close");
        if (!modal || !body || !Array.isArray(screenshots) || !screenshots.length) return;

        lastFocusedBeforeModal = triggerEl || document.activeElement;
        let currentIndex = 0;

        body.textContent = "";
        const header = el("div", "gallery-header");
        const title = el("h3", "modal-title", proj.name);
        title.id = "gallery-modal-title";
        title.style.marginBottom = "0";
        title.style.paddingRight = "0";
        const counter = el("span", "gallery-counter");
        header.appendChild(title);
        header.appendChild(counter);
        body.appendChild(header);

        const viewport = el("div", "gallery-viewport");
        const mainImg = document.createElement("img");
        mainImg.className = "gallery-main-img";
        viewport.appendChild(mainImg);

        let prevBtn = null;
        let nextBtn = null;
        if (screenshots.length > 1) {
            prevBtn = el("button", "gallery-nav-btn prev");
            prevBtn.type = "button";
            prevBtn.setAttribute("aria-label", "Previous screenshot");
            prevBtn.appendChild(createIcon("chevron-left"));
            prevBtn.addEventListener("click", () => step(-1));

            nextBtn = el("button", "gallery-nav-btn next");
            nextBtn.type = "button";
            nextBtn.setAttribute("aria-label", "Next screenshot");
            nextBtn.appendChild(createIcon("chevron-right"));
            nextBtn.addEventListener("click", () => step(1));

            viewport.appendChild(prevBtn);
            viewport.appendChild(nextBtn);
        }
        body.appendChild(viewport);

        const captionEl = el("p", "gallery-caption");
        body.appendChild(captionEl);

        const thumbButtons = [];
        if (screenshots.length > 1) {
            const thumbs = el("div", "gallery-thumbs");
            screenshots.forEach((shot, i) => {
                const tb = el("button", "gallery-thumb-btn");
                tb.type = "button";
                tb.setAttribute("aria-label", `View screenshot ${i + 1}`);
                const tImg = document.createElement("img");
                tImg.src = shot.src;
                tImg.alt = shot.caption || `${proj.name} thumbnail ${i + 1}`;
                tb.appendChild(tImg);
                tb.addEventListener("click", () => show(i));
                thumbButtons.push(tb);
                thumbs.appendChild(tb);
            });
            body.appendChild(thumbs);
        }

        function show(idx) {
            currentIndex = (idx + screenshots.length) % screenshots.length;
            const current = screenshots[currentIndex];
            mainImg.src = current.src;
            mainImg.alt = current.caption || `${proj.name} screenshot ${currentIndex + 1}`;
            counter.textContent = `${currentIndex + 1} / ${screenshots.length}`;
            captionEl.textContent = current.caption || "";
            captionEl.hidden = !current.caption;
            thumbButtons.forEach((tb, i) => tb.classList.toggle("active", i === currentIndex));
        }

        function step(delta) {
            show(currentIndex + delta);
        }

        activeGalleryState = { step };
        show(0);

        modal.hidden = false;
        document.body.classList.add("modal-open");
        if (closeBtn) closeBtn.focus();
    }

    function openProjectModal(proj, triggerEl, projCfg) {
        const cfg = projCfg || {};
        const modal = document.getElementById("project-modal");
        const body = document.getElementById("project-modal-body");
        const closeBtn = document.getElementById("project-modal-close");
        if (!modal || !body) return;

        lastFocusedBeforeModal = triggerEl || document.activeElement;
        body.textContent = "";

        if (proj.category || proj.status) {
            const meta = el("div", "project-meta-row");
            if (proj.category) meta.appendChild(el("span", "badge", proj.category));
            if (proj.status) meta.appendChild(el("span", "badge badge-neutral", proj.status));
            body.appendChild(meta);
        }

        const title = el("h3", "modal-title", proj.name);
        title.id = "project-modal-title";
        body.appendChild(title);

        const descText = proj.detailedDescription || proj.shortDescription;
        if (descText) {
            const mDesc = el("p", "card-text");
            appendFormattedText(mDesc, descText);
            body.appendChild(mDesc);
        }

        if (Array.isArray(proj.features) && proj.features.length) {
            body.appendChild(el("div", "modal-section-label", cfg.modalHighlightsLabel || "Key Highlights"));
            const ul = el("ul", "modal-features-list");
            proj.features.forEach((feat) => {
                if (!feat) return;
                const li = el("li");
                li.appendChild(createIcon("check"));
                li.appendChild(el("span", "", feat));
                ul.appendChild(li);
            });
            body.appendChild(ul);
        }

        if (Array.isArray(proj.technologies) && proj.technologies.length) {
            body.appendChild(el("div", "modal-section-label", cfg.modalTechnologiesLabel || "Technologies"));
            const tags = el("div", "tech-tags");
            proj.technologies.forEach((t) => {
                if (t) tags.appendChild(el("span", "tech-tag", t));
            });
            body.appendChild(tags);
        }

        const btns = renderActionButtons(getProjectLinks(proj), `project-modal:${proj.name}`);
        if (btns.length) {
            body.appendChild(el("div", "modal-section-label", cfg.modalResourcesLabel || "Project Links"));
            const actions = el("div", "card-actions");
            btns.forEach((b) => actions.appendChild(b));
            body.appendChild(actions);
        }

        modal.hidden = false;
        document.body.classList.add("modal-open");
        if (closeBtn) closeBtn.focus();
    }

    function openImageModal(src, titleText, subtitleText, triggerEl) {
        const modal = document.getElementById("image-modal");
        const body = document.getElementById("image-modal-body");
        const closeBtn = document.getElementById("image-modal-close");
        if (!modal || !body) return;

        lastFocusedBeforeModal = triggerEl || document.activeElement;
        body.textContent = "";

        const title = el("h3", "modal-title", titleText || "Preview");
        title.id = "image-modal-title";
        body.appendChild(title);
        if (subtitleText) body.appendChild(el("div", "card-subtitle", subtitleText));

        const img = document.createElement("img");
        img.src = src;
        img.alt = titleText || "Certificate preview";
        img.className = "lightbox-image";
        body.appendChild(img);

        modal.hidden = false;
        document.body.classList.add("modal-open");
        if (closeBtn) closeBtn.focus();
    }

    /* ------------------------------------------------------------------------
       10. SCROLL UX, REVEAL, ACTIVE NAV & BACK TO TOP
       ------------------------------------------------------------------------ */
    function initScrollBehavior(data, navItems) {
        const header = document.getElementById("site-header");
        const progress = document.getElementById("scroll-progress");
        const backToTop = document.getElementById("back-to-top");

        const showProgress = !data.navigation || data.navigation.showScrollProgress !== false;
        const showTopBtn = !data.navigation || data.navigation.showBackToTop !== false;

        if (progress && !showProgress) progress.style.display = "none";

        if (backToTop) {
            backToTop.textContent = "";
            backToTop.appendChild(createIcon("arrow-up"));
            backToTop.addEventListener("click", () => {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
            });
        }

        // Scroll Reveal Observer
        const revealTargets = document.querySelectorAll(".reveal-section");
        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            revealTargets.forEach((sec) => sec.classList.add("is-visible"));
        } else {
            const revealObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
            );
            revealTargets.forEach((sec) => {
                if (!sec.hidden) revealObserver.observe(sec);
            });
        }

        const navLinks = Array.from(document.querySelectorAll(".nav-link"));

        function onScroll() {
            const scrollY = window.scrollY || window.pageYOffset;
            if (header) header.classList.toggle("scrolled", scrollY > 24);

            if (progress && showProgress) {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
                progress.style.width = `${pct}%`;
            }

            if (backToTop && showTopBtn) {
                backToTop.hidden = scrollY < 420;
            }

            // Active navigation highlight
            let currentId = navItems.length ? navItems[0].id : "";
            const offset = 140;
            for (let i = 0; i < navItems.length; i += 1) {
                const secEl = document.getElementById(navItems[i].id);
                if (secEl && !secEl.hidden && secEl.offsetTop - offset <= scrollY) {
                    currentId = navItems[i].id;
                }
            }

            navLinks.forEach((link) => {
                link.classList.toggle("active", link.dataset.sectionId === currentId);
            });
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    /* ------------------------------------------------------------------------
       11. SHARED AMBIENT WAVES, FLUID CURSOR TRAIL & 3D PHOTO/CARD INTERACTION
       ------------------------------------------------------------------------ */
    function attachCardTiltEffects(elements) {
        if (prefersReducedMotion || !isFinePointer || window.innerWidth < 1024) return;
        elements.forEach((card) => {
            if (card.dataset.tiltBound) return;
            card.dataset.tiltBound = "1";

            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const rotateY = (x - 0.5) * 6.5;
                const rotateX = (0.5 - y) * 6.5;
                card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }

    function initHeroProfileTilt(data) {
        const enabled = !data.settings || data.settings.enable3DTilt !== false;
        if (!enabled || prefersReducedMotion || !isFinePointer || window.innerWidth < 1024) return;

        const frame = document.getElementById("hero-profile-frame");
        const photoWrap = document.getElementById("hero-profile-photo-wrap");
        const visualContainer = frame ? frame.parentElement : null;
        if (!frame || !visualContainer) return;

        function updateTilt(clientX, clientY) {
            const rect = frame.getBoundingClientRect();
            const nx = Math.max(-0.7, Math.min(0.7, (clientX - (rect.left + rect.width / 2)) / rect.width));
            const ny = Math.max(-0.7, Math.min(0.7, (clientY - (rect.top + rect.height / 2)) / rect.height));
            frame.classList.add("is-interacting");
            frame.style.transform = `perspective(900px) rotateX(${(-ny * 10).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;

            if (photoWrap) {
                const px = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
                const py = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
                photoWrap.style.setProperty("--light-x", `${px.toFixed(1)}%`);
                photoWrap.style.setProperty("--light-y", `${py.toFixed(1)}%`);
                photoWrap.style.setProperty("--light-opacity", "1");
            }
        }

        function resetTilt() {
            frame.classList.remove("is-interacting");
            frame.style.transform = "";
            if (photoWrap) {
                photoWrap.style.setProperty("--light-opacity", "0");
            }
        }

        visualContainer.addEventListener("pointermove", (e) => updateTilt(e.clientX, e.clientY), { passive: true });
        visualContainer.addEventListener("pointerleave", resetTilt, { passive: true });
    }

    /**
     * Single shared requestAnimationFrame loop + single pointermove listener
     * powering both full-page Ambient Energy Waves (with gentle pointer
     * displacement) and the short fluid Cursor Trail.
     */
    function initAmbientEffects(data) {
        const settings = (data && data.settings) || {};
        const wavesEnabled = settings.enableWaves !== false;
        const trailEnabled =
            settings.enableCursorTrail !== false &&
            !prefersReducedMotion &&
            isFinePointer &&
            window.innerWidth >= 1024;

        const wavesCanvas = document.getElementById("ambient-waves-canvas");
        const trailCanvas = document.getElementById("cursor-trail-canvas");

        const wavesCtx = wavesCanvas && wavesEnabled ? wavesCanvas.getContext("2d") : null;
        const trailCtx = trailCanvas && trailEnabled ? trailCanvas.getContext("2d") : null;

        if (wavesCanvas && !wavesEnabled) wavesCanvas.style.display = "none";
        if (trailCanvas && !trailEnabled) trailCanvas.style.display = "none";

        if (!wavesCtx && !trailCtx) return;

        let viewW = window.innerWidth;
        let viewH = window.innerHeight;
        let rafId = null;

        const pointer = {
            x: viewW * 0.5,
            y: viewH * 0.4,
            smoothX: viewW * 0.5,
            smoothY: viewH * 0.4,
            vx: 0,
            vy: 0,
            active: false,
            lastMoveAt: 0
        };

        // Pre-allocated procedural 2D value-noise lookup tables for organic evolving fog
        const PERM = new Uint8Array(512);
        const NOISE_VAL = new Float32Array(256);
        for (let i = 0; i < 256; i += 1) {
            PERM[i] = i;
            // Deterministic pseudo-random table (consistent, zero runtime allocations)
            const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
            NOISE_VAL[i] = s - Math.floor(s);
        }
        for (let i = 255; i > 0; i -= 1) {
            const s = Math.sin(i * 45.164 + 19.37) * 19341.23;
            const j = Math.floor((s - Math.floor(s)) * (i + 1));
            const tmp = PERM[i];
            PERM[i] = PERM[j];
            PERM[j] = tmp;
        }
        for (let i = 0; i < 256; i += 1) {
            PERM[i + 256] = PERM[i];
        }

        function sampleNoise2D(x, y) {
            const xi = Math.floor(x);
            const yi = Math.floor(y);
            const xf = x - xi;
            const yf = y - yi;
            const u = xf * xf * (3 - 2 * xf);
            const v = yf * yf * (3 - 2 * yf);
            const X = xi & 255;
            const Y = yi & 255;
            const aa = NOISE_VAL[(PERM[X] + Y) & 255];
            const ab = NOISE_VAL[(PERM[X] + Y + 1) & 255];
            const ba = NOISE_VAL[(PERM[(X + 1) & 255] + Y) & 255];
            const bb = NOISE_VAL[(PERM[(X + 1) & 255] + Y + 1) & 255];
            const x1 = aa + u * (ba - aa);
            const x2 = ab + u * (bb - ab);
            return x1 + v * (x2 - x1);
        }

        // Shared Eulerian fluid velocity + advected displacement field (24x14 coarse grid)
        // Guides BOTH the organic fog and suspended particles smoothly along cursor motion
        const FLOW_W = 24;
        const FLOW_H = 14;
        const FLOW_LEN = FLOW_W * FLOW_H;
        const flowVx = new Float32Array(FLOW_LEN);
        const flowVy = new Float32Array(FLOW_LEN);
        const flowVxTmp = new Float32Array(FLOW_LEN);
        const flowVyTmp = new Float32Array(FLOW_LEN);
        const dispX = new Float32Array(FLOW_LEN);
        const dispY = new Float32Array(FLOW_LEN);

        function sampleGrid(grid, u, v) {
            const gx = Math.max(0, Math.min(FLOW_W - 1.001, u * (FLOW_W - 1)));
            const gy = Math.max(0, Math.min(FLOW_H - 1.001, v * (FLOW_H - 1)));
            const x0 = Math.floor(gx);
            const y0 = Math.floor(gy);
            const x1 = x0 + 1;
            const y1 = y0 + 1;
            const tx = gx - x0;
            const ty = gy - y0;
            const r0 = y0 * FLOW_W;
            const r1 = y1 * FLOW_W;
            const a = grid[r0 + x0] + tx * (grid[r0 + x1] - grid[r0 + x0]);
            const b = grid[r1 + x0] + tx * (grid[r1 + x1] - grid[r1 + x0]);
            return a + ty * (b - a);
        }

        // Subtle suspended particles integrated with the fog flow field (no heap allocs in loop)
        const MAX_PARTICLES = 36;
        const particles = [];
        for (let i = 0; i < MAX_PARTICLES; i += 1) {
            const s1 = Math.sin(i * 17.31 + 1.1) * 43758.5453;
            const s2 = Math.sin(i * 31.73 + 4.7) * 29431.17;
            const s3 = Math.sin(i * 53.19 + 2.3) * 18432.91;
            particles.push({
                u: s1 - Math.floor(s1),
                v: s2 - Math.floor(s2),
                vx: 0,
                vy: 0,
                radius: 1.2 + (s3 - Math.floor(s3)) * 1.5,
                baseAlpha: 0.16 + ((i % 5) / 5) * 0.22,
                phase: i * 0.77,
                cyanMix: (i % 3) * 0.5
            });
        }

        // Lightweight offscreen buffer for smooth upscaled organic fog mist
        const fogCanvas = document.createElement("canvas");
        const fogCtx = fogCanvas.getContext ? fogCanvas.getContext("2d") : null;
        let fogW = 88;
        let fogH = 50;
        let fogImageData = null;

        const trailPoints = [];
        const MAX_TRAIL_POINTS = 12;
        const MAX_TRAIL_LENGTH = 64;

        function sizeCanvases() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            viewW = window.innerWidth;
            viewH = window.innerHeight;

            if (wavesCanvas && wavesCtx) {
                wavesCanvas.width = Math.floor(viewW * dpr);
                wavesCanvas.height = Math.floor(viewH * dpr);
                wavesCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

                if (fogCtx) {
                    const aspect = viewW / Math.max(1, viewH);
                    fogH = viewW < 768 ? 40 : 52;
                    fogW = Math.max(48, Math.min(110, Math.round(fogH * aspect)));
                    fogCanvas.width = fogW;
                    fogCanvas.height = fogH;
                    fogImageData = fogCtx.createImageData(fogW, fogH);
                }
            }
            if (trailCanvas && trailCtx) {
                const allowTrail = !prefersReducedMotion && isFinePointer && viewW >= 1024;
                trailCanvas.style.display = allowTrail ? "block" : "none";
                if (allowTrail) {
                    trailCanvas.width = Math.floor(viewW * dpr);
                    trailCanvas.height = Math.floor(viewH * dpr);
                    trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
                } else {
                    trailPoints.length = 0;
                }
            }
        }

        function updateSharedFlowField(allowFlow) {
            const prevSmoothX = pointer.smoothX;
            const prevSmoothY = pointer.smoothY;
            pointer.smoothX += (pointer.x - pointer.smoothX) * 0.36;
            pointer.smoothY += (pointer.y - pointer.smoothY) * 0.36;

            const sinceMove = performance.now() - pointer.lastMoveAt;
            if (allowFlow && pointer.active && sinceMove < 95) {
                pointer.vx = pointer.smoothX - prevSmoothX;
                pointer.vy = pointer.smoothY - prevSmoothY;
            } else {
                pointer.vx *= 0.80;
                pointer.vy *= 0.80;
            }

            const speed = Math.hypot(pointer.vx, pointer.vy);
            if (allowFlow && speed > 0.25) {
                const pu = pointer.smoothX / Math.max(1, viewW);
                const pv = pointer.smoothY / Math.max(1, viewH);
                const dirX = pointer.vx / speed;
                const dirY = pointer.vy / speed;
                const injectMag = Math.min(0.024, speed * 0.00085);
                const radiusSq = 0.048; // Normalized radius squared (~0.22 of screen)

                for (let fy = 0; fy < FLOW_H; fy += 1) {
                    const gv = fy / (FLOW_H - 1);
                    const dv = gv - pv;
                    const row = fy * FLOW_W;
                    for (let fx = 0; fx < FLOW_W; fx += 1) {
                        const gu = fx / (FLOW_W - 1);
                        const du = gu - pu;
                        const dSq = du * du + dv * dv;
                        if (dSq < radiusSq) {
                            const w = 1 - dSq / radiusSq;
                            const smoothW = w * w;
                            // Fluid guidance: forward carry along cursor direction + gentle lateral parting around flanks (zero explosion/radial push)
                            const ahead = du * dirX + dv * dirY;
                            const flank = du * -dirY + dv * dirX;
                            const partFactor = ahead > 0 ? smoothW * 0.48 : 0;
                            const steerX = dirX * smoothW - dirY * flank * partFactor * 2.2;
                            const steerY = dirY * smoothW + dirX * flank * partFactor * 2.2;

                            const c = row + fx;
                            flowVx[c] += steerX * injectMag;
                            flowVy[c] += steerY * injectMag;
                        }
                    }
                }
            }

            // Gentle spatial diffusion + momentum damping across shared fluid grid
            for (let fy = 0; fy < FLOW_H; fy += 1) {
                const row = fy * FLOW_W;
                const up = Math.max(0, fy - 1) * FLOW_W;
                const dn = Math.min(FLOW_H - 1, fy + 1) * FLOW_W;
                for (let fx = 0; fx < FLOW_W; fx += 1) {
                    const c = row + fx;
                    const lt = row + Math.max(0, fx - 1);
                    const rt = row + Math.min(FLOW_W - 1, fx + 1);
                    const avgVx = (flowVx[lt] + flowVx[rt] + flowVx[up + fx] + flowVx[dn + fx]) * 0.25;
                    const avgVy = (flowVy[lt] + flowVy[rt] + flowVy[up + fx] + flowVy[dn + fx]) * 0.25;
                    flowVxTmp[c] = (flowVx[c] * 0.84 + avgVx * 0.16) * 0.935;
                    flowVyTmp[c] = (flowVy[c] * 0.84 + avgVy * 0.16) * 0.935;
                }
            }

            for (let i = 0; i < FLOW_LEN; i += 1) {
                flowVx[i] = flowVxTmp[i];
                flowVy[i] = flowVyTmp[i];
                // Advected fog coordinate displacement relaxes gradually back to neutral flow
                dispX[i] = Math.max(-0.55, Math.min(0.55, dispX[i] * 0.972 + flowVx[i] * 2.2));
                dispY[i] = Math.max(-0.55, Math.min(0.55, dispY[i] * 0.972 + flowVy[i] * 2.2));
            }
        }

        function drawAmbientWaves(timeSec) {
            if (!wavesCtx || !fogCtx || !fogImageData) return;

            const isLight = document.documentElement.getAttribute("data-theme") === "light";
            const allowFlow = isFinePointer && viewW >= 768 && !prefersReducedMotion;

            updateSharedFlowField(allowFlow);

            const dataBuf = fogImageData.data;
            const scaleX = 2.75 / fogW;
            const scaleY = 1.95 / fogH;

            // Multi-angle non-dominant phase vectors so fog gathers, drifts, dissolves & reforms organically
            const ax1 = Math.sin(timeSec * 0.13) * 0.85 + Math.cos(timeSec * 0.07) * 0.45;
            const ay1 = Math.cos(timeSec * 0.11 + 1.4) * 0.85 + Math.sin(timeSec * 0.06) * 0.45;
            const ax2 = Math.cos(timeSec * 0.10 + 2.8) * 0.90;
            const ay2 = Math.sin(timeSec * 0.14 + 0.9) * 0.90;
            const bx1 = Math.sin(timeSec * 0.08 + 4.1) * 0.95;
            const by1 = Math.cos(timeSec * 0.09 + 2.2) * 0.95;
            const bx2 = Math.cos(timeSec * 0.12 + 5.3) * 0.75;
            const by2 = Math.sin(timeSec * 0.10 + 3.7) * 0.75;

            let idx = 0;
            for (let gy = 0; gy < fogH; gy += 1) {
                const vNorm = gy / Math.max(1, fogH - 1);
                const nyBase = gy * scaleY;

                for (let gx = 0; gx < fogW; gx += 1) {
                    const uNorm = gx / Math.max(1, fogW - 1);
                    // Sample fluid advection displacement so fog bends and flows smoothly with cursor
                    const dxFlow = allowFlow ? sampleGrid(dispX, uNorm, vNorm) : 0;
                    const dyFlow = allowFlow ? sampleGrid(dispY, uNorm, vNorm) : 0;

                    const nx = gx * scaleX - dxFlow;
                    const ny = nyBase - dyFlow;

                    const wx = sampleNoise2D(nx * 0.95 + ax1, ny * 0.95 + ay1) - 0.5;
                    const wy = sampleNoise2D(nx * 0.95 + ax2 + 5.2, ny * 0.95 + ay2 + 1.7) - 0.5;

                    const f1 = sampleNoise2D(nx + wx * 1.45 + bx1, ny + wy * 1.45 + by1);
                    const f2 = sampleNoise2D(nx * 2.05 - wx * 0.95 + bx2, ny * 2.05 + wy * 0.95 + by2);
                    const f3 = sampleNoise2D(nx * 3.4 + wy * 0.65 - ay1, ny * 3.4 - wx * 0.65 + ax2);

                    let density = (f1 * 0.58 + f2 * 0.28 + f3 * 0.14 - 0.36) / 0.62;
                    if (density <= 0) {
                        dataBuf[idx] = 0;
                        dataBuf[idx + 1] = 0;
                        dataBuf[idx + 2] = 0;
                        dataBuf[idx + 3] = 0;
                    } else {
                        if (density > 1) density = 1;
                        const smooth = density * density * (3 - 2 * density);

                        if (isLight) {
                            dataBuf[idx] = Math.round(37 - smooth * 14);
                            dataBuf[idx + 1] = Math.round(99 + smooth * 66);
                            dataBuf[idx + 2] = Math.round(235 + smooth * 10);
                            dataBuf[idx + 3] = Math.round(smooth * 24);
                        } else {
                            dataBuf[idx] = Math.round(24 + smooth * 34);
                            dataBuf[idx + 1] = Math.round(88 + smooth * 104);
                            dataBuf[idx + 2] = Math.round(220 + smooth * 28);
                            dataBuf[idx + 3] = Math.round(smooth * 64);
                        }
                    }
                    idx += 4;
                }
            }

            fogCtx.putImageData(fogImageData, 0, 0);
            wavesCtx.clearRect(0, 0, viewW, viewH);
            wavesCtx.save();
            wavesCtx.imageSmoothingEnabled = true;
            wavesCtx.imageSmoothingQuality = "high";
            wavesCtx.drawImage(fogCanvas, 0, 0, viewW, viewH);

            // Render subtle suspended particles following the exact same coordinated flow field
            const activeParticles = viewW < 768 ? 16 : MAX_PARTICLES;
            for (let i = 0; i < activeParticles; i += 1) {
                const p = particles[i];
                if (!prefersReducedMotion) {
                    const fx = allowFlow ? sampleGrid(flowVx, p.u, p.v) : 0;
                    const fy = allowFlow ? sampleGrid(flowVy, p.u, p.v) : 0;

                    // Local organic mist curl from the same evolving noise field
                    const nAngle = sampleNoise2D(p.u * 2.4 + ax1 * 0.5, p.v * 2.4 + ay1 * 0.5) * Math.PI * 2;
                    const driftU = Math.cos(nAngle) * 0.00022;
                    const driftV = Math.sin(nAngle) * 0.00022;

                    p.vx = p.vx * 0.90 + (driftU + fx * 0.42) * 0.16;
                    p.vy = p.vy * 0.90 + (driftV + fy * 0.42) * 0.16;

                    p.u += p.vx;
                    p.v += p.vy;
                    if (p.u < -0.02) p.u += 1.04;
                    else if (p.u > 1.02) p.u -= 1.04;
                    if (p.v < -0.02) p.v += 1.04;
                    else if (p.v > 1.02) p.v -= 1.04;
                }

                const px = p.u * viewW;
                const py = p.v * viewH;
                const pulse = 0.72 + 0.28 * Math.sin(timeSec * 0.8 + p.phase);
                const alpha = p.baseAlpha * pulse * (isLight ? 0.46 : 1);
                const r = p.radius;

                const rgb = isLight
                    ? (p.cyanMix > 0.4 ? "14, 165, 233" : "37, 99, 235")
                    : (p.cyanMix > 0.4 ? "103, 232, 249" : "56, 189, 248");

                // Soft feathered mist mote (subtle glow, no sharp star points)
                wavesCtx.beginPath();
                wavesCtx.arc(px, py, r * 2.2, 0, Math.PI * 2);
                wavesCtx.fillStyle = `rgba(${rgb}, ${(alpha * 0.22).toFixed(3)})`;
                wavesCtx.fill();

                wavesCtx.beginPath();
                wavesCtx.arc(px, py, r, 0, Math.PI * 2);
                wavesCtx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                wavesCtx.fill();
            }

            wavesCtx.restore();
        }

        function drawCursorTrail(now) {
            if (!trailCtx || !trailCanvas || trailCanvas.style.display === "none") return;
            trailCtx.clearRect(0, 0, viewW, viewH);

            const isMoving = pointer.active && now - pointer.lastMoveAt < 55;

            if (!isMoving && trailPoints.length > 0) {
                // Smoothly contract tail into pointer head and disappear when stopped
                for (let i = 0; i < trailPoints.length; i += 1) {
                    trailPoints[i].x += (pointer.x - trailPoints[i].x) * 0.34;
                    trailPoints[i].y += (pointer.y - trailPoints[i].y) * 0.34;
                }
                trailPoints.shift();
            }

            if (trailPoints.length < 2) return;

            const isLight = document.documentElement.getAttribute("data-theme") === "light";
            const rgb = isLight ? "29, 78, 216" : "56, 189, 248";
            const idleFade = isMoving ? 1 : Math.min(1, trailPoints.length / 6);

            trailCtx.lineCap = "round";
            trailCtx.lineJoin = "round";

            for (let i = 1; i < trailPoints.length; i += 1) {
                const t = i / (trailPoints.length - 1);
                const p0 = trailPoints[i - 1];
                const p1 = trailPoints[i];
                trailCtx.beginPath();
                trailCtx.moveTo(p0.x, p0.y);
                trailCtx.lineTo(p1.x, p1.y);
                trailCtx.strokeStyle = `rgba(${rgb}, ${(t * 0.58 * idleFade).toFixed(3)})`;
                trailCtx.lineWidth = 0.4 + t * 1.9;
                trailCtx.stroke();
            }
        }

        function trimTrailToMaxLength() {
            while (trailPoints.length > MAX_TRAIL_POINTS) {
                trailPoints.shift();
            }
            let total = 0;
            for (let i = trailPoints.length - 1; i > 0; i -= 1) {
                const dx = trailPoints[i].x - trailPoints[i - 1].x;
                const dy = trailPoints[i].y - trailPoints[i - 1].y;
                total += Math.hypot(dx, dy);
                if (total > MAX_TRAIL_LENGTH) {
                    trailPoints.splice(0, i);
                    break;
                }
            }
        }

        // Single shared pointermove listener for both wave displacement & cursor trail
        if (isFinePointer && !prefersReducedMotion) {
            window.addEventListener(
                "pointermove",
                (e) => {
                    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
                    const now = performance.now();
                    pointer.x = e.clientX;
                    pointer.y = e.clientY;
                    pointer.active = true;
                    pointer.lastMoveAt = now;

                    if (trailCtx && viewW >= 1024) {
                        const last = trailPoints[trailPoints.length - 1];
                        if (!last || Math.hypot(pointer.x - last.x, pointer.y - last.y) >= 2) {
                            trailPoints.push({ x: pointer.x, y: pointer.y });
                            trimTrailToMaxLength();
                        }
                    }
                },
                { passive: true }
            );

            document.addEventListener("pointerleave", () => {
                pointer.active = false;
            });
        }

        function tickEffects(now) {
            try {
                if (document.hidden) {
                    rafId = null;
                    return;
                }
                const timeSec = now * 0.001;
                drawAmbientWaves(timeSec);
                drawCursorTrail(now);
                rafId = window.requestAnimationFrame(tickEffects);
            } catch (err) {
                console.warn("[portfolio] Ambient visual effect paused safely:", err);
                if (rafId) window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        sizeCanvases();

        // Reduced motion or mobile/touch: draw single calm static ambient wave frame (0 continuous loop CPU)
        if (prefersReducedMotion || (!isFinePointer && viewW < 768)) {
            drawAmbientWaves(0);
            return;
        }

        // On mobile viewport with fine pointer off, draw static frame; on desktop run shared rAF loop
        if (viewW < 768 && !isFinePointer) {
            drawAmbientWaves(0);
        } else {
            rafId = window.requestAnimationFrame(tickEffects);
        }

        let resizeTimer = null;
        window.addEventListener("resize", () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
                sizeCanvases();
                if (prefersReducedMotion || (!isFinePointer && viewW < 768)) {
                    if (rafId) {
                        window.cancelAnimationFrame(rafId);
                        rafId = null;
                    }
                    drawAmbientWaves(0);
                } else if (!rafId && !document.hidden) {
                    rafId = window.requestAnimationFrame(tickEffects);
                }
            }, 180);
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden && rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!document.hidden && !rafId && !prefersReducedMotion) {
                if (isFinePointer || viewW >= 768) {
                    rafId = window.requestAnimationFrame(tickEffects);
                }
            }
        });
    }

    /* ------------------------------------------------------------------------
       12. APPLICATION BOOTSTRAP
       ------------------------------------------------------------------------ */
    function initPortfolio() {
        const data = typeof portfolioData !== "undefined" ? portfolioData : null;
        if (!validatePortfolioData(data)) {
            const main = document.getElementById("main-content");
            if (main) {
                const err = el("div", "container", "Portfolio data could not be loaded. Check data.js for syntax errors.");
                err.style.padding = "6rem 1.5rem";
                main.appendChild(err);
            }
            return;
        }

        initTheme(data);
        renderMetadataAndBrand(data);

        const navItems = [];
        if (renderHero(data)) navItems.push({ id: "hero", label: getNavLabel("hero", "Home", data) });
        if (renderAbout(data)) navItems.push({ id: "about", label: getNavLabel("about", "About", data) });
        if (renderSkills(data)) navItems.push({ id: "skills", label: getNavLabel("skills", "Skills", data) });
        if (renderProjects(data)) navItems.push({ id: "projects", label: getNavLabel("projects", "Projects", data) });
        if (renderTraining(data)) navItems.push({ id: "training", label: getNavLabel("training", "Training", data) });
        if (renderCertifications(data)) navItems.push({ id: "certifications", label: getNavLabel("certifications", "Certifications", data) });
        if (renderAchievements(data)) navItems.push({ id: "achievements", label: getNavLabel("achievements", "Achievements", data) });
        if (renderEducation(data)) navItems.push({ id: "education", label: getNavLabel("education", "Education", data) });
        if (renderCurrentlyLearning(data)) navItems.push({ id: "learning", label: getNavLabel("learning", "Learning", data) });

        const customNavItems = renderCustomSections(data);
        customNavItems.forEach((item) => navItems.push(item));

        if (renderContact(data)) navItems.push({ id: "contact", label: getNavLabel("contact", "Contact", data) });

        renderFooter(data);
        applyAlternatingSurfaces();
        renderNavigation(navItems);
        setupModals();
        initScrollBehavior(data, navItems);
        initHeroProfileTilt(data);
        initAmbientEffects(data);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPortfolio);
    } else {
        initPortfolio();
    }
})();
