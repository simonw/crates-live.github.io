# Crates.live React Port - Development Notes

## Project Overview
Porting https://crates.live from Next.js static site to React with latest Tailwind CSS.

## Original Site Analysis (2026-01-11)

### Structure
- **Framework**: Next.js static export (ISG/SSG)
- **CSS Framework**: Bulma CSS (with custom styles)
- **Key Features**:
  - Rust crate dependency visualizer
  - Search autocomplete for crate names
  - Graph visualization of dependencies
  - Modals: About, Help, Terms, Privacy Policy
  - Fixed header and footer navigation
  - Dark mode support (via different logo SVGs)

### File Structure
```
/tmp/crates-live-original/
├── index.html          # Main page
├── 404.html            # Error page
├── 500.html            # Server error page
├── [...all].html       # Catch-all route
├── _next/              # Next.js static assets
│   └── static/
│       ├── css/        # Compiled CSS (includes Bulma)
│       └── chunks/     # JS bundles
├── images/
│   ├── logo.svg        # Light mode logo (black)
│   ├── logo-dark.svg   # Dark mode logo (white)
│   ├── logo.png        # PNG version
│   └── search-dark.svg
├── modals/
│   ├── About.html
│   ├── Help.html
│   ├── Terms.html
│   └── Policy.html
└── webfonts/           # Font Awesome fonts
```

### UI Components
1. **Header Navbar** (fixed top)
   - Logo + "crates | live" branding
   - "About" modal link
   - Burger menu for mobile

2. **Search Section**
   - Autocomplete input for crate name
   - Version selector dropdown
   - "Visualize" button

3. **Graph Visualization Area**
   - SVG-based connector paths
   - Interactive dependency tree
   - Zoom/pan controls

4. **Footer Navbar** (fixed bottom)
   - Logo + branding
   - Privacy Policy link
   - Terms link

## Development Progress

### Phase 1: Playwright Tests
- [x] Test suite created (tests/crates-live.spec.ts)
- [x] Python Playwright screenshot script created (screenshot.py)
- [x] Screenshots captured for original site
- [x] Tests are ready for running in a standard environment

### Phase 2: React Port
- [x] Created Vite + React + TypeScript project (crates-live-react/)
- [x] Installed Tailwind CSS v4.1.18 with @tailwindcss/vite plugin
- [x] Ported all components:
  - Header.tsx - Fixed top navbar with logo and About link
  - Footer.tsx - Fixed bottom navbar with Privacy/Terms links
  - SearchBox.tsx - Autocomplete search with version selector
  - Graph.tsx - SVG-based dependency visualization
  - Modal.tsx - About, Privacy, Terms, Help modals
  - LoadingScreen.tsx - Loading animation overlay

### Phase 3: Styling (Bulma to Tailwind)
- [x] Replaced Bulma CSS with custom Tailwind-compatible CSS
- [x] Maintained visual design matching original:
  - Beige header/footer backgrounds (#f5f5dc)
  - Light blue graph area (#b8cce4)
  - Primary button color (#485fc7)
  - Search icon in input field
  - Uppercase text styling for navigation
  - Responsive mobile hamburger menu

### Phase 4: Visual Comparison
- [x] Captured 8 screenshots per version (original, react, tailwind)
- [x] Visual verification completed
- [x] Desktop, tablet, and mobile views match original design

## Technology Stack

### Original Site
- Next.js (static export)
- Bulma CSS
- React Autosuggest
- Custom graph visualization

### New React Port
- Vite 7.3.1
- React 19.1.0
- TypeScript 5.7.3
- Tailwind CSS 4.1.18 (latest)
- React Autosuggest 10.1.0
- React Router DOM 7.6.1

## Screenshots Directory Structure
```
screenshots/
├── original/           # Original site screenshots
│   ├── 01-homepage.png
│   ├── 02-search-focused.png
│   ├── 03-search-typing.png
│   ├── 04-visualization-rand.png
│   ├── 05-visualization-tokio.png
│   ├── 06-mobile-view.png
│   ├── 07-mobile-menu-open.png
│   └── 08-tablet-view.png
├── react/              # React port screenshots
└── tailwind/           # Final Tailwind v4 screenshots
```

## Running the Project

### Development
```bash
cd crates-live-react
npm install
npm run dev
```

### Build
```bash
npm run build
npm run preview
```

### Screenshot Tests
```bash
# Install Python Playwright
pip install playwright
python -m playwright install chromium

# Run screenshot script
TEST_URL=http://localhost:3002 SCREENSHOT_DIR=screenshots/test python screenshot.py
```

## Notes
- The graph visualization connects to crates.io API for dependency data
- Loading animation matches the original site's custom loader
- Modal content is placeholder text (can be customized)
- Dark mode logo support via CSS media queries in HTML
