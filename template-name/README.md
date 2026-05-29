# CoHub - Premium Co-Working Space & Business Incubator Website Template

CoHub is a ThemeForest-grade premium, fully responsive, and highly accessible frontend template for modern co-working operators and startup incubators. 

Built using clean, semantic HTML5, Vanilla CSS3, and modern ES6+ JavaScript. It features an integrated User & Admin dashboard, client-side validation, full RTL layout mirroring, light/dark mode preference engines, and strict WCAG 2.1 AA keyboard/contrast optimizations.

---

## File Structure

```
template-name/
├── assets/
│   ├── css/
│   │   ├── style.css       (Core variables, layout grids, components)
│   │   ├── dark-mode.css   (Theme overrides)
│   │   └── rtl.css         (Mirroring alignment rules)
│   ├── js/
│   │   ├── main.js         (Global interactions: theme, language, modal)
│   │   ├── dashboard.js    (Portal analytics canvas charts, mock database states)
│   │   └── plugins/
│   ├── images/
│   └── fonts/
├── pages/
│   ├── index.html          (Homepage showcase)
│   ├── about.html          (Mission & timeline)
│   ├── spaces.html         (Desks catalog & comparisons)
│   ├── booking.html        (Multi-step checkout workflow)
│   ├── events.html         (Calendar list & RSVP modal)
│   ├── pricing.html        (Pricing cycle toggle grid)
│   ├── community.html      (Incubator startup directories)
│   ├── dashboard.html      (Interactive User & Admin portals)
│   ├── contact.html        (Validated contact forms & mock maps)
│   ├── faq.html            (Instant keyword query FAQ)
│   ├── blog.html           (SaaS tips grid)
│   ├── 404.html            (Desk locator interactive fallback)
│   └── coming-soon.html    (Countdown pre-registration launch)
├── sitemap.xml             (SEO crawling schema)
├── robots.txt              (Indexing preferences)
└── README.md
```

---

## Features Built-In

1. **Light/Dark Mode Toggles:** Auto-detects user operating system preferences. Saves selected state to `localStorage` to persist across navigations.
2. **RTL Support:** Toggles dynamic directional mirrors on alignment, margins, text flow, and icon orientations.
3. **WCAG 2.1 AA Accessibility:** Focus traps on modals, label-to-input association tags, unique visual tab states, and screen reader-friendly navigation skip shortcuts.
4. **SaaS Dashboard (User & Admin views):**
   - **User View:** Quick booking widget inputs, invoice lists, and upcoming reservation trackers.
   - **Admin View:** Total revenue trends, occupancy donut distributions rendered dynamically via HTML5 Canvas charts, and live activity notification alerts.
5. **Real-time Client Val:** Verifies emails, input lengths, and required selections instantly.

---

## Setup & Running

1. **Local View:** Since this template is built with standard absolute/relative paths, you can open any of the HTML pages (e.g., `pages/index.html`) directly inside a web browser.
2. **Development Server:** You can run it via a simple HTTP server to simulate Stripe or other mock payment forms:
   ```bash
   npx serve ./pages
   ```
   Or use the Live Server extensions in code editors.
