import React, { Suspense, useEffect, useRef, useState } from 'react';

const SkeletonLoader = () => (
  <div className="w-full bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 animate-pulse">
    <div className="container mx-auto px-4 md:px-6 py-20">
      {/* Skeleton title */}
      <div className="h-12 bg-gray-200 rounded-lg mb-8 max-w-md mx-auto"></div>
      
      {/* Skeleton content grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded-lg"></div>
          <div className="h-8 bg-gray-200 rounded-lg w-5/6"></div>
          <div className="h-4 bg-gray-100 rounded-lg"></div>
          <div className="h-4 bg-gray-100 rounded-lg w-4/5"></div>
        </div>
        <div className="space-y-4">
          <div className="h-64 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  </div>
);

/**
 * LazySection - Intelligent lazy loading with IntersectionObserver
 * 
 * Features:
 * - Only loads component when approaching viewport (configurable threshold)
 * - Prevents loader flash for already-loaded sections
 * - Maintains scroll position with accurate placeholder heights
 * - Automatically disconnects observer after load
 * 
 * @param {React.Component} component - The component to lazy load
 * @param {string} id - Unique identifier for the section
 * @param {number} threshold - Distance from viewport to trigger load (in pixels)
 */
const LazySection = ({ component: Component, id, threshold = 300 }) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Skip observer if already loaded
    if (hasLoaded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Trigger load when within threshold of viewport
          if (entry.isIntersecting || entry.boundingClientRect.top < threshold) {
            setShouldLoad(true);
            setHasLoaded(true);
            observer.disconnect();
          }
        });
      },
      {
        // Load before entering viewport
        rootMargin: `${threshold}px`,
        threshold: 0.01
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [threshold, hasLoaded]);

  return (
    <div ref={sectionRef} id={id} className="w-full">
      {shouldLoad ? (
        <Suspense fallback={<SkeletonLoader />}>
          <Component />
        </Suspense>
      ) : (
        // Minimal placeholder - prevents layout shift
        <div className="min-h-[200px] bg-transparent" />
      )}
    </div>
  );
};

export default LazySection;