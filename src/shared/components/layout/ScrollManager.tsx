"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export interface ScrollManagerProps {
  /**
   * Whether to scroll to top when the component mounts (e.g., on page refresh)
   * @default false - Preserves browser's default scroll restoration behavior
   */
  scrollToTopOnMount?: boolean;

  /**
   * Whether to scroll to top when the route/pathname changes
   * @default true
   */
  scrollToTopOnRouteChange?: boolean;

  /**
   * Optional array of pathnames or RegExp where scroll behavior should be ignored.
   * Useful for route-based configuration.
   */
  disabledPaths?: (string | RegExp)[];

  /**
   * Scroll behavior style (instant or smooth)
   * @default "instant"
   */
  scrollBehavior?: ScrollBehavior;

  /**
   * If true, prevents forced scrolling during back/forward navigation,
   * allowing the browser to natively restore the previous scroll position.
   * @default true
   */
  restoreScrollOnBack?: boolean;
}

// Stable empty array reference for default prop to avoid unnecessary re-renders
const EMPTY_PATHS: (string | RegExp)[] = [];

/**
 * Utility to safely match paths.
 * Ensures a string path only matches exactly or as a clean subpath.
 * Example: target="/search" matches "/search" and "/search/results" but NOT "/searching"
 */
function isPathMatch(currentPath: string, targetPath: string | RegExp): boolean {
  if (typeof targetPath === "string") {
    return currentPath === targetPath || currentPath.startsWith(targetPath + "/");
  }
  return targetPath.test(currentPath);
}

/**
 * A hook to control scroll behavior per-page or globally.
 */
export function useScrollRestoration({
  scrollToTopOnMount = false,
  scrollToTopOnRouteChange = true,
  disabledPaths = EMPTY_PATHS,
  scrollBehavior = "instant",
  restoreScrollOnBack = true,
}: ScrollManagerProps = {}) {
  const pathname = usePathname();
  const isInitialMount = useRef(true);
  const isPopState = useRef(false);

  // Track popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      isPopState.current = true;
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const wasPopState = isPopState.current;
    
    // Reset popstate flag for the next navigation
    if (wasPopState) {
      isPopState.current = false;
    }

    // 1. Skip if the path is explicitly disabled
    const isDisabled = disabledPaths.some((path) => isPathMatch(pathname, path));
    if (isDisabled) {
      isInitialMount.current = false;
      return;
    }

    // 2. Skip if the URL contains a hash (preserves anchor link behavior)
    if (window.location.hash) {
      isInitialMount.current = false;
      return;
    }

    // 3. Skip if it was a back/forward navigation and restoreScrollOnBack is true
    if (wasPopState && restoreScrollOnBack) {
      isInitialMount.current = false;
      return;
    }

    let rafId: number;

    const performScroll = () => {
      // Use requestAnimationFrame to ensure DOM has updated
      // and prevent jitter during rapid navigation
      rafId = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: scrollBehavior });
      });
    };

    // 4. Handle initial mount (page load/refresh)
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (scrollToTopOnMount) {
        performScroll();
      }
    } 
    // 5. Handle subsequent route changes
    else if (scrollToTopOnRouteChange) {
      performScroll();
    }

    // Cleanup pending animation frame if component unmounts or navigates again quickly
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    pathname, 
    scrollToTopOnMount, 
    scrollToTopOnRouteChange, 
    disabledPaths, 
    scrollBehavior, 
    restoreScrollOnBack
  ]);
}

/**
 * A declarative component version of useScrollRestoration.
 * Place this globally in your layout for app-wide configuration,
 * or use per-page for specific overrides.
 */
export function ScrollManager(props: ScrollManagerProps) {
  useScrollRestoration(props);
  return null;
}

