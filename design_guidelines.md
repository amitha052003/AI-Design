# Design Guidelines: Architectural Drawing Generator

## Design Approach
**Selected Framework:** Material Design + Professional CAD/Architecture Tool Aesthetics

This application combines Material Design's robust component system with the precision and clarity expected in professional architectural software. The interface should evoke trust, accuracy, and creative possibility - balancing technical capability with inspiring visual output.

## Typography System

**Primary Font:** Inter (via Google Fonts CDN)
- Headers: 600 weight, tracking tight
- Body: 400 weight, tracking normal
- Labels: 500 weight, uppercase with increased tracking

**Type Scale:**
- H1 (Page Title): 2.5rem (40px), font-weight 600
- H2 (Section Headers): 1.75rem (28px), font-weight 600
- H3 (Panel Titles): 1.25rem (20px), font-weight 600
- Body: 1rem (16px), font-weight 400
- Small/Labels: 0.875rem (14px), font-weight 500
- Caption: 0.75rem (12px), font-weight 400

## Layout System

**Container Structure:**
- Maximum width: 1440px for main content
- Primary spacing units: p-2, p-4, p-6, p-8, gap-4, gap-6, gap-8
- Section padding: py-8 to py-12
- Card padding: p-6
- Form element spacing: gap-4 between groups, gap-2 within groups

**Grid Architecture:**
Left Panel (Configuration): 400px fixed width on desktop, full-width collapsible on mobile
Main Canvas (Display): Flexible width, centered content with max-w-5xl
Right Sidebar (History): 320px fixed width, toggleable

## Core Components

### Navigation Header
- Full-width sticky header at top
- App logo/title on left (text + icon)
- Primary action buttons on right (Save Project, New Project)
- Height: 64px, subtle shadow for depth

### Configuration Panel (Left Sidebar)
**Architectural Style Selector:**
- Large radio cards in 2-column grid
- Each card: 160px height, contains icon + style name
- Active state: elevated shadow, border accent
- Styles: Modern Minimalist, Traditional Indian, Luxury Contemporary, Eco-Friendly, Colonial, Industrial Loft

**Room Specifications:**
- Grouped input fields with clear labels
- Stepper controls for bedroom/bathroom counts (- / + buttons flanking number)
- Multi-select checkboxes for additional rooms in 2-column layout
- Rooms: Living Room, Dining Room, Kitchen, Study, Home Office, Balcony, Terrace, Garage, Prayer Room, Utility Room

**Color Scheme Selector:**
- Horizontal palette cards showing 4-5 color swatches
- Preset palettes with names: Neutral Elegance, Warm Earth, Cool Blues, Vibrant Accent, Monochrome, Sunset Palette
- Selected palette gets border highlight

**Special Features:**
- Toggle switches with descriptive labels
- Features: Vastu Compliance, Solar Panel Ready, Rainwater Harvesting, Natural Ventilation, Smart Home Pre-wiring, Universal Accessibility

**View Type Selection:**
- Large button group (vertical stack)
- Each button shows icon + view type name
- Types: Floor Plan, Front Elevation, Back Elevation, Left Side Elevation, Right Side Elevation, Top/Roof View, 3D Isometric

**Generate Button:**
- Full-width, prominent primary button
- Height: 48px, bold text "Generate Architectural Drawing"
- Loading state shows spinner + "Generating..."

### Main Display Canvas
**Empty State (Before Generation):**
- Centered placeholder with large blueprint icon
- Instructional text: "Configure your preferences and generate your first architectural drawing"
- Subtle dashed border container

**Generated Drawing Display:**
- Full-width image container with 16:9 aspect ratio maintained
- High-quality image rendering with zoom capability
- Image controls overlay (bottom-right corner): Download HD, Zoom In/Out, Fullscreen
- Caption below image showing: View Type + Style + Timestamp

**Action Bar (Below Image):**
- Horizontal button group: Download PNG, Download PDF, Save to History, Share, Regenerate with Variations
- Icon + text labels for clarity

### History Sidebar (Right)
**Header:**
- "Generation History" title with count badge
- Clear All button (text link)

**History Items:**
- Thumbnail grid (2 columns)
- Each thumbnail: 140px square, shows miniature of generated drawing
- Hover reveals: View Type + Date overlay
- Click to load into main canvas
- Maximum 20 recent items shown

### Loading States
- Skeleton screens for image area during generation
- Progress indicator: "Analyzing requirements... Generating blueprint... Rendering details..."
- Estimated time display: "~30-45 seconds"

## Form Elements

**Input Fields:**
- Height: 44px
- Border radius: 6px
- Subtle border, focus state adds shadow + accent border
- Placeholder text in muted tone

**Buttons:**
- Primary: Solid fill, 44px height, rounded corners (6px)
- Secondary: Outlined, same dimensions
- Icon buttons: 40px square, circular or rounded square

**Toggles/Switches:**
- Material Design toggle switches
- Clear on/off states with subtle animation

**Radio/Checkbox Cards:**
- Elevated cards with hover lift effect
- Selection shows accent border + subtle background tint

## Visual Enhancements

**Depth & Elevation:**
- Subtle shadows for panels: 0 1px 3px rgba(0,0,0,0.1)
- Elevated cards on interaction: 0 4px 12px rgba(0,0,0,0.15)
- Floating action buttons: 0 6px 16px rgba(0,0,0,0.2)

**Icons:**
- Use Material Icons via CDN
- Icon size: 24px standard, 32px for large buttons, 20px for inline
- Key icons needed: architecture, home, floor_plan, view_in_ar, palette, eco, save, download, history, settings

**Spacing Rhythm:**
- Component margins: mb-6 between major sections
- Element gaps: gap-4 for related items, gap-8 for distinct sections
- Consistent padding: p-6 for cards, p-4 for smaller containers

## Responsive Behavior

**Desktop (1024px+):**
- Three-column layout: Config Panel | Main Canvas | History Sidebar
- All controls visible simultaneously

**Tablet (768px - 1023px):**
- Two-column: Collapsible Config Panel | Main Canvas
- History accessible via slide-out drawer

**Mobile (<768px):**
- Single column, full-width
- Config panel in expandable bottom sheet
- Step-by-step workflow: Configure → Generate → View → Save

## Interaction Patterns

**Progressive Disclosure:**
- Advanced options collapsed by default
- "Show Advanced Settings" expander for custom dimensions, specific materials, etc.

**Feedback:**
- Toast notifications for actions: "Drawing generated successfully", "Saved to history", "Download started"
- Validation errors inline with form fields
- Success animations subtle, not distracting

**Keyboard Navigation:**
- Full tab support through configuration options
- Enter key triggers generate action
- Escape closes modals/drawers

## Images

**No hero image needed** - This is a utility application focused on functionality. The generated architectural drawings ARE the visual centerpiece.

**Placeholder Graphics:**
- Empty state illustration: Minimalist line drawing of a house blueprint with grid paper background
- Loading state: Animated blueprint rolling/unrolling effect or architectural compass spinning

**Generated Images:**
- Display area optimized for high-resolution architectural drawings (minimum 2048px width support)
- Images should fill available space while maintaining aspect ratio
- Crisp rendering without compression artifacts

## Professional Touches

- Subtle grid pattern background in main canvas area (faint blueprint grid)
- Measurement indicators: Show estimated square footage based on room selections
- Quick templates: "3 BHK Modern", "4 BHK Luxury Villa", "2 BHK Apartment" preset buttons
- Export options: Include specifications summary with downloaded images
- Watermark option: Subtle "Generated by [App Name]" on images

This design creates a professional, capable tool that architects and homeowners will trust for serious design work while remaining accessible and enjoyable to use.