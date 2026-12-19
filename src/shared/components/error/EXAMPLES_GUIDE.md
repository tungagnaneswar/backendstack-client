# Error Handling Components - Code Examples & Implementation Guide

## Table of Contents
1. [Basic Usage](#basic-usage)
2. [NotFoundPage Examples](#notfoundpage-examples)
3. [UnderDevelopmentPage Examples](#underdevelopmentpage-examples)
4. [Error Boundary Examples](#error-boundary-examples)
5. [Advanced Customization](#advanced-customization)
6. [Integration Patterns](#integration-patterns)
7. [Real-World Scenarios](#real-world-scenarios)

---

## Basic Usage

### Example 1: Minimal Setup

```typescript
// src/app/not-found.tsx
import { NotFoundPage } from "@/shared/components/error";

export default function NotFound() {
  return <NotFoundPage />;
}
```

**Result:** Renders global 404 page with all default animations and styling.

---

### Example 2: Import and Display NotFoundPage

```typescript
"use client";

import { NotFoundPage } from "@/shared/components/error";

export default function MyPage() {
  return <NotFoundPage />;
}
```

**Result:** NotFoundPage renders with client-side animations and interactions.

---

### Example 3: UnderDevelopmentPage with Defaults

```typescript
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function ComingSoonPage() {
  return <UnderDevelopmentPage />;
}
```

**Result:** Under-development page with default text: "Feature Coming Soon".

---

## NotFoundPage Examples

### Example 4: Custom 404 for Specific Route

```typescript
// src/app/courses/[id]/not-found.tsx
import type { Metadata } from "next";
import { NotFoundPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "Course Not Found - BackendStack",
  description: "The course you're looking for doesn't exist.",
  robots: { index: false },
};

export default function CourseNotFound() {
  return <NotFoundPage />;
}
```

**Result:** Route-specific 404 page with SEO metadata.

---

### Example 5: 404 with Custom Styling

```typescript
// If you need to wrap NotFoundPage with custom styling
"use client";

import { NotFoundPage } from "@/shared/components/error";

export default function CustomNotFound() {
  return (
    <div className="relative">
      {/* Custom wrapper */}
      <NotFoundPage />
      
      {/* Add custom footer */}
      <footer className="text-center py-4 text-white/50 text-sm bg-black">
        © 2024 BackendStack - All rights reserved
      </footer>
    </div>
  );
}
```

**Result:** NotFoundPage with custom footer added.

---

### Example 6: Detecting 404 and Logging

```typescript
// src/app/not-found.tsx
"use client";

import { useEffect } from "react";
import type { Metadata } from "next";
import { NotFoundPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

export default function NotFound() {
  useEffect(() => {
    // Log 404 to analytics
    if (typeof window !== "undefined") {
      console.error(
        "404 Page Not Found:",
        window.location.pathname
      );
      
      // Send to analytics service
      if (window.gtag) {
        window.gtag("event", "page_not_found", {
          path: window.location.pathname,
        });
      }
    }
  }, []);

  return <NotFoundPage />;
}
```

**Result:** 404 errors are logged to console and analytics.

---

## UnderDevelopmentPage Examples

### Example 7: Feature Under Development (Basic)

```typescript
// src/app/analytics/page.tsx
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function AnalyticsPage() {
  return (
    <UnderDevelopmentPage
      featureName="Analytics Dashboard"
    />
  );
}
```

**Result:** Shows "Analytics Dashboard Coming Soon" with default subtitle.

---

### Example 8: Complete Under-Development Page

```typescript
// src/app/live-classes/page.tsx
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function LiveClassesPage() {
  return (
    <UnderDevelopmentPage
      featureName="Live Classes"
      subtitle="Interactive real-time classes with instructors coming in Q2 2024"
      showBackButton={true}
    />
  );
}
```

**Result:** Custom feature name, subtitle, with back button enabled.

---

### Example 9: Under-Development with Metadata

```typescript
// src/app/video-conferencing/page.tsx
import type { Metadata } from "next";
import { UnderDevelopmentPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "Video Conferencing - Coming Soon",
  description: "High-quality video conferencing for interactive learning.",
};

export default function VideoConferencingPage() {
  return (
    <UnderDevelopmentPage
      featureName="Video Conferencing"
      subtitle="One-on-one video sessions with instructors. Launching soon!"
    />
  );
}
```

**Result:** SEO-optimized under-development page.

---

### Example 10: Conditional Rendering (Beta Feature)

```typescript
// src/app/ai-tutor/page.tsx
"use client";

import { useState, useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

const IS_BETA_ENABLED = false; // Toggle feature

export default function AiTutorPage() {
  const [isBeta, setIsBeta] = useState(false);

  useEffect(() => {
    setIsBeta(IS_BETA_ENABLED);
  }, []);

  if (!isBeta) {
    return (
      <UnderDevelopmentPage
        featureName="AI Tutor"
        subtitle="Personalized AI tutoring powered by advanced machine learning"
        showBackButton={true}
      />
    );
  }

  return (
    <div className="p-8">
      {/* Actual AI Tutor component */}
      <h1>AI Tutor (Beta)</h1>
    </div>
  );
}
```

**Result:** Show under-development page or actual feature based on flag.

---

## Error Boundary Examples

### Example 11: Root Error Boundary

```typescript
// src/app/error.tsx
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
    // Log error to monitoring service
    console.error("Root error:", error);
    
    if (window.gtag) {
      window.gtag("event", "application_error", {
        error_message: error.message,
        error_digest: error.digest,
      });
    }
  }, [error]);

  return (
    <UnderDevelopmentPage
      featureName="Application Error"
      subtitle="We're experiencing technical difficulties. Our team is working to fix this issue."
      showBackButton={true}
    />
  );
}
```

**Result:** Catch-all error handler at root level.

---

### Example 12: Admin Route Error Boundary

```typescript
// src/app/(admin)/error.tsx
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
    console.error("Admin error:", error);
    
    // Alert admin to error
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
    if (adminEmail) {
      fetch("/api/admin/notify-error", {
        method: "POST",
        body: JSON.stringify({
          error: error.message,
          digest: error.digest,
          timestamp: new Date(),
        }),
      }).catch(console.error);
    }
  }, [error]);

  return (
    <div className="p-8">
      <UnderDevelopmentPage
        featureName="Admin Panel Error"
        subtitle="An error occurred in the admin panel. Please refresh the page."
        showBackButton={true}
      />
      
      {/* Show error details in development */}
      {process.env.NODE_ENV === "development" && (
        <div className="mt-8 bg-red-500/10 border border-red-500/50 rounded p-4 text-red-200">
          <p className="font-semibold">Debug Info:</p>
          <pre className="text-xs overflow-auto">{error.message}</pre>
          <button
            onClick={reset}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
```

**Result:** Admin-specific error handling with development debug info.

---

### Example 13: Specific Route Error Boundary

```typescript
// src/app/dashboard/error.tsx
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <UnderDevelopmentPage
      featureName="Dashboard"
      subtitle="The dashboard is temporarily unavailable. Please try again."
      showBackButton={true}
    />
  );
}
```

**Result:** Dashboard-specific error page.

---

### Example 14: Error with Retry Mechanism

```typescript
// src/app/courses/error.tsx
"use client";

import { useState } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function CoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = () => {
    setIsRetrying(true);
    reset();
    setTimeout(() => setIsRetrying(false), 1000);
  };

  return (
    <div className="relative">
      <UnderDevelopmentPage
        featureName="Courses Loading Error"
        subtitle="Unable to load courses. Please try again."
        showBackButton={true}
      />
      
      {/* Retry button overlay */}
      <div className="fixed bottom-8 right-8">
        <button
          onClick={handleRetry}
          disabled={isRetrying}
          className={`px-6 py-3 rounded-lg font-semibold text-white transition-all ${
            isRetrying
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isRetrying ? "Retrying..." : "Retry"}
        </button>
      </div>
    </div>
  );
}
```

**Result:** Error page with retry button.

---

## Advanced Customization

### Example 15: Custom Styled Error Page

```typescript
// src/app/custom-error/page.tsx
"use client";

import { UnderDevelopmentPage } from "@/shared/components/error";

export default function CustomErrorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Custom header */}
      <header className="py-4 px-8 border-b border-white/10 bg-white/5 backdrop-blur">
        <h1 className="text-white font-bold text-xl">BackendStack</h1>
      </header>

      {/* Error content */}
      <div className="flex-1">
        <UnderDevelopmentPage
          featureName="Custom Feature"
          subtitle="This feature is being enhanced."
        />
      </div>

      {/* Custom footer */}
      <footer className="py-6 px-8 border-t border-white/10 bg-white/5 backdrop-blur text-center text-white/50 text-sm">
        <p>© 2024 BackendStack. All rights reserved.</p>
      </footer>
    </div>
  );
}
```

**Result:** Error page with custom header and footer.

---

### Example 16: Error Page with Notification

```typescript
// src/app/notification-error/page.tsx
"use client";

import { useState, useEffect } from "react";
import { UnderDevelopmentPage } from "@/shared/components/error";
import { Bell } from "lucide-react";

export default function NotificationErrorPage() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setSubscribed(true);
      }
    } catch (error) {
      console.error("Subscription failed:", error);
    }
  };

  return (
    <div className="relative">
      <UnderDevelopmentPage
        featureName="Advanced Analytics"
        subtitle="Real-time insights and reporting coming soon"
      />

      {/* Custom notification overlay */}
      {!subscribed && (
        <div className="fixed bottom-8 left-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-4 max-w-sm">
          <div className="flex items-center gap-3 mb-3">
            <Bell className="w-5 h-5 text-yellow-400" />
            <p className="text-white font-semibold">Stay Updated</p>
          </div>
          <form onSubmit={handleSubscribe} className="space-y-3">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full px-3 py-2 rounded bg-yellow-600 hover:bg-yellow-700 text-white font-semibold text-sm"
            >
              Notify Me
            </button>
          </form>
        </div>
      )}

      {subscribed && (
        <div className="fixed bottom-8 left-8 bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-200">
          ✓ Thanks! We'll notify you when it's ready.
        </div>
      )}
    </div>
  );
}
```

**Result:** Error page with subscription notification overlay.

---

## Integration Patterns

### Example 17: Lazy Loading Under-Development Page

```typescript
// src/app/heavy-feature/page.tsx
"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeavyFeature = dynamic(() => import("./HeavyFeature"), {
  loading: () => <div>Loading...</div>,
  ssr: false,
});

const UnderDevPage = dynamic(
  () =>
    import("@/shared/components/error").then(
      (mod) => mod.UnderDevelopmentPage
    ),
  { ssr: true }
);

export default function HeavyFeaturePage() {
  const isFeatureReady = false;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {isFeatureReady ? <HeavyFeature /> : <UnderDevPage />}
    </Suspense>
  );
}
```

**Result:** Lazy-loaded under-development page.

---

### Example 18: Route-Based Error Handling

```typescript
// src/app/protected/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function ProtectedPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  if (status === "unauthenticated") {
    return (
      <UnderDevelopmentPage
        featureName="Access Denied"
        subtitle="Please sign in to access this feature."
        showBackButton={true}
      />
    );
  }

  if (!session?.user?.role || session.user.role !== "admin") {
    return (
      <UnderDevelopmentPage
        featureName="Insufficient Permissions"
        subtitle="You don't have permission to access this page."
        showBackButton={true}
      />
    );
  }

  return <div>Protected content here</div>;
}
```

**Result:** Route protected with permission checking.

---

### Example 19: Feature Flag Integration

```typescript
// src/app/features/page.tsx
"use client";

import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function FeaturesPage() {
  const { flags } = useFeatureFlags();

  if (!flags?.videoConferencing?.enabled) {
    return (
      <UnderDevelopmentPage
        featureName="Video Conferencing"
        subtitle={
          flags?.videoConferencing?.eta
            ? `Coming ${flags.videoConferencing.eta}`
            : "Coming soon"
        }
      />
    );
  }

  return <div>Video Conferencing Feature</div>;
}
```

**Result:** Feature-flag controlled under-development page.

---

## Real-World Scenarios

### Example 20: Course Not Found With Suggestions

```typescript
// src/app/courses/[id]/not-found.tsx
"use client";

import { useEffect, useState } from "react";
import type { Metadata } from "next";
import { UnderDevelopmentPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "Course Not Found",
};

export default function CourseNotFound() {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  useEffect(() => {
    // Fetch similar courses
    fetch("/api/courses/suggestions")
      .then((res) => res.json())
      .then(setSuggestions)
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 to-slate-900 p-8">
      <UnderDevelopmentPage
        featureName="Course Not Found"
        subtitle="The course you're looking for doesn't exist or has been removed."
      />

      {suggestions.length > 0 && (
        <div className="mt-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">
            You might be interested in:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((course) => (
              <a
                key={course.id}
                href={`/courses/${course.id}`}
                className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-4 hover:border-white/20 transition"
              >
                <h3 className="text-white font-semibold mb-2">
                  {course.title}
                </h3>
                <p className="text-white/60 text-sm">{course.description}</p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

**Result:** 404 with similar course suggestions.

---

### Example 21: Maintenance Mode

```typescript
// src/app/maintenance/page.tsx
import type { Metadata } from "next";
import { UnderDevelopmentPage } from "@/shared/components/error";

export const metadata: Metadata = {
  title: "Scheduled Maintenance",
  robots: { index: false },
};

const MAINTENANCE_END_TIME = new Date("2024-12-25T10:00:00Z");

export default function MaintenancePage() {
  const now = new Date();
  const timeRemaining = MAINTENANCE_END_TIME.getTime() - now.getTime();
  const hoursRemaining = Math.floor(timeRemaining / (1000 * 60 * 60));
  const minutesRemaining = Math.floor(
    (timeRemaining % (1000 * 60 * 60)) / (1000 * 60)
  );

  return (
    <UnderDevelopmentPage
      featureName="Scheduled Maintenance"
      subtitle={`We're performing maintenance. Back online in approximately ${hoursRemaining}h ${minutesRemaining}m`}
      showBackButton={false}
    />
  );
}
```

**Result:** Maintenance mode page with countdown.

---

### Example 22: A/B Test Error Page

```typescript
// src/app/ab-test-error/page.tsx
"use client";

import { useEffect, useState } from "react";
import { NotFoundPage } from "@/shared/components/error";
import { UnderDevelopmentPage } from "@/shared/components/error";

export default function ABTestErrorPage() {
  const [variant, setVariant] = useState<"a" | "b">("a");

  useEffect(() => {
    // Determine variant (50/50 split)
    const selectedVariant = Math.random() > 0.5 ? "a" : "b";
    setVariant(selectedVariant);

    // Track in analytics
    if (window.gtag) {
      window.gtag("event", "error_page_variant", {
        variant: selectedVariant,
      });
    }
  }, []);

  if (variant === "a") {
    return <NotFoundPage />;
  }

  return (
    <UnderDevelopmentPage
      featureName="Page Error"
      subtitle="Something went wrong while loading this page."
    />
  );
}
```

**Result:** A/B tested error pages.

---

## Summary

These 22 examples demonstrate:
- ✅ Basic component usage
- ✅ 404 page implementation
- ✅ Under-development page customization
- ✅ Error boundary setup
- ✅ Advanced customization patterns
- ✅ Integration with Next.js features
- ✅ Real-world use cases

For more information, refer to:
- [README.md](./README.md) - Component documentation
- [SETUP.md](./SETUP.md) - Setup and configuration guide
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Quick reference

---

**Last Updated:** 2024
**Examples Version:** 1.0.0
**Status:** ✅ Complete
