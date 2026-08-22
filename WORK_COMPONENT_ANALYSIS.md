# Work Component Analysis - LA Agency Portfolio

## 1. Component Structure & File Locations

### Main Component Hierarchy
```
components/pages/home/work/
├── index.tsx                 (Main Work component wrapper)
├── desktop/
│   ├── index.tsx            (Desktop view - 992px+)
│   └── styles.module.scss   (Desktop styles)
└── mobile/
    ├── index.tsx            (Mobile view - max 991px)
    └── styles.module.scss   (Mobile styles)
```

**File Paths:**
- Main wrapper: [components/pages/home/work/index.tsx](components/pages/home/work/index.tsx)
- Desktop component: [components/pages/home/work/desktop/index.tsx](components/pages/home/work/desktop/index.tsx)
- Mobile component: [components/pages/home/work/mobile/index.tsx](components/pages/home/work/mobile/index.tsx)
- Desktop styles: [components/pages/home/work/desktop/styles.module.scss](components/pages/home/work/desktop/styles.module.scss)
- Mobile styles: [components/pages/home/work/mobile/styles.module.scss](components/pages/home/work/mobile/styles.module.scss)

---

## 2. Work Component Implementation

### Main Wrapper Component
The wrapper receives three props and renders both desktop and mobile versions:

```typescript
// Props passed from useWorkAnimation hook
type Props = WorkDesktopProps & WorkMobileProps;

interface Components {
  workContainerRef: Ref<HTMLDivElement>;           // Desktop animation ref
  mobileWorkContainerRef: Ref<HTMLDivElement>;     // Mobile animation ref  
  onWorkDetailsKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void; // Keyboard nav
}
```

### Desktop Component Structure

**Key Elements:**
- Tab header list showing company names
- Background gradient indicator that moves between items
- Tab details section with work information
- FaintBgText background component

**Data Attributes (for animation selection):**
- `data-key="work-tabs"` - Main container
- `data-key="work-companies"` - Company name list
- `data-key="work-details"` - Details wrapper
- `data-key="work-detail"` - Individual work item with `data-label={index}`
- `data-key="gradient"` - Moving background gradient
- `data-key="faint-svg"` - Background SVG

**Responsive Display:**
- Desktop: `display: block` at `min-width: 992px`
- Min height: `250vh` (250% of viewport height) to accommodate scroll animation
- Grid layout: `1.5fr 1fr` (companies sidebar + details content)

### Mobile Component Structure

**Key Elements:**
- Horizontal scrollable company name list
- Tab details section
- Background gradient bar
- FaintBgText with custom sizing

**Responsive Display:**
- Mobile: `display: block` by default
- Hidden at `min-width: 992px`
- Min height: `250vh` (for animation scroll distance)
- Element visibility activated at `(min-height: 564px)` breakpoint

---

## 3. Work Animation Hook

**File:** [hooks/useWorkAnimation.ts](hooks/useWorkAnimation.ts)

### Hook Role
Manages GSAP ScrollTrigger animations for the Work section with responsive desktop/mobile variants.

### Required Props
```typescript
{ windowInnerWidth: number }
```

### Hook Return Values
```typescript
{
  workContainerRef: React.RefObject<HTMLDivElement>;
  mobileWorkContainerRef: React.RefObject<HTMLDivElement>;
  onWorkDetailsKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}
```

### Animation Behavior

**Media Queries:**
1. **Desktop Animation** (`min-width: 992px`):
   - Triggers when viewport width ≥ 992px
   - Uses `desktopAnimation()` from WorkSectionAnimations

2. **Mobile Animation** (`max-width: 991px and min-height: 564px`):
   - Triggers on smaller screens with sufficient height
   - Uses `mobileAnimation()` from WorkSectionAnimations

### Keyboard Navigation (Tab Handling)
- Manages focus movement between work sections
- Forward Tab: Move to next work section when all links focused
- Shift+Tab: Move to previous work section from first link
- Preserves focus on current section when links remain
- Uses `matchElement()` utility to traverse DOM

---

## 4. Work Data & Constants

**File:** [constants/work.ts](constants/work.ts)

### WORK Array Structure
```typescript
interface WorkItem {
  title: string;              // Job title (e.g., "Senior Frontend Engineer")
  company: string;            // Company name
  location?: string;          // Optional: City, Country
  range: string;              // Employment period (e.g., "May 2023 - Present")
  url: string;                // Company/profile URL
  urlLabel?: string;          // Optional: Custom URL text (defaults to url)
  note: string;               // HTML-formatted job description
}
```

### Work Items (6 total)
1. **RedBrick AI** - Senior Frontend Engineer (Current)
2. **Prodeus** - Front End Developer (Remote)
3. **Upwork/Freelancing** - Self-employed
4. **Joyup** - Full Stack Developer (Remote)
5. **Liveizy** - Front End Developer (Remote - part-time)
6. **Sumosoft** - Front End Developer (Remote)

---

## 5. Animation System

### Animation Architecture

**File:** [utils/animations/pages/home/work.ts](utils/animations/pages/home/work.ts)

**Class:** `WorkSectionAnimations` - Manages both desktop and mobile animations

#### Desktop Animation Flow

**Trigger Setup:**
- **Start:** When work container top reaches viewport top
- **End:** When work container bottom leaves viewport bottom
- **Scrub:** True (animations tied to scroll progress)
- **Pin:** Pins the tabs wrapper (fixes it to viewport)
- **Snap:** Snaps to animation labels (section-1-visible, section-2-visible, etc.)

**Animation Sequence per Work Item:**
1. Move background gradient indicator to current item height (72px per item)
2. Fade out previous details section
3. Fade in current title (company name) - opacity: 1
4. Fade in current details section - opacity: 1, zIndex: 1
5. Reset detail item Y position (translateY: 0)
6. Create label for keyboard navigation
7. Fade out next title to 0.1 opacity
8. Fade out next details (opacity: 0, zIndex: -1)

**Background SVG Motion:**
- Faint background text moves vertically based on scroll progress
- Formula: `displacement = progress * containerHeight - svgHeight`
- SVG height ratio: `0.13` (13% of viewport width for desktop)
- Radial gradient opacity decreases as user scrolls (1 - progress)

#### Mobile Animation Flow

**Trigger Setup:**
- Same basic setup as desktop but adapted for mobile
- Pins the tabs wrapper to viewport

**Animation Sequence per Work Item:**
1. Increase title opacity to 1
2. Translate titles container horizontally (left: -positionDictionary[i] + 20)
3. Fade in current details (opacity: 1, zIndex: 1)
4. Create label for keyboard navigation
5. Fade out previous title to 0.2 opacity
6. Fade out previous details (opacity: 0)
7. Keep last item visible for smooth scroll exit

**Background SVG Motion:**
- Same displacement calculation as desktop
- SVG height ratio: `0.3` (30% of viewport width for mobile)
- Radial gradient opacity decreases identically

### Animation Utilities

**File:** [utils/index.ts](utils/index.ts)

#### animateFaintSvg()
Calculates the vertical displacement of the background SVG text:

```typescript
Parameters:
- progress: number (0-1, scroll trigger progress)
- parentElement: HTMLElement (container for height reference)
- svgViewportHeightRatio: number (0.13 for desktop, 0.3 for mobile)
- windowWidth: number (viewport width)

Returns: number (pixels to displace in Y direction)

Formula:
1. progressEquivalent = progress * 100
2. displacement = (progressEquivalent / 100) * parentElement.clientHeight
3. svgHeight = svgViewportHeightRatio * windowWidth
4. final = displacement - svgHeight
```

#### executeTimelineActions()
Converts action objects into GSAP timeline animations:

```typescript
Parameters:
- tl: gsap.core.Timeline (target timeline)
- tlActions: TTimelineAction[] (array of animation actions)

Processes each action:
- If isLabel: adds label to timeline (for snapping/keyboard nav)
- Otherwise: adds gsap.to() tween with optional position string
```

---

## 6. Styling Details

### Desktop Styles

**Container:**
- Min height: `250vh` (animation scroll distance)
- Display: `block` (hidden on mobile)

**Grid Layout:**
```scss
.tabs {
  display: grid;
  grid-gap: 8rem;
  grid-template-columns: 1.5fr 1fr;  // Company names | Details
  height: 100%;
  max-width: 1024px;
  max-width: var(--max-width) at xxl breakpoint;
}
```

**Company Names Column:**
```scss
.tabHeader {
  font-size: 50px;
  font-family: "sf-pro-bold";
  opacity: 0.1;  // Start at low opacity
  padding: 1rem 4rem 1rem 2rem;
  // Animated to opacity: 1 for active item
}
```

**Details Column:**
```scss
.tabDetail {
  position: absolute;
  opacity: 0;      // Start invisible
  z-index: -1;     // Behind other items
  transform: translateY(40px);  // Slight downward offset
  // Animated to opacity: 1, z-index: 1, translateY(0)
}
```

**Background Gradient:**
```scss
.bgGradient {
  background-image: var(--work-linear-gradient);
  height: 72px;     // One company name height
  width: 100vw;
  position: absolute;
  transform: translate(0px, -83px);  // Offset positioning
  // Animated to y: i * 72px for each item
}
```

### Mobile Styles

**Container:**
- Min height: `250vh`
- Display: `block`
- Hidden at `min-width: 992px`

**Responsive Breakpoint (min-height: 564px):**
- Tablet/small landscape smartphones
- Activates fixed positioning and animations
- Otherwise shows vertical scrollable list

**Company Names Row:**
```scss
.tabHeaders {
  display: flex;
  flex-wrap: nowrap;
  position: relative;  // For translateX
  padding-left: 2rem;
  // Animated horizontally via transform: translateX
}

.tabHeader {
  font-size: 5rem;
  opacity: 0.2;   // Start low
  margin-right: 2rem;
  // Animated to opacity: 1 for active, 0.2 for others
}
```

**Details Section:**
```scss
.tabDetail {
  position: absolute;  // At min-height: 564px breakpoint
  opacity: 0;
  z-index: -1;
  width: 100vw;
  // Animated to opacity: 1, z-index: 1
}
```

---

## 7. Integration with Home Page

**File:** [pages/index.tsx](pages/index.tsx)

### Hook Initialization
```typescript
const { workContainerRef, mobileWorkContainerRef, onWorkDetailsKeyDown } = useWorkAnimation({
  windowInnerWidth,
});
```

### Component Render
```typescript
<div id="work">
  <Work
    workContainerRef={workContainerRef}
    mobileWorkContainerRef={mobileWorkContainerRef}
    onWorkDetailsKeyDown={onWorkDetailsKeyDown}
  />
</div>
```

### Related Components/Hooks
- **useWindowSize:** Provides viewport dimensions for responsive behavior
- **FaintBgText:** Beautiful background text component used in Work section
- **WORK constant:** Imported from constants/work.ts

---

## 8. Animation Timeline Labels

Animation labels for keyboard navigation and snap points:

```
section-1-visible  → First work item (RedBrick AI)
section-2-visible  → Second work item (Prodeus)
section-3-visible  → Third work item (Upwork)
section-4-visible  → Fourth work item (Joyup)
section-5-visible  → Fifth work item (Liveizy)
section-6-visible  → Sixth work item (Sumosoft)

Note: Labels enable scrollTo() on tab navigation
```

---

## 9. Key Features & Behaviors

### Desktop Experience
✅ Tab-based company selection
✅ Smooth gradient indicator movement (72px per company)
✅ Details fade in/out with slight bounce (translateY offset)
✅ Background SVG parallax effect downward
✅ Radial gradient fade-out over scroll
✅ Snap-to-section on scroll (smooth alignment)
✅ Keyboard navigation with accessibility support

### Mobile Experience
✅ Horizontal scrollable company list
✅ Details fade in/out sequentially
✅ Full-width details display
✅ Background SVG parallax (larger 30vw height)
✅ Works on landscape and portrait
✅ Gradient bar animation
✅ Snap-to-section on scroll

### Accessibility
✅ Proper `tabIndex={0}` on company names
✅ Keyboard navigation between sections
✅ Focus management with `onKeyDown` handling
✅ Outline focus indicators (2px dotted)
✅ ARIA-compatible DOM structure

---

## 10. Performance Considerations

- **ScrollTrigger.matchMedia:** Separate animation instances per breakpoint
- **Data attributes:** Fast DOM selection via gsap.utils.selector
- **Z-index manipulation:** Controls stacking without layout thrashing
- **Pinning optimization:** pinSpacing: false reduces layout calculations
- **Snap duration:** Configurable { min: 0.2, max: 2 } for smooth UX
- **Lazy gradient queries:** Shared gradient/noise elements across sections

---

## Summary

The Work component is a sophisticated scroll-driven section featuring:
- **Responsive design** with distinct desktop/mobile experiences
- **GSAP-powered animations** with ScrollTrigger and snapping
- **Keyboard navigation** support for accessibility
- **Parallax effects** on background SVG
- **6 work experiences** from different companies
- **Clean, semantic HTML** with data attributes for animation targeting
- **Modular scaling** to 250vh for extended animation sequences
