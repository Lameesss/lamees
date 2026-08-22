# Projects Section Analysis - LA Agency Portfolio

## 1. Overview & Architecture

The Projects section is a comprehensive, **multi-view, filterable project showcase** with both **list** and **grid display modes**. It features dynamic project filtering by technology stack, project nature, open/closed source status, with modal-based detailed project views.

---

## 2. Component Structure

### File Hierarchy
```
pages/
├── projects.tsx                          # Main Projects page (SSR with query params)
└── projects/
    └── [id].tsx                          # Individual project detail page

components/shared/
├── projects/
│   ├── index.tsx                         # Main Projects wrapper (handles list/grid toggle)
│   ├── list-view/
│   │   ├── index.tsx                    # List view implementation
│   │   └── styles.module.scss           # List view styles
│   ├── grid-view/
│   │   ├── index.tsx                    # Grid view implementation
│   │   └── styles.module.scss           # Grid view styles
│   ├── floating-box/
│   │   ├── index.tsx                    # Floating box animation (list only)
│   │   └── styles.module.scss           # Floating box styles
│   └── projects-view-selector/
│       ├── index.tsx                    # List/Grid toggle buttons
│       └── styles.module.scss           # Selector styles
│
└── modal/
    └── projects-filter-modal/
        ├── index.tsx                    # Filter modal wrapper
        └── projects-filter/
            ├── index.tsx                # Filter options UI
            └── styles.module.scss       # Filter styles

constants/
└── projects.ts                          # All project data & Project class
```

---

## 3. Data Structure

### Project Data Model
Located in [constants/projects.ts](constants/projects.ts):

```typescript
interface TProject {
  id: string;                          // Unique identifier
  title: string;                       // Project name
  details: string;                     // HTML description
  responsibilities: string;            // HTML list of responsibilities
  roles: TRoles[];                     // ["fe", "be", "design", "teamlead"]
  sitelink: string;                    // Live URL
  tech: Array<keyof typeof TECH_STACKS>; // Technologies used
  type: TProjectType;                  // "Web Application" | "Website" | etc.
  bgColor: string;                     // Hex color for cards
  media: TMediaFile[];                 // Images/videos
  githublink?: string;                 // Optional GitHub repo
}
```

### Project Types
- **Web Application** - Full-stack apps (most common)
- **Website** - Static/marketing sites
- **Learn from Tutorial** - Educational projects
- **Experiment** - Experimental projects

### Current Projects (29+ projects)
Key projects include:
- **Gamespeak** - Social media for gamers (80%+ test coverage)
- **Prodeus** - Student productivity dashboard (59 pages, 98% architecture)
- **Cadmils Consulting** - Agency website with custom backend
- **Medic Finder** - Healthcare location finder with Maps API
- **Portfolio V3** - Your current portfolio (this site!)
- And 24+ more projects showcasing various technologies

---

## 4. Page Component Deep Dive

### Main Page: [pages/projects.tsx](pages/projects.tsx)

**Key Features:**
1. **Filter System** - Multiple filter types:
   - `tech-stack` - Filter by technology used
   - `project-nature` - Filter by project type
   - `open-source` - Show only GitHub repos
   - `closed-source` - Hide GitHub repos

2. **View Modes**:
   - `grid` - Mobile-first responsive grid (auto-fill with minmax sizing)
   - `list` - Desktop interactive list with floating box animation

3. **State Management**:
   ```typescript
   - initialPageLoad: boolean              // Track first load
   - showFilter: boolean                   // Filter modal toggle
   - filterBy: TFilterBy                   // Current filter type
   - filterKey: string                     // Current filter value
   - currentView: "grid" | "list"         // View mode
   ```

4. **Server-Side Props**:
   ```typescript
   getServerSideProps receives query params:
   - filter_by: "tech-stack" | "project-nature" | etc.
   - filter_key: technology name or "all"
   ```

5. **Layout**:
   - Banner with animated text ("Projects", "Playground", "Replicas", "xperiments")
   - Dark section with filtered projects
   - Project modal for detailed view
   - Filter modal for filtering options

---

## 5. View Components

### Grid View: [components/shared/projects/grid-view/index.tsx](components/shared/projects/grid-view/index.tsx)
**Properties**:
- Responsive grid: `minmax(180px, 1fr)` → `minmax(250px, 1fr)` → `minmax(380px, 1fr)` → `minmax(430px, 1fr)`
- Height: 140px on mobile, 340px on desktop
- Simple button-based items
- Image with zoom on hover (`transform: scale(1.08)`)
- View circle overlay on hover

**Responsive Breakpoints**:
```scss
520px   - 250px min width
$md     - 380px min width
$xl     - 430px min width
```

### List View: [components/shared/projects/list-view/index.tsx](components/shared/projects/list-view/index.tsx)
**Components**:
1. **ProjectListView** - Container with floating box animation
2. **ProjectListItem** - Individual project rows
3. **Box** (floating-box) - Animated image preview that follows mouse

**Features**:
- Uses `useFloatingBoxAnimation` hook for interactive effects
- Two-column display: Project title + Project type
- Numbered items (01, 02, etc.)
- Hover effects with smooth translations
- Keyboard accessible (tabIndex={0})

**Animation Details**:
```typescript
- onMouseEnter: Highlights items, triggers box animation
- onMouseLeave: Resets animation
- onClick: Opens project modal with details
```

### Floating Box Animation: [components/shared/projects/floating-box/index.tsx](components/shared/projects/floating-box/index.tsx)
**Purpose**: Animated image carousel that follows mouse in list view
**Refs**:
- `imgRef` - Container for image list
- `btnRef` - View button element
- `textRef` - "View" text element

**Animation Chain**:
- Displays first image of each project being hovered
- Cycles through project media on interaction
- View button appears on hover

---

## 6. Filter System

### Filter Modal: [components/shared/modal/projects-filter-modal/](components/shared/modal/projects-filter-modal/)

**Available Filter Options**:
```typescript
1. Tech Stack (Default)
   - Lists all technologies from TECH_STACKS constant
   - Filter key: technology key name

2. Project Nature
   - Web Application
   - Website
   - Learn from Tutorial
   - Experiment

3. Open Source / Closed Source (Currently Commented Out)
   - Checks githublink field
   - Can combine with tech-stack filters
```

**Filter Logic**:
```typescript
// If no projects match filter
Display: "Oops, no 'PUBLIC' project with that tech"

// Multiple filter combinations possible
open-source + javascript = JavaScript projects on GitHub
closed-source + react = React projects without GitHub
```

---

## 7. Hooks & Utilities

### Key Hooks Used:
1. **useProjectsPageInit** - Page initialization (banner, scroll setup)
2. **useSelectProjectAnimation** - Modal open/close with animations
3. **useProjectsCurrentView** - List/Grid toggle logic
   - Default: `grid` for mobile (<768px), `list` for desktop (>1024px)
4. **useFloatingBoxAnimation** - Floating box mouse tracking
5. **useWindowSize** - Responsive breakpoints

### Analytics Integration:
- `registerEvent` tracks:
  - Filter modal open/close
  - Filter selection changes
  - View mode toggles
  - Project clicks

---

## 8. Styling System

### CSS Modules Used:
- `_pages/projects.module.scss` - Page layout
- `shared/projects/list-view/styles.module.scss` - List layout
- `shared/projects/grid-view/styles.module.scss` - Grid layout
- `shared/projects/floating-box/styles.module.scss` - Animation styles

### Color System:
- `--light-ash` - Card backgrounds
- `--ash` - Borders
- `--white` - Text
- `--white-alpha` - Hover states
- Project-specific `bgColor` for visual variety

### Animations:
- **Hover effects**:
  - Grid: Image zoom (scale 1.08)
  - List: Title/description slide (translateX ±20px)
- **Floating box**: Position tracking, opacity transitions
- **Modal**: Fade in/out with scroll blocking

---

## 9. SEO & Metadata

### Meta Tags in Projects Page:
- Title: "Projects" (from METADATA.projects)
- OG tags for social sharing
- Twitter card support
- Image previews for each filter state

### Dynamic Page Titles:
- "Viewing [Tech Name] projects"
- "Viewing [Project Type] projects"
- "Viewing All projects"

---

## 10. Accessibility Features

### ARIA Labels:
- Filter button: `aria-label="Open Filter"`
- View selector: `aria-label="list-view"` / `aria-label="grid-view"`

### Keyboard Navigation:
- List items are focusable (`tabIndex={0}`)
- Focus states with outline and background
- Tab through projects, Enter to select

### Screen Reader Support:
- Semantic HTML (ul, li, button)
- Image alt attributes
- Label associations

---

## 11. Performance Optimizations

### Image Handling:
- Next.js Image component for optimization
- Lazy loading by default
- srcSet generation for responsive images

### Animation Performance:
- GSAP for smooth animations (GPU-accelerated)
- ScrollTrigger for intersection-based animations
- Debounced scroll calculations

### List/Grid Toggle:
- ScrollTrigger refresh on view change
- Prevents jank during transitions
- Window size detection for automatic desktop→list switch

---

## 12. Integration Points

### From Home Page: [pages/index.tsx](pages/index.tsx)
- Shows first 8 projects in list view
- "More Projects" link to full projects page
- Uses same ProjectsViewSelector component
- ProjectModal shared for details

### Individual Project Pages: [pages/projects/[id].tsx](pages/projects/[id].tsx)
- Dedicated route for deep linking
- Full project details with all media
- Prev/Next project navigation

---

## 13. Current Implementation Notes

### Working Features:
✅ Grid and list view modes  
✅ Filter by technology stack  
✅ Filter by project nature  
✅ Open/closed source (logic exists, UI disabled)  
✅ Responsive design (mobile-first)  
✅ Floating box animation  
✅ Project modal with details  
✅ Analytics tracking  
✅ Keyboard navigation  

### Disabled Features:
- Open Source / Closed Source filter UI (commented out in filter modal)
- Code suggests functionality exists but UI toggle is hidden

---

## 14. Query Parameter Patterns

### Valid URL Patterns:
```
/projects                                          # Default: tech-stack, all
/projects?filter_by=tech-stack&filter_key=react   # React projects
/projects?filter_by=project-nature&filter_key=Website  # Websites only
/projects?filter_by=open-source&filter_key=all    # GitHub projects
/projects?filter_key=javascript                   # Auto-infers tech-stack
```

---

## 15. Project Statistics

**Total Projects**: 29+ 
**Technologies Featured**: 40+
**Most Common Tech**: React, TypeScript, Next.js, SASS, JavaScript
**Project Types Distribution**:
- Web Applications: ~80%
- Websites: ~10%
- Learning/Experiments: ~10%

**Notable Metrics**:
- Gamespeak: 80%+ test coverage, 50% performance improvement
- Prodeus: 59 pages, 98% architecture ownership
- Latest: Portfolio V3 (this site)

