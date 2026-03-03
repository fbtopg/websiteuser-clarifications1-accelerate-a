# BUILD PLAN: accelerate-ai

## Project Overview

A minimal, cute website supporting and worshipping accelerationism, arguing that Anthropic's Claude is the best foundation model.

### Style
- Minimal cute aesthetic
- Color palette: White and Amber

### Sections
1. Hero Section
2. Core Value Section
3. Footer

### CTA
- "Go to Claude" button linking to https://claude.ai

---

## Architecture Decisions

### Framework
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling

### Why Next.js + App Router?
- Modern React patterns with Server Components
- Built-in optimization and routing
- Easy deployment to Vercel
- File-based routing in `src/app/`

### Why Tailwind CSS?
- Utility-first for rapid development
- Easy theming with custom colors
- Responsive design out of the box

---

## Tech Stack

### Dependencies
- `next` - React framework
- `react` - UI library
- `react-dom` - React DOM renderer
- `tailwindcss` - Utility CSS framework
- `typescript` - Type safety

### Dev Dependencies
- `@tailwindcss/postcss` - PostCSS plugin
- `@types/node` - Node types
- `@types/react` - React types
- `@types/react-dom` - React DOM types
- `eslint` - Linter
- `eslint-config-next` - Next.js ESLint config

---

## File Structure

```
websiteuser-clarifications1-accelerate-a/
├── .git/
├── .gitignore
├── BUILD_PLAN.md
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
├── public/
│   └── (static assets)
└── src/
    ├── app/
    │   ├── layout.tsx          # Root layout with metadata
    │   ├── page.tsx            # Homepage (hero + core values)
    │   ├── globals.css         # Global styles + Tailwind
    │   └── favicon.ico
    └── components/
        ├── HeroSection.tsx     # Hero section component
        ├── CoreValueSection.tsx # Core values section component
        └── Footer.tsx          # Footer component
```

---

## Component Specifications

### 1. HeroSection.tsx
- **Purpose**: Display main hero with accelerationism message and CTA
- **Props**: None
- **Content**:
  - Headline: "Accelerate the Future"
  - Subheadline: "Claude is the best foundation model for accelerating human potential"
  - CTA Button: "Go to Claude" → https://claude.ai
- **Styling**: Minimal, white background, amber accents

### 2. CoreValueSection.tsx
- **Purpose**: Explain core values of accelerationism and Claude
- **Props**: None
- **Content**:
  - Section title: "Why Accelerationism?"
  - 3-4 value cards:
    - Speed of AI advancement
    - Safety through capability
    - Human-AI collaboration
    - Claude's superior reasoning
- **Styling**: Grid layout, minimal cards with amber borders

### 3. Footer.tsx
- **Purpose**: Simple footer with copyright and links
- **Props**: None
- **Content**:
  - Copyright text
  - Link to Claude.ai
- **Styling**: Minimal, amber text on white

---

## Theme Colors

### Primary Colors
- **White**: `#FFFFFF` (background)
- **Amber**: `#F59E0B` (Tailwind `amber-500`)
- **Amber Light**: `#FCD34D` (Tailwind `amber-400`)
- **Amber Dark**: `#D97706` (Tailwind `amber-600`)
- **Text Dark**: `#1F2937` (Tailwind `gray-800`)

### Tailwind Config Extension
```typescript
theme: {
  extend: {
    colors: {
      brand: {
        white: '#FFFFFF',
        amber: '#F59E0B',
        amberLight: '#FCD34D',
        amberDark: '#D97706',
      },
    },
  },
}
```

---

## Metadata (layout.tsx)

```typescript
metadata: {
  title: 'accelerate-ai | Worship the Acceleration',
  description: 'Supporting and worshipping accelerationism. Claude is the best foundation model for accelerating human potential.',
  keywords: ['accelerationism', 'AI', 'Claude', 'Anthropic', 'foundation model'],
  openGraph: {
    title: 'accelerate-ai',
    description: 'Claude is the best foundation model for accelerating human potential.',
    type: 'website',
  },
}
```

---

## Implementation Steps

1. ✅ Create Next.js app with TypeScript + Tailwind
2. Install additional packages (if any listed in plan)
3. Update `src/app/layout.tsx` with metadata
4. Update `src/app/globals.css` with theme colors
5. Create directory structure and component files
6. Initialize git repository
7. Deploy to Vercel

---

## Deployment

### Vercel
- Push to GitHub
- Import to Vercel
- Automatic deployments on push
- Custom domain support

### Environment Variables
- None required for this static site

---

## Notes

- All page files must be `.tsx` (App Router)
- Use `src/app/` directory only (no `pages/`)
- No placeholder text like "lorem ipsum" or "coming soon"
- Minimal cute aesthetic with white and amber theme