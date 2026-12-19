# Error Handling Components - Setup & Configuration Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Integration Steps](#integration-steps)
5. [Testing](#testing)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before setting up the error components, ensure you have:

### Required Packages
```bash
# Core dependencies (should already be installed)
npm list framer-motion lucide-react next tailwindcss
```

**Minimum Versions:**
- `next`: 15.0.0 or higher (app router support)
- `react`: 18.0.0 or higher
- `react-dom`: 18.0.0 or higher
- `tailwindcss`: 3.4.0 or higher
- `framer-motion`: 11.0.0 or higher
- `lucide-react`: 0.400.0 or higher

### File Structure
```
backendstack-client/
├── src/
│   ├── app/
│   │   ├── not-found.tsx          ← Global 404 handler
│   │   ├── error.tsx              ← Root error boundary
│   │   ├── (admin)/error.tsx       ← Admin error boundary
│   │   ├── (student)/error.tsx     ← Student error boundary
│   │   └── (public)/error.tsx      ← Public pages error boundary
│   └── shared/
│       └── components/
│           └── error/             ← Error component library
│               ├── NotFoundPage.tsx
│               ├── UnderDevelopmentPage.tsx
│               ├── index.ts
│               └── README.md
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Installation

### Step 1: Verify Dependencies

```bash
cd backendstack-client
npm install
```

Check versions:
```bash
npm list framer-motion lucide-react
```

**Expected Output:**
```
├── framer-motion@11.0.0 or higher
└── lucide-react@0.400.0 or higher
```

### Step 2: Component Files

All component files should be present in:
```
src/shared/components/error/
├── NotFoundPage.tsx
├── UnderDevelopmentPage.tsx
├── index.ts
└── EXAMPLES.tsx
```

If any files are missing, copy them from the project repository.

### Step 3: Verify Imports

Check that `src/shared/components/error/index.ts` exports both components:

```typescript
export { NotFoundPage } from "./NotFoundPage";
export { UnderDevelopmentPage } from "./UnderDevelopmentPage";
```

---

## Configuration

### Tailwind CSS Configuration

Verify `tailwind.config.ts` includes necessary utilities:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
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
      colors: {
        // Custom color stops for gradients
        "blue-600": "rgb(37, 99, 235)",
        "purple-600": "rgb(147, 51, 234)",
        "pink-600": "rgb(236, 72, 153)",
        "yellow-600": "rgb(202, 138, 4)",
        "orange-600": "rgb(234, 88, 12)",
      },
    },
  },
  plugins: [],
};

export default config;
```

### TypeScript Configuration

Ensure `tsconfig.json` includes path aliases:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Next.js Configuration

Verify `next.config.ts` is correctly configured:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure app directory is enabled (default in Next.js 13+)
  // No special configuration needed for error components
};

export default nextConfig;
```

---

## Integration Steps

### Step 1: Global 404 Handler

Create `src/app/not-found.tsx`:

```typescript
import type { Metadata } from "next";
import { NotFoundPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description:
    "The page you're looking for doesn't exist. Return to BackendStack and explore our AI-powered learning platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundPage />;
}
```

**Purpose:** Handles all 404 errors throughout the app when a route doesn't match.

### Step 2: Root Error Boundary

Create `src/app/error.tsx`:

```typescript
"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <UnderDevelopmentPage
      featureName="Feature Temporarily Unavailable"
      subtitle="We're experiencing technical difficulties. Our team has been notified and is working to resolve this issue. Please try again in a few moments."
      showBackButton={true}
    />
  );
}
```

**Purpose:** Catches unhandled errors at the root app level.

### Step 3: Admin Route Error Boundary

Create `src/app/(admin)/error.tsx`:

```typescript
"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin panel error:", error);
  }, [error]);

  return (
    <UnderDevelopmentPage
      featureName="Admin Panel Error"
      subtitle="An error occurred in the admin panel. Please refresh the page or contact support if the problem persists."
      showBackButton={true}
    />
  );
}
```

**Purpose:** Handles errors specific to admin routes.

### Step 4: Student Route Error Boundary

Create `src/app/(student)/error.tsx`:

```typescript
"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function StudentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Student portal error:", error);
  }, [error]);

  return (
    <UnderDevelopmentPage
      featureName="Student Portal Error"
      subtitle="An error occurred while accessing your student portal. Please try again or contact support."
      showBackButton={true}
    />
  );
}
```

**Purpose:** Handles errors in the student portal.

### Step 5: Public Route Error Boundary

Create `src/app/(public)/error.tsx`:

```typescript
"use client";

import { useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function PublicError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Public page error:", error);
  }, [error]);

  return (
    <UnderDevelopmentPage
      featureName="Page Error"
      subtitle="Something went wrong while loading this page. Please try again or return to the home page."
      showBackButton={true}
    />
  );
}
```

**Purpose:** Handles errors in public-facing routes.

### Step 6: Optional - Custom Error Pages

Create error pages for specific features:

```typescript
// src/app/(student)/dashboard/error.tsx
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function DashboardError({ error, reset }) {
  return (
    <UnderDevelopmentPage
      featureName="Dashboard"
      subtitle="The dashboard is temporarily unavailable. Please try again later."
      showBackButton={true}
    />
  );
}
```

---

## Testing

### Test 1: Visit Non-Existent Route

1. Open your application
2. Navigate to a non-existent URL (e.g., `/this-page-does-not-exist`)
3. Verify the 404 page displays correctly with animations

**Expected Result:**
- NotFoundPage component renders
- Animations play smoothly
- Buttons navigate correctly

### Test 2: Test Under Development Page

Create a test page to verify UnderDevelopmentPage:

```typescript
// src/app/test-under-development/page.tsx
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function TestPage() {
  return (
    <UnderDevelopmentPage
      featureName="Analytics Dashboard"
      subtitle="Our powerful analytics dashboard is coming soon!"
      showBackButton={true}
    />
  );
}
```

1. Navigate to `/test-under-development`
2. Verify the page renders with correct content
3. Test buttons and email signup

### Test 3: Test Error Boundary (Development Only)

Create a test error page:

```typescript
// src/app/test-error/page.tsx
"use client";

export default function TestErrorPage() {
  throw new Error("Test error!");
}
```

1. In development, Next.js shows the error overlay
2. Close the overlay (click X in development)
3. Verify error boundary catches the error
4. Confirm UnderDevelopmentPage renders

### Test 4: Responsive Design

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on various screen sizes:
   - Mobile: 375px (iPhone SE)
   - Tablet: 768px (iPad)
   - Desktop: 1920px (Full HD)
4. Verify layout adapts correctly

### Test 5: Animations Performance

1. Open DevTools (F12)
2. Go to Performance tab
3. Record while page loads and animates
4. Verify 60 FPS animation performance

---

## Troubleshooting

### Issue: Components Not Rendering

**Symptoms:**
- Blank page or error message
- Components don't appear

**Solutions:**
1. Verify all component files exist in `src/shared/components/error/`
2. Check imports are correct: `@/shared/components/error`
3. Ensure `src` path alias is configured in `tsconfig.json`
4. Check browser console for errors

**Debug:**
```bash
# Check TypeScript compilation
npm run build

# Check for import errors
npm run lint
```

### Issue: Styling Not Applied

**Symptoms:**
- No colors or animations
- Plain white background
- Text not visible

**Solutions:**
1. Verify `src/` is included in Tailwind content paths
2. Check Tailwind CSS is imported in `src/app/globals.css`
3. Restart development server: `npm run dev`
4. Clear Next.js cache: `rm -rf .next` then `npm run dev`

**Verify Tailwind:**
```bash
npm run build  # Check for Tailwind errors
```

### Issue: Animations Choppy/Laggy

**Symptoms:**
- Animations stutter or drop frames
- Performance issues on older devices

**Solutions:**
1. Check if other heavy processes running
2. Verify browser hardware acceleration is enabled
3. Test in different browser
4. Check DevTools Performance tab for bottlenecks

**Disable Some Animations (if needed):**
```tsx
// In component
const isMobile = window.innerWidth < 640;
animate={{ rotate: isMobile ? undefined : 360 }}
```

### Issue: Hydration Mismatch Error

**Symptoms:**
- Error: "Hydration failed"
- Page flickering on load

**Solution:** This is already handled in the components with:
```typescript
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return null;
```

If you still see errors:
1. Ensure `"use client"` directive is present
2. Check no Server Components are trying to use these
3. Restart development server

### Issue: Import Path Not Working

**Symptoms:**
- Error: "Cannot find module '@/shared/components/error'"
- Red squiggly lines in IDE

**Solution:**
1. Verify `tsconfig.json` has correct paths:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

2. Restart IDE/TypeScript server (Ctrl+Shift+P > "Restart TypeScript Server")

### Issue: Icons Not Displaying

**Symptoms:**
- No icons showing
- Placeholder or error icon appears

**Solution:**
1. Verify `lucide-react` is installed: `npm list lucide-react`
2. Check icon names are correct in component code
3. Ensure components are client-side with `"use client"`

### Issue: Color Gradient Not Working

**Symptoms:**
- Text appears white instead of gradient
- Background color is flat

**Solution:**
1. Verify Tailwind includes `bg-clip-text` utility
2. Check gradient classes are correct:
```tsx
// Correct
bg-linear-to-r from-blue-400 via-purple-400 to-pink-400

// Incorrect (may not work)
bg-gradient-to-r
```

3. If using custom Tailwind config, ensure `backgroundImage` is configured

---

## Performance Tuning

### Bundle Size Optimization

Check component bundle size:
```bash
npm run build

# Look for component chunk sizes in .next/static/chunks
```

### Animation Performance

For slower devices, reduce animation complexity:

```typescript
// Reduce animation counts
const [count] = useState(3);  // Instead of 5

// Reduce duration
duration={8}  // Instead of 12

// Use will-change sparingly
className="will-change-transform"
```

### Image Optimization

If adding images to error pages:
```typescript
import Image from "next/image";

<Image
  src="/error-illustration.png"
  alt="Error illustration"
  width={400}
  height={400}
/>
```

---

## Deployment Considerations

### Production Checklist

- [ ] All component files copied to production
- [ ] Environment variables configured
- [ ] 404 page metadata optimized for SEO
- [ ] Error boundaries configured for all routes
- [ ] Animations tested on target devices
- [ ] Performance acceptable (animations 60 FPS)
- [ ] Accessibility reviewed (keyboard nav, contrast)
- [ ] Tested on all target browsers

### Environment-Specific Configuration

```typescript
// Disable animations in production (optional)
const disableAnimations = process.env.NODE_ENV === "production";

animate={disableAnimations ? {} : { rotate: 360 }}
```

### Analytics Integration

Track 404 errors:
```typescript
useEffect(() => {
  // Log 404 to analytics
  if (window.gtag) {
    window.gtag("event", "page_not_found", {
      page_path: window.location.pathname,
    });
  }
}, []);
```

---

## Next Steps

1. ✅ Follow all setup steps above
2. 📖 Review [README.md](./README.md) for component documentation
3. 💻 Check [EXAMPLES_GUIDE.md](./EXAMPLES_GUIDE.md) for code examples
4. 🧪 Run test cases from the [Testing](#testing) section
5. 🚀 Deploy to production

---

**Last Updated:** 2024
**Setup Version:** 1.0.0
**Status:** ✅ Ready for Implementation
