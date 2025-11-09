# SoulTunes Design Guidelines

## Design Approach

**Reference-Based Strategy**: Drawing from Spotify's music visualization expertise, Calm's emotional wellness aesthetic, and Linear's modern typography, creating a reflective, personal music analysis experience.

**Core Principles:**
- Emotional resonance through soft visual treatments
- Data-driven insights presented beautifully
- Personal journey narrative through design
- Premium music experience feel

---

## Typography System

**Font Stack:**
- **Display/Headers**: 'Playfair Display' (Google Fonts) - Elegant, reflective tone for personality insights
- **Body/UI**: 'Inter' (Google Fonts) - Clean, highly readable for data and interface elements

**Hierarchy:**
- Hero Headlines: text-5xl md:text-6xl, font-bold (Playfair)
- Section Headers: text-3xl md:text-4xl, font-semibold (Playfair)
- Card Titles: text-xl font-semibold (Inter)
- Body Text: text-base, font-normal (Inter)
- Captions/Metadata: text-sm, font-medium (Inter)

---

## Layout System

**Spacing Scale**: Tailwind units of **4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 or p-8
- Section spacing: py-12 md:py-16
- Card gaps: gap-6 or gap-8
- Element margins: mb-4, mb-6, mb-8

**Container Strategy:**
- Dashboard: max-w-7xl mx-auto px-4
- Content cards: max-w-4xl for readability
- Full-width visualizations where impactful

---

## Component Library

### Navigation
**Top Bar**: Fixed, translucent backdrop-blur with subtle border
- Logo + app name (left)
- Primary navigation (center): Dashboard, Playlists, Insights, Profile
- User avatar + sync status indicator (right)
- Height: h-16, shadow-sm

### Dashboard Layout
**Grid-Based Structure**:
- Hero insight card: Full-width, gradient background, large typography
- Mood Spectrum: 2-column grid (lg:grid-cols-2) with visualization on left, insights on right
- Recent Analysis: 3-column grid (md:grid-cols-2 lg:grid-cols-3) of song cards
- Personality Traits: Horizontal scrolling row of insight pills

### Cards & Containers
**Standard Card Pattern**:
- Rounded corners: rounded-xl or rounded-2xl
- Subtle shadows: shadow-md with hover:shadow-lg transition
- Padding: p-6 or p-8
- Border: Optional subtle border for depth

**Insight Cards** (Personality Reports):
- Large icon or emoji at top
- Bold headline with metric
- Supporting description text
- Minimal, focused design

**Song Cards**:
- Album artwork thumbnail (square, rounded-lg)
- Song title + artist (truncate overflow)
- Mood tags as colored pills (rounded-full, px-3 py-1)
- Micro-animation on hover (scale-105)

### Data Visualizations

**Mood Spectrum Chart**:
- Radial/circular visualization or horizontal bar chart
- Soft gradient fills representing emotional axes
- Interactive tooltips on hover
- Axes: Happy↔Melancholic, Energetic↔Calm
- Use canvas or SVG, not complex libraries

**Timeline/Evolution Tracker**:
- Line chart showing taste evolution over time
- Gentle curved lines (not harsh angles)
- Milestone markers for significant shifts
- Scrollable horizontal timeline on mobile

### Forms & Inputs
**Song Input/Search**:
- Large search bar: h-12, rounded-full
- Icon prefix (search icon from Heroicons)
- Placeholder: "Add a song that defines you..."
- Autocomplete dropdown: rounded-xl, shadow-lg

**Profile Inputs**:
- Clean, minimal input fields: border-2, rounded-lg, focus:ring
- Labels above inputs: text-sm font-medium mb-2
- Helper text: text-xs text-gray-600

### Buttons
**Primary CTA**: 
- Rounded: rounded-full or rounded-lg
- Padding: px-6 py-3 or px-8 py-4 (larger CTAs)
- Font: font-semibold
- Shadow: shadow-md

**Secondary Actions**:
- Outline style or ghost style
- Same size/shape as primary

**Icon Buttons**: 
- Square or circular (w-10 h-10)
- Icon from Heroicons
- Subtle hover state

### Overlays & Modals
**Song Detail Modal**:
- Centered, max-w-2xl
- Backdrop blur + dark overlay
- Close button (top-right)
- Album art header, lyric analysis, mood breakdown

**Onboarding Flow**:
- Multi-step modal or fullscreen overlay
- Progress indicator (dots or steps)
- Skip option always visible

---

## Animations

**Use Sparingly**:
- Page transitions: Gentle fade-in (duration-300)
- Card hover: Subtle lift (hover:shadow-lg, hover:scale-105)
- Loading states: Pulse animation for skeleton screens
- Data visualization: Smooth entry animations (duration-700)

**No**: Complex scroll-triggered effects, parallax, excessive motion

---

## Icons

**Library**: Heroicons (via CDN)
- Outline style for navigation and secondary actions
- Solid style for filled states and primary emphasis
- Size: w-5 h-5 (standard), w-6 h-6 (larger context)

---

## Images

**Hero Section**: Large, atmospheric music-themed hero image
- Full-width gradient overlay (from bottom)
- Blurred album art collage or abstract waveform visualization
- Position: Background with text overlay
- Treatment: Soft blur (backdrop-blur-sm) + gradient overlay

**Profile/Dashboard**: User's top album artwork in a collage or grid pattern
- Circular cropped avatars for user profiles
- Square album art thumbnails throughout (aspect-square)

**Empty States**: Illustrative, minimal icon-based graphics (not photos)

---

## Key Screens

**Dashboard**: Hero insight card + mood spectrum + recent songs grid + personality pills row
**Playlist Analysis**: Song list with individual mood breakdowns + aggregate insights sidebar
**Profile**: User stats + evolution timeline + top themes visualization + settings
**Onboarding**: Step-by-step flow with music sync + genre preferences + initial song additions