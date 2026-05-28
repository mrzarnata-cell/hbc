# Implementation Plan: Haoua Beauty Center Website

## Overview
A single-page static website for a beauty center business with contact form, services showcase, gallery, and Instagram integration. Deployed as plain HTML/CSS/JS for zero-cost hosting.

## Requirements
- Responsive design (mobile, tablet, desktop)
- Contact form with Gmail fallback
- Services section showcasing offerings
- Photo gallery
- Instagram link integration
- Smooth navigation and modern aesthetics

## Architecture
```
haoua-beautycenter/
  index.html          — Main page (all sections)
  styles.css          — All styling
  script.js           — Mobile menu + form handling
  assets/             — (future) gallery images
```

## Implementation Steps

### Phase 1: Scaffold & Structure
1. Create index.html with all semantic sections (Header, Hero, About, Services, Gallery, Contact, Footer)
2. Create styles.css with design system (variables, typography, layout)
3. Create script.js with mobile nav and form logic

### Phase 2: Content & Polish
4. Add placeholder gallery items (user will replace with real photos)
5. Wire contact form → mailto Gmail fallback
6. Add Instagram external link

## Risks
- Gallery has placeholder slots — user must supply images
- Contact form uses mailto: protocol (opens email client) unless Formspree is configured
