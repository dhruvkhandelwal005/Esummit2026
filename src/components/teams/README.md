# Teams Cinematic Page - Always-Visible Layout

## Overview

The teams page has been reorganized into logical chapters with always-visible domain blocks. All members are displayed immediately without any expand/collapse interactions. The page follows a cinematic journey structure with reduced vertical scroll.

## Chapter Structure

### Chapter A - E-Cell Core (Hero)
- **Location**: Top of page
- **Layout**: Centered member grid (unchanged structure, centered alignment)
- **Component**: `CoreTeamSection.jsx`

### Chapter B - Tech & Backbone
- **Domains**: Web & App Development, Stage & Technical
- **Component**: `ChapterSection.jsx` with `domainIds: ['web_app', 'stage_technical']`

### Chapter C - Strategic Frontline
- **Domains**: EOC, Corporate, Logistics, Hospitality, Marketing, Public Relations
- **Component**: `ChapterSection.jsx` with `domainIds: ['eoc', 'corporate', 'logistics', 'hospitality', 'marketing', 'public_relations']`

### Chapter D - Creative Core
- **Domains**: Multimedia, Decor, Design, Content & Anchoring, Digital Outreach
- **Component**: `ChapterSection.jsx` with `domainIds: ['multimedia', 'decor', 'design', 'content_anchoring', 'digital_outreach']`

## File Changes

### New Files
- `sections/ChapterSection.jsx` - Reusable chapter component that groups domains
- `ui/DomainBlock.jsx` - Always-visible domain block component
- `README.md` - This file

### Modified Files
- `TeamCinematicPage.jsx` - Updated to use chapter structure
- `sections/CoreTeamSection.jsx` - Updated for centered layout
- `ui/MemberGrid.jsx` - Added hierarchical member display (Lead → Co-Lead → Senior → Junior)
- `ui/MemberCard.jsx` - Simplified, removed tilt/spotlight logic
- `styles/teams.css` - Added domain block styles, reduced spacing, always-visible member grid

### Deleted Files
- `ui/DomainCard.jsx` - Replaced with DomainBlock (no expansion logic)

### Unchanged Files (Non-Destructive)
- `data/teams.json` - Structure unchanged, data-driven
- `sections/EOCSection.jsx` - Unchanged (can be integrated into Chapter C if needed)
- `sections/TechBackboneSection.jsx` - Unchanged (can be integrated into Chapter B if needed)
- All UI components remain functional

## Key Features

### Domain Blocks
- **Layout**: Always-visible vertical blocks, max-width 90% of screen
- **Structure**: Domain title + subtitle + all members (always visible)
- **Texture**: Background texture at top (200px height)
- **Hover**: Desktop only - subtle lift + shadow on member cards
- **No Interactions**: No clicking, expanding, or toggling

### Member Hierarchy (Always Visible)
Members display in hierarchical rows:
1. **Lead/Co-Lead Row** - Centered, larger cards (200-250px)
2. **Senior Members Row** - 2-4 per row (180-220px)
3. **Junior Members Row** - 3-5 per row (160-200px)
4. **Other Roles Row** - SRC, Coordination, etc. (160-200px)

### Responsive Breakpoints
- **Desktop**: ≥1200px - 3-4 domain cards per row
- **Tablet**: 768px-1199px - 2 domain cards per row
- **Mobile**: <768px - 1 domain card per row, no hover effects

## Key Changes from Previous Version

### Removed
- ❌ All expand/collapse/toggle logic
- ❌ DomainCard component (replaced with DomainBlock)
- ❌ AnimatePresence for expansions
- ❌ Click handlers for domain expansion
- ❌ Complex tilt/spotlight hover effects
- ❌ Unused animation variants (cardHover, cardTap)

### Added
- ✅ Always-visible domain blocks
- ✅ Simplified member card (no tilt logic)
- ✅ Reduced spacing (40-55% page length reduction)
- ✅ Lighter animations (shorter durations)
- ✅ Vertical domain block layout

## Testing Checklist

See `TESTING_CHECKLIST.md` for complete validation steps.

