# Prasanna Chukka — Portfolio Website

Personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **React Icons**.

## Features

- Dark obsidian / purple / electric blue glassmorphism theme with a smooth **Dark / Light toggle**
- Animated Hero section with cycling roles, developer profile console, and **View / Download Resume** buttons
- Responsive sticky glass navigation bar with active-section tracking and mobile slide-down menu
- **Education** section featuring NSRIT B.Tech CSE (AI & ML) and an animated **9.11 CGPA** progress ring
- Filterable **Skills** matrix with technology icons across Programming, Frontend, Backend, AI/ML, Databases, and Cloud
- Alternating **Internship Timeline** (CodeCraft Agentic AI, MSME Python Full Stack, Dexterity AI)
- Interactive **Projects Showcase** with category filters, bespoke visual previews, and an accessible **Architecture Modal**
- **Achievements & Certifications** section (strictly grounded in verified milestones)
- **Coding Profiles** section featuring live GitHub API stats + recent repos (with graceful fallback) and LeetCode profile link
- **Contact** section with one-click email copy toast and a working mailto draft form
- SEO metadata, Open Graph tags, JSON-LD `Person` schema, and custom SVG monogram favicon

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Easy Customization

All content, links, dates, certifications, and editable project GitHub URL placeholders live in one file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js)

Search for `EDITABLE` comments inside that file to:
1. Add verified GitHub URLs for **Smart Refrigerator** and **College Event Management (AWS)**
2. Fill in exact internship dates or degree graduation years
3. Add credential verification URLs for certifications or new awards
