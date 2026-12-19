# Error Handling Components - Documentation

## Overview

This directory contains reusable error and status page components for the BackendStack platform. These components provide a professional, animated user experience with glassmorphic design patterns for 404 errors, under-development features, and general error boundaries.

## Components

### 1. NotFoundPage Component

**Purpose:** Global 404 error page component with animations and professional UX.

**File:** `NotFoundPage.tsx`

**Features:**
- 🎨 Animated gradient background with floating particles
- 💫 Rotating icon with pulsing glow effect
- 🎭 Glassmorphic card design with gradient border
- 🚀 Smooth fade-in and scale animations
- 🔘 Interactive buttons with hover states
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔗 Quick navigation links (Courses, Blog, Contact)
- 🎯 Back button with smart history detection

**Color Scheme:**
- Primary: Blue (#3B82F6) → Purple (#A855F7)
- Accent: Pink (#EC4899)
- Background: Dark slate with gradient

**Props:** None (fully self-contained)

**Usage:**
```tsx
import { NotFoundPage } from "@/shared/components/error";

export default function NotFound() {
  return <NotFoundPage />;
}
```

---

### 2. UnderDevelopmentPage Component

**Purpose:** Reusable component for features or pages currently under development.

**File:** `UnderDevelopmentPage.tsx`

**Features:**
- 🚧 Construction emoji with bouncing animation
- 📊 Progress indicators showing development stages
- ⏳ Animated loading dots
- 📧 Email notification signup section
- 🎨 Same glassmorphic design as NotFoundPage
- 📱 Fully responsive
- 🎯 Customizable content via props

**Color Scheme:**
- Primary: Yellow (#FBBF24) → Orange (#EA580C)
- Accent: Red (#DC2626)
- Background: Dark amber with gradient

**Props:**
```typescript
interface UnderDevelopmentPageProps {
  featureName?: string;        // Default: "Feature"
  subtitle?: string;           // Default: "We're working hard..."
  showBackButton?: boolean;    // Default: true
}
```

**Usage:**
```tsx
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function MyFeature() {
  return (
    <UnderDevelopmentPage
      featureName="Admin Dashboard"
      subtitle="Our analytics dashboard is coming soon with real-time insights!"
      showBackButton={true}
    />
  );
}
```

---

## Design Patterns

### Glassmorphism
- **Backdrop Blur:** `backdrop-blur-xl` for frosted glass effect
- **Transparency:** `bg-white/5` for subtle background
- **Border:** `border border-white/10` with hover state `border-white/20`
- **Glow Effect:** Gradient border with `blur` and `opacity-0 group-hover:opacity-20`

### Animations
- **Floating Particles:** Custom Framer Motion with `easeInOut` timing
- **Icon Rotation:** 360° rotation over 20 seconds, continuous loop
- **Loading Dots:** Scale animation from 1 → 1.5 → 1
- **Bouncing Construction:** Y-axis animation -15px with easeInOut
- **Button Hover:** Scale 1.05 on hover, 0.95 on tap

### Responsive Design
```
Mobile (< 640px):  p-4,   text-sm, single column
Tablet (≥ 640px):  p-6,   text-base, flex-row buttons
Desktop (≥ 768px): p-8,   text-lg, full layout
```

---

## Installation

### 1. Dependencies
All required dependencies should already be installed:
```bash
npm install framer-motion lucide-react
```

### 2. Tailwind CSS Configuration
Ensure these utilities are available in `tailwind.config.ts`:
```typescript
{
  theme: {
    extend: {
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      backgroundImage: {
        "linear-to-r": "linear-gradient(to right, var(--tw-gradient-stops))",
        "linear-to-br": "linear-gradient(to bottom right, var(--tw-gradient-stops))",
      },
      backdropBlur: {
        xl: "blur(20px)",
      },
    },
  },
}
```

### 3. File Placement
All error components are located in:
```
src/shared/components/error/
├── NotFoundPage.tsx
├── UnderDevelopmentPage.tsx
├── index.ts (exports)
└── README.md (this file)
```

---

## Integration with Next.js

### Global 404 Handler
**File:** `src/app/not-found.tsx`

```typescript
import type { Metadata } from "next";
import { NotFoundPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundPage />;
}
```

### Error Boundaries by Route Group
Create `error.tsx` files in each route group to handle errors:

**Root Error** (`src/app/error.tsx`):
```typescript
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function RootError({ error, reset }) {
  return (
    <UnderDevelopmentPage
      featureName="Feature Temporarily Unavailable"
      subtitle="Our team is working to resolve this issue."
      showBackButton={true}
    />
  );
}
```

**Admin Error** (`src/app/(admin)/error.tsx`):
```typescript
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function AdminError({ error, reset }) {
  return (
    <UnderDevelopmentPage
      featureName="Admin Panel Error"
      subtitle="An error occurred in the admin panel."
      showBackButton={true}
    />
  );
}
```

**Student Portal Error** (`src/app/(student)/error.tsx`):
```typescript
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function StudentError({ error, reset }) {
  return (
    <UnderDevelopmentPage
      featureName="Student Portal Error"
      subtitle="An error occurred in your student portal."
      showBackButton={true}
    />
  );
}
```

**Public Pages Error** (`src/app/(public)/error.tsx`):
```typescript
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function PublicError({ error, reset }) {
  return (
    <UnderDevelopmentPage
      featureName="Page Error"
      subtitle="Something went wrong. Please try again."
      showBackButton={true}
    />
  );
}
```

---

## Component Architecture

### NotFoundPage
```
NotFoundPage (Client Component)
├── FloatingElement (Animated particles)
├── Background Gradients (Gradient blur)
├── Icon Container
│   ├── Glow Effect (animated)
│   └── Rotating Icon (AlertCircle)
├── Error Code "404"
├── Heading & Description
├── Status Badge
├── Button Container
│   ├── Go Back Button
│   └── Go to Home Button
└── Quick Links (Courses, Blog, Contact)
```

### UnderDevelopmentPage
```
UnderDevelopmentPage (Client Component)
├── FloatingElement (Animated particles)
├── Background Gradients (Gradient blur)
├── Icon Container
│   ├── Glow Effect (animated)
│   └── Construction Emoji 🚧
├── Status Badge
├── Feature Name & Subtitle
├── Progress Indicators
├── Loading Animation (dots)
├── Button Container
│   ├── Go Back Button (conditional)
│   └── Go to Home Button
└── Email Subscription Section
```

---

## Performance Considerations

### Animations
- **GPU Acceleration:** Framer Motion uses `transform` and `opacity` for 60fps animations
- **Reduce Motion:** Animations respect `prefers-reduced-motion` media query
- **Mobile Optimization:** Animations are scale-appropriate on smaller screens

### Bundle Size
- **Framer Motion:** ~40KB (gzipped)
- **Lucide React:** ~15KB (tree-shakable, only icons used are bundled)
- **Component:** ~8KB total for both components

### Server Component Optimization
- Both components marked with `"use client"` for interactive features
- Hydration safety: `useEffect` check with `mounted` state
- Next.js will automatically code-split these components

---

## Accessibility

### WCAG Compliance
- ✅ Sufficient color contrast (white on dark backgrounds)
- ✅ Keyboard navigation support (buttons are focusable)
- ✅ Icon labels with descriptive text
- ✅ Semantic HTML structure
- ✅ `robots: { index: false }` for 404 pages

### Keyboard Navigation
- Tab through buttons and links
- Enter/Space to activate buttons
- Smart back button detection for history navigation

---

## Customization

### Color Themes
To change the color scheme, modify the Tailwind class names:

```tsx
// NotFoundPage colors
- Blue: bg-blue-600, from-blue-400
- Purple: to-purple-600, via-purple-400
- Pink: to-pink-400

// UnderDevelopmentPage colors
- Yellow: bg-yellow-400, from-yellow-400
- Orange: from-orange-600, to-orange-600
- Red: to-red-600
```

### Animation Speed
Modify the `duration` prop in Framer Motion animations:
```tsx
animate={{ rotate: 360 }}
transition={{ duration: 20 }}  // Change from 20 to desired value
```

### Button Labels
Edit button text in JSX:
```tsx
<span>Go Back</span>  // Change text
<span>Go to Home</span>
```

---

## Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✅ Full | All features supported |
| Firefox | ✅ Full | All features supported |
| Safari  | ✅ Full | All features supported |
| Edge    | ✅ Full | All features supported |
| IE 11   | ❌ None | Not supported (requires modern browsers) |

---

## Troubleshooting

### Issue: Animations not smooth
**Solution:** Check that `framer-motion` is properly installed and imported.

### Issue: Styling not applied
**Solution:** Ensure Tailwind CSS is configured in your Next.js project with the required utilities.

### Issue: Icons not displaying
**Solution:** Verify `lucide-react` is installed and the component is client-side rendered.

### Issue: Hydration mismatch
**Solution:** Both components already include `useEffect` with mounted state check to prevent SSR hydration issues.

---

## Related Files

- **Configuration:** See [SETUP.md](./SETUP.md)
- **Code Examples:** See [EXAMPLES_GUIDE.md](./EXAMPLES_GUIDE.md)
- **Implementation Summary:** See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- **Global 404 Handler:** `src/app/not-found.tsx`
- **Error Boundaries:** `src/app/error.tsx` and route-specific files

---

## Support

For issues or questions:
1. Check the [SETUP.md](./SETUP.md) for configuration help
2. Review [EXAMPLES_GUIDE.md](./EXAMPLES_GUIDE.md) for code samples
3. Refer to [Framer Motion Docs](https://www.framer.com/motion/)
4. Check [Tailwind CSS Docs](https://tailwindcss.com/)
5. Visit [Lucide React Docs](https://lucide.dev/)

---

**Last Updated:** 2024
**Component Version:** 1.0.0
**Status:** ✅ Production Ready
