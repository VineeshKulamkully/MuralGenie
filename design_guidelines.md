# AI Art Generator - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from creative platforms like Pinterest, Canva, and Behance for visual-rich, artistic experiences. Focus on showcasing artwork beautifully while maintaining mobile-first usability.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Deep Purple: 270 85% 15% (sophisticated, artistic)
- Warm White: 45 10% 98% (clean canvas background)
- Soft Purple: 270 45% 85% (gentle accents)

**Dark Mode:**
- Rich Black: 270 20% 8%
- Purple Accent: 270 70% 60%
- Muted White: 45 5% 90%

**Gradients:** Subtle purple-to-indigo gradients for hero sections and artistic overlays (270 85% 15% to 250 70% 25%)

### Typography
- **Primary:** Inter (Google Fonts) - clean, modern readability
- **Accent:** Playfair Display (Google Fonts) - artistic headers
- **Hierarchy:** 3xl/2xl for heroes, lg for sections, base for body text

### Layout System
**Tailwind Spacing:** Consistent use of 4, 6, 8, and 12 units
- Mobile padding: p-4
- Section spacing: py-12
- Component gaps: gap-6
- Container margins: mx-4

### Component Library

**Navigation:**
- Sticky header with logo, main nav, and account menu
- Bottom tab bar for mobile (Generate, Gallery, Account)
- Floating action button for quick generation

**Generation Interface:**
- Large textarea with artistic placeholder text
- Style toggle (Mural/Mandala) with visual previews
- Upload zone with drag-and-drop for room photos
- Progress indicators during generation

**Image Display:**
- Gallery grid with masonry layout
- Lightbox modals for full image viewing
- Watermark overlay on free previews
- Room visualization with realistic perspective

**Payment Flow:**
- Elegant pricing cards with clear value props
- Streamlined checkout overlay
- Success states with download buttons

### Mobile Optimizations
- Touch-friendly 44px minimum tap targets
- Swipe gestures for gallery navigation
- Pull-to-refresh functionality
- Optimized image loading with progressive enhancement

## Images
**Hero Section:** Large artistic background showcasing sample murals/mandalas with subtle overlay gradients
**Gallery Previews:** High-quality thumbnails of generated artwork
**Room Mockups:** Before/after room visualization examples
**Style Examples:** Clear visual samples of mural vs mandala styles

**Key Visual Elements:**
- Artistic watermark overlays on preview images
- Smooth transitions between generation states
- Visual feedback for upload progress
- Professional room visualization renderings