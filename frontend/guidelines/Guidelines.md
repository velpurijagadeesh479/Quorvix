# Quorvix Design System

A premium editorial design system for a digital publishing and subscription platform.

---

## Stance

**Minimalist-editorial** — New York Times meets modern SaaS. Restrained, typography-led, with purposeful asymmetry and deliberate whitespace. Every layout decision evokes a high-quality printed publication, not a generic web app.

---

## Color Tokens

| Token | Value | Usage |
|---|---|---|
| `--color-navy-900` | `#0B1929` | Primary brand, backgrounds, text on light |
| `--color-navy-700` | `#1A3052` | Mid-navy surfaces, cards on dark |
| `--color-navy-600` | `#243D65` | Hover states |
| `--color-amber-500` | `#C8882A` | **Single accent** — CTAs, highlights, progress, stars |
| `--color-cream-100` | `#F5F0E8` | Warm page background |
| `--color-cream-50` | `#FDFCF8` | Surface / card background |
| `--color-ink` | `#1C1914` | Primary text |
| `--color-ink-light` | `#3D3830` | Secondary text |
| `--color-muted` | `#6E6860` | Labels, captions |
| `--color-muted-light` | `#9E968E` | Placeholder text |
| `--color-border` | `#DDD7CC` | Hairline rules, card borders |
| `--color-border-light` | `#EEE9E1` | Subtle dividers |

**Amber rule:** Use amber only for the most critical interactive elements — primary CTAs, progress bars, rating stars, accent rules. Never on secondary buttons or decorative elements.

---

## Typography

### Typefaces
- **Display / Headings**: Playfair Display — old-style serif, editorial weight
- **Body / UI**: Source Sans 3 — clean, highly legible, humanist sans
- **Mono / Data**: JetBrains Mono — tabular data, code, captions

### Scale

| Name | Size | Line height | Usage |
|---|---|---|---|
| `text-display-2xl` | `clamp(3rem, 6vw, 5.5rem)` | 1.05 | Hero display |
| `text-display-xl` | `clamp(2.5rem, 5vw, 4.5rem)` | 1.08 | Page heroes |
| `text-display-lg` | `clamp(2rem, 4vw, 3.5rem)` | 1.1 | Section heroes |
| `text-display-md` | `clamp(1.75rem, 3vw, 2.75rem)` | 1.15 | Page titles |
| `text-display-sm` | `clamp(1.5rem, 2.5vw, 2.25rem)` | 1.2 | Section titles |
| `text-xl` | `1.25rem` | 1.5 | Sub-headings |
| `text-base` | `1rem` | 1.6 | Body copy |
| `text-sm` | `0.875rem` | 1.5 | UI elements, labels |
| `text-xs` | `0.75rem` | 1.4 | Captions, metadata |

### Reader typography
- Font: Playfair Display or Source Sans 3 (user-selectable)
- Size: 16–26px (user-adjustable in 2px steps)
- Max line length: 70ch
- Line height: 1.85
- Three themes: Light, Sepia, Dark

---

## Spacing Scale (Tailwind v4)
Uses Tailwind defaults: 1=4px, 2=8px, 3=12px, 4=16px, 5=20px, 6=24px, 8=32px, 10=40px, 12=48px, 16=64px, 20=80px, 24=96px

Section vertical rhythm: `py-16` minimum, `py-20` preferred for landing sections, `py-24` for hero sections.

---

## Component Library

### Buttons
- **Primary**: `bg-navy-900 text-white` — full weight actions
- **Accent**: `bg-amber-500 text-navy-900` — highest-priority CTAs (max 1 per view)
- **Ghost**: `border border-border text-ink-light` — secondary actions
- Height: `h-11` (44px) for forms, `h-10` (40px) for in-UI, `h-9` for compact

### Cards
- Background: `bg-white`, border: `border-border`, radius: `rounded-xl`
- Never use box-shadow on cards — rely on border and background contrast
- Hover: subtle `y: -4` or `x: 4` translate via Framer Motion

### Badges / Pills
- Access tiers: emerald for subscribed, amber for preview, gray for locked
- Labels: `text-xs font-medium px-2.5 py-1 rounded-full border`
- "New" badge: `bg-amber-500 text-white text-xs font-semibold`

### Form elements
- Height: `h-11`, rounded: `rounded-lg`
- Border: `border-border`, focus: `border-navy-700`
- Background: `bg-white` in forms, `bg-cream-50` in settings

### Tables
- Header: `bg-cream-50 border-b border-border text-xs uppercase tracking-wider text-muted`
- Rows: `hover:bg-cream-50 transition-colors border-b border-border`

### Navigation
- Active link: amber underline or amber text
- Dropdown: `bg-white border border-border rounded-xl shadow-lg`

---

## Motion Principles

All animations use Framer Motion. Rules:
1. **No spring for page transitions** — ease curves only (`[0.25, 0.1, 0.25, 1]`)
2. **Stagger** list items at `0.04–0.08s` intervals
3. **Hover**: `y: -4` for cards, `x: 4` for list items — max 200ms duration
4. **Page transitions**: `opacity 0→1, y 16→0` on enter; `opacity 1→0, y 0→-8` on exit, 320ms
5. **Progress bars**: always animated with `transition: { duration: 0.8 }` on mount
6. **No bouncy springs** — `stiffness` > 300 and `damping` < 20 are banned
7. **CAPTCHA shake**: `x: [0, -8, 8, -6, 6, 0]` over 400ms on error

---

## Layout Patterns

### Editorial asymmetric grid (Home hero)
```
┌────────────────────────┬─────────────┐
│                        │  Featured 1 │
│   Hero Feature (2/3)   ├─────────────┤
│                        │  Featured 2 │
└────────────────────────┴─────────────┘
```

### Browse layout
- Sidebar: `w-56 flex-shrink-0 sticky top-24`
- Content: `flex-1 min-w-0`
- Grid: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`

### Dashboard layout
- Main + 320px sidebar: `grid-cols-1 lg:grid-cols-[1fr_320px]`

### Reader layout (mobile)
- Full-screen, swipe-oriented, no sidebar
- Bottom nav with page dots
- Distinct from desktop — not just a resized version

---

## Accent Rule
The amber horizontal rule used before section headings:
```css
.accent-rule::before {
  content: '';
  display: block;
  width: 2.5rem;  /* 40px */
  height: 2px;
  background: #c8882a;
  margin-bottom: 1rem;
}
```

---

## CAPTCHA Component
Custom canvas-based distorted text CAPTCHA:
- 6 random alphanumeric characters (upper-case, excluding ambiguous glyphs)
- Characters rendered with random rotation (±30°), varying size (22–30px), alternating white/amber tones
- Navy gradient background with noise dots and bezier interference lines
- Refresh button generates new code
- Input: monospace, centered, `tracking-widest`
- Error state: Framer Motion shake (`x: [0,-8,8,-6,6,0]`), auto-refresh after 900ms
- Success state: green checkmark overlay on canvas

---

## Responsive Breakpoints
- `sm`: 640px — form layouts, table columns show/hide
- `md`: 768px — sidebar navigation tabs go horizontal
- `lg`: 1024px — sidebar panels appear, editorial grids activate
- Mobile-first for all components

---

## Page Inventory

| Route | Component | Description |
|---|---|---|
| `/` | Home | Editorial hero, featured, categories, CTA |
| `/browse` | Browse | Filterable catalog with grid/list toggle |
| `/content/:id` | ContentDetail | Full metadata, author, related |
| `/reader/:id` | ReaderView | Paginated reader with controls |
| `/login` | Login | Email/password + CAPTCHA |
| `/register` | Register | Registration + password strength + CAPTCHA |
| `/forgot-password` | ForgotPassword | Email → reset link |
| `/reset-password` | ResetPassword | New password + strength meter |
| `/dashboard` | Dashboard | Reading history, stats, continue reading |
| `/subscription` | Subscription | Plan comparison with billing toggle |
| `/account` | AccountSettings | Profile, security, notifications, preferences |
| `/admin` | AdminDashboard | Platform KPIs, top content, access log |
| `/admin/content` | AdminContent | CRUD table for catalog management |
| `/403` | Error403 | Access denied — subscription upsell |
| `/404` | Error404 | Page not found |
| `/500` | Error500 | Server error on navy background |
