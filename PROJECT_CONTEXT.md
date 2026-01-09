# Brain Health Toolkit - Project Context

## Project Overview

The **Derby and Derbyshire Brain Health Toolkit** is an interactive, educational web application designed to promote brain health awareness and dementia risk reduction. It's a partnership-created resource that presents evidence-based information about how individuals can reduce their dementia risk through lifestyle changes.

**Key Message**: Up to 40% of dementia cases could be prevented or delayed through lifestyle modifications.

## Technology Stack

- **HTML5** - Page structure (11 pages total)
- **CSS3** - Styling, responsive design, animations, color themes
- **Vanilla JavaScript** - No frameworks, pure JS for DOM manipulation, fetch API, event handling
- **CSV** - Lightweight data format for support links
- **External Services**:
  - Google Fonts (Poppins)
  - Bootstrap Icons (CDN)
  - YouTube embeds

## Project Structure

```
brain_health_toolkit/
├── index.html                          (Main landing page - 370 lines)
├── additional-resources.html            (Standalone hub for downloadable resources)
├── .claude/
│   └── settings.local.json             (Claude Code permissions)
├── data/
│   ├── support-links.csv               (Dynamic support links data)
│   └── additional-resources.csv        (External materials listed on additional resources page)
├── images/
│   ├── brain_health_toolkit_banner.png
│   ├── brain_health_toolkit_aruk.png
│   ├── *.jpeg (9 themed images)
│   └── legacy/ (old design assets & PSDs)
├── Subpages (11 HTML pages)
├── Script files (JavaScript)
├── Style files (CSS)
└── Documentation (MD, PDF)
```

## Key Files

### Documentation
- **`SUPPORT_LINKS_FROM_CSV.md`** - Technical guide for CSV-based support links system
- **`PROJECT_CONTEXT.md`** - This file

### Data Files
- **`data/support-links.csv`** - Central database for all support service links across all pages
  - **Columns**: `Service Name`, `Description`, `Coverage`, `Link`, `Page`, `Section`, `Search Tags`
  - **Coverage values**: `Derby`, `Derbyshire`, or `Derbyshire and Derby` (automatically renders colored badges)
  - **Page values**: Match HTML filename without extension (e.g., `keep-mentally-active`, `move-your-body`)
  - **Section values**: Match the specific tab/section within the page (e.g., `keep learning throughout life`, `be physically active`)
  - Single CSV file for all pages - easier maintenance and enables future search/directory functionality

### HTML Pages (11 total)

| File | Purpose | Body Class | Theme Color |
|------|---------|------------|-------------|
| `index.html` | Main landing page with 9 action areas, videos, resources, glossary | - | Multi-color |
| `additional-resources.html` | Curated printable/downloadable assets | `theme-additional` | Purple |
| `move-your-body.html` | Physical activity & clean air | `theme-move` | Green (#27AE60) |
| `keep-mentally-active.html` | Mental health and cognitive stimulation | `theme-mental` | Amber (#F39C12) |
| `eat-for-your-brain.html` | Nutrition and weight management | `theme-eat` | Orange (#E67E22) |
| `stay-connected.html` | Social connection & community engagement | `theme-connect` | Teal (#1ABC9C) |
| `hearing-and-vision.html` | Sensory health monitoring | `theme-senses` | Blue (#3498DB) |
| `manage-conditions.html` | Managing chronic health conditions | `theme-health` | Red (#E74C3C) |
| `sleep-well.html` | Sleep hygiene and rest | `theme-sleep` | Purple (#8E44AD) |
| `protect-your-head.html` | Injury prevention | `theme-protect` | Slate (#34495E) |
| `stop-smoking-alcohol.html` | Substance use reduction | `theme-smoking-alcohol` | Red (#C0392B) |
| `csvtest.html` | Demo/test page for CSV functionality | - | - |

### JavaScript Files

- **`script.js`** (340 lines)
- **`additional-resources.js`**
  - Loads `additional-resources.csv` and renders organisation cards with icons
  - Reuses support link card styling for consistency
  - Mobile nav toggle
  - Smooth scrolling
  - Scroll effects
  - Intersection Observer for animations
  - Brain health card click handlers

- **`tabs.js`** (70 lines)
  - Tab navigation system for subpages
  - Keyboard accessibility (arrow key support)
  - ARIA attributes for screen readers

- **`accessibility-controls.js`**
  - Font scaling controls (A / A+ / A++) applied via root CSS variables
  - High-contrast mode toggle with theme-wide overrides
  - localStorage persistence so preferences stick across page visits

- **`support-links.js`**
  - CSV fetching and parsing
  - Dynamic support link card generation
  - Page and section filtering
  - Theme-aware card rendering
  - XSS protection with HTML escaping

### Stylesheets (2,376 lines total)

- **`styles.css`** (1,564 lines)
  - Main styling: header/nav, hero sections, cards, grid layouts
  - Responsive design
  - Color themes
  - Buttons, footer

- **`subpage-styles.css`** (812 lines)
  - Specialized styling for subpages
  - Theme variants
  - Tab content layouts
  - Section styling
  - Responsive adjustments

### Media Assets

- **PDF**: `your_brain_is_incredible_poster.pdf` - Featured poster resource
- **Images** (3.7 MB total):
  - 9 thematic JPEGs (172-257 KB each) for the 9 brain health areas
  - 2 PNGs for banner and ARUK campaign
  - Legacy folder with older design assets, Photoshop files, and placeholder images

## The 9 Brain Health Areas

1. **Move Your Body** - Physical activity and clean air (Green #27AE60)
2. **Keep Mentally Active** - Cognitive stimulation (Amber #F39C12)
3. **Eat for Your Brain** - Nutrition and weight management (Orange #E67E22)
4. **Stay Connected** - Social connection (Teal #1ABC9C)
5. **Look After Hearing & Vision** - Sensory health (Blue #3498DB)
6. **Manage Conditions** - Chronic health management (Red #E74C3C)
7. **Sleep Well** - Sleep hygiene (Purple #8E44AD)
8. **Protect Your Head** - Injury prevention (Slate #34495E)
9. **Stop Smoking & Cut Down Alcohol** - Substance use reduction (Red #C0392B)

## Key Features

### 1. Dynamic Support Links System

**Architecture:**
- Single CSV file (`data/support-links.csv`) feeds all pages
- JavaScript (`support-links.js`) automatically loads and filters links by page and section
- Beautiful card-based UI with theme-aware styling
- No HTML editing needed - just update CSV and upload to server

**CSV Structure:**
```csv
Service Name,Description,Coverage,Link,Page,Section,Search Tags
Adult Community Education,"Description here...",Derbyshire,https://example.com,keep-mentally-active,keep learning throughout life,education learning
```

**Coverage Badges (Automatic):**
- `Derby` → Teal badge (#007363) displaying "Derby"
- `Derbyshire` → Purple badge (#92278f) displaying "Derbyshire"
- `Derbyshire and Derby` → Two stacked badges (purple "Derbyshire" + teal "Derby")
- **District names** (Amber Valley, Bolsover, Chesterfield, Derbyshire Dales, Erewash, High Peak, North East Derbyshire, South Derbyshire) → Purple badge (#92278f) displaying the district name as-is
- `Chesterfield and North East Derbyshire` → Two stacked purple badges ("Chesterfield" + "North East Derbyshire")

**Implementation:**
- Each page needs container element: `<div id="support-links-{section-id}"></div>`
- Each page needs `<script src="support-links.js"></script>` before closing `</body>`
- JavaScript auto-detects page via body class and loads appropriate links
- Includes XSS protection with `escapeHtml()` function

**Pages with CSV Support (Completed):**
1. **keep-mentally-active.html**
   - Section: `keep learning throughout life` → Container: `#support-links-learning`
   - Section: `look after your mental health` → Container: `#support-links-mental-health`

2. **move-your-body.html**
   - Section: `be physically active` → Container: `#support-links-activity`
   - (Note: "Breathe Cleaner Air" section has no support links)

3. **eat-for-your-brain.html**
   - Section: `healthy eating` → Container: `#support-links-healthy-eating`
   - Section: `healthy weight` → Container: `#support-links-healthy-weight`

4. **stay-connected.html**
   - Section: `stay connected` → Container: `#support-links-stay-connected`
   - (Single section page, no tabs)

5. **hearing-and-vision.html**
   - Section: `hearing and vision` → Container: `#support-links-hearing-vision`
   - (Single section page, no tabs)

6. **manage-conditions.html**
   - Section: `manage conditions` → Container: `#support-links-manage-conditions`
   - (Single section page, no tabs)

7. **sleep-well.html**
   - Section: `sleep well` → Container: `#support-links-sleep-well`
   - (Single section page, no tabs)

8. **protect-your-head.html**
   - Section: `protect your head` → Container: `#support-links-protect-your-head`
   - (Single section page, no tabs)

9. **stop-smoking-alcohol.html**
   - Section: `stop smoking` → Container: `#support-links-stop-smoking`
   - Section: `reduce alcohol` → Container: `#support-links-reduce-alcohol`
   - (Two section page with tabs)

**All 9 Pages Completed!**

**Common CSV Issues & Troubleshooting:**
- **"No support links available at this time"** message appears:
  - Check `Page` column matches HTML filename exactly (e.g., `keep-mentally-active`, not `Keep Mentally Active`)
  - Check `Section` column matches exactly (case-insensitive but spacing matters)
  - Check for typos in Coverage field (e.g., "Chesterfield" not "Chestefield")
  - Open browser console (F12) to see debug messages showing what values are being compared

- **Badge shows yellow/wrong color:**
  - Check Coverage spelling matches one of the recognized values exactly
  - Most common: extra spaces, typos in district names

- **Apostrophes showing as weird characters (�):**
  - CSV was saved with wrong encoding - use UTF-8
  - Replace smart quotes (') with regular apostrophes (')

**Theme-Aware Styling:**
- Card header background, icon colors, and button colors automatically match page theme
- See "Theme System" section below for color specifications

### 2. Navigation Enhancements for Accessibility

**Designed for older adults and less tech-savvy users to improve discoverability and navigation clarity.**

**Back Button Improvements (All Subpages):**
- Added **2px white border** with 40% opacity for better visibility against colored backgrounds
- **Shimmer effect**: Subtle light sweep animation across the button every 3 seconds
- Border brightens to 60% opacity on hover
- Shimmer animation pauses on hover
- Applied globally to `.back-btn` class in `subpage-styles.css`

**Tab Navigation Hints (Pages with Multiple Sections):**

*HTML Structure Added:*
```html
<div class="tab-hint">
    <i class="bi bi-arrow-left-right"></i>
    Click the tabs above to switch between sections
</div>
```

*Pages with tab hints:*
- keep-mentally-active.html
- move-your-body.html
- eat-for-your-brain.html
- stop-smoking-alcohol.html

*CSS Features:*
- Centered below tab navigation
- Theme-aware colors (text and icon match page theme)
- Gentle pulsing fade-in/fade-out animation (`fadeInPulse` keyframes)
- Clear instructional text for users

**Tab Pulse Animations (Inactive Tabs):**

Each page with tabs has theme-specific pulse animations to indicate clickability:

| Theme | Animation Name | Color | Box-shadow Effect |
|-------|---------------|-------|------------------|
| Mental (Amber) | `tabPulse` | #F39C12 | rgba(243,156,18,0.08) → rgba(243,156,18,0.2) |
| Move (Green) | `tabPulseGreen` | #27AE60 | rgba(39,174,96,0.08) → rgba(39,174,96,0.2) |
| Eat (Orange) | `tabPulseOrange` | #E67E22 | rgba(230,126,34,0.08) → rgba(230,126,34,0.2) |
| Smoking/Alcohol (Red) | `tabPulseRed` | #C0392B | rgba(192,57,43,0.08) → rgba(192,57,43,0.2) |

*Animation Behavior:*
- Only inactive tabs pulse (`:not(.active)` selector)
- 3-second cycle
- Stops on hover or when tab becomes active
- Subtle shadow expansion draws attention without being distracting

**Text Formatting Improvements:**
- Removed italic styling from card subtitles on index.html (`.card-preview` class)
- Removed italic styling from footer disclaimer on all 10 HTML pages
- Removed italic formatting from "External links open in new tabs" text on index.html
- Replaced em dashes (—) with commas in opening paragraphs on index.html for better readability

### 3. Responsive Design
- Mobile-first approach with hamburger menu toggle
- Bootstrap Icons for visual consistency
- Poppins font family throughout
- Color-coded theme system per brain health area

### 4. Accessibility Features
- Semantic HTML with proper heading hierarchy
- ARIA attributes in tabs (role="tab", aria-hidden, etc.)
- Keyboard navigation (arrow keys for tab switching)
- Proper link labeling (rel="noopener noreferrer" for external links)
- Screen reader support
- Site-wide accessibility controls in the header:
  - Font scaling presets (default, large, extra large) that reflow layouts without clipping
  - High-contrast palette that overrides all themes while preserving link cues
  - Preferences persisted with `localStorage` for consistent experience across pages
- Gradient resource cards retain white text by default, only shifting to dark on hover for clarity
- **Enhanced visual cues for older adults:**
  - High-contrast borders on back buttons
  - Shimmer animations to draw attention to navigation elements
  - Clear text hints for tab interaction
  - Pulse animations on clickable tabs
  - Non-italic text for better readability

### 5. Interactive Elements
- Smooth scrolling navigation
- Intersection Observer for scroll animations
- Tab-based content switching on subpages
- Hover/click effects with CSS transitions
- Mobile menu toggle with animated hamburger icon
- Shimmer and pulse animations for enhanced navigation discoverability

## Design Patterns

### Theme System

Each brain health area page has a unique color theme applied via body class. The theme automatically styles hero sections, buttons, support link cards, and interactive elements.

**Body Classes and Color Schemes:**

| Page | Body Class | Main Color | Light Accent | Gradient |
|------|-----------|------------|--------------|----------|
| Keep Mentally Active | `theme-mental` | #F39C12 (Amber) | #FFF8E1 (Light Yellow) | #F39C12 → #F1C40F |
| Move Your Body | `theme-move` | #27AE60 (Green) | #E8F5E9 (Light Green) | #27AE60 → #2ECC71 |
| Eat for Your Brain | `theme-eat` | #E67E22 (Orange) | #FFF3E0 (Light Orange) | #E67E22 → #FF8C42 |
| Stay Connected | `theme-connect` | #1ABC9C (Teal) | #E8F8F5 (Light Teal) | #1ABC9C → #48C9B0 |
| Hearing & Vision | `theme-senses` | #3498DB (Blue) | #E8F3FC (Light Blue) | #3498DB → #5DADE2 |
| Manage Conditions | `theme-health` | #E74C3C (Red) | #FDECEA (Light Red) | #E74C3C → #EC7063 |
| Sleep Well | `theme-sleep` | #8E44AD (Purple) | #F3E5F5 (Light Purple) | #8E44AD → #A569BD |
| Protect Your Head | `theme-protect` | #34495E (Slate) | #ECF1F4 (Light Slate) | #34495E → #5D6D7E |
| Stop Smoking/Alcohol | `theme-smoking-alcohol` | #C0392B (Red) | #FDECEA (Light Red) | #C0392B → #E74C3C |

**Theme-Specific Support Link Card Styling:**

Each theme automatically applies to support link cards on that page:
- **Card header background**: Light accent color
- **Link icon color**: Main color
- **"Visit Service" button**: Main color gradient
- **Card hover border**: Main color

**Example CSS Pattern:**
```css
.theme-move .support-link-header { background: #E8F5E9; }
.theme-move .support-link-title i { color: #27AE60; }
.theme-move .support-link-btn { background: linear-gradient(135deg, #27AE60, #2ECC71); }
```

**Coverage Badge Colors (Global):**
- **Derby** → Teal: #007363
- **Derbyshire** → Purple: #92278f
- **Derbyshire and Derby** → Both badges stacked vertically

These badge colors are consistent across all pages and do NOT change based on page theme.

### Data-Driven Architecture
Support links loaded dynamically from CSV - future-proof for updates without code changes.

### Modular CSS
Separate stylesheets for main site and subpages for better organization.

### Progressive Enhancement
CSV links have fallback semantics; JavaScript enhances but doesn't break core functionality.

### Reusable Components
- Brain health cards (grid-based, clickable)
- Tab system (used across multiple pages)
- Theme system (consistent styling variations)

## Deployment

- **Type**: Fully static web application (no backend required)
- **Deployment-ready** for:
  - GitHub Pages
  - Netlify
  - Vercel
  - Any static hosting service

## Project Status

The project appears to be in a mature, production-ready state with:
- Complete documentation
- Accessibility compliance
- Responsive design implementation
- Dynamic content management system (CSV)
- Clean, maintainable codebase

## Total Project Size

Approximately 6.0 MB

## Recent Updates

- Navigation trimmed to Home / Take Action / Resources / Contact so the banner title has more space, including on subpages.
- Added dedicated Additional Resources page with purple hero, inline icon artwork, and CSV-driven resource cards.
- Styled dementia risk-factor panel with matching question graphic; video/text heights remain aligned.
- Refreshed children section gradient & button palette, glossary heading artwork, and various resource card states.
- Slimmed subpage hero padding and removed non-interactive category badges for a cleaner fold.
