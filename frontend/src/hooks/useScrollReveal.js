import { useEffect, useRef } from "react";

/**
 * Custom hook for scroll reveal animation
 * @param {Object} options - Configuration options
 * @param {string} options.origin - Animation origin: 'bottom', 'top', 'left', 'right' (default: 'bottom')
 * @param {number} options.distance - Distance in pixels for animation (default: 50)
 * @param {number} options.duration - Animation duration in ms (default: 800)
 * @param {number} options.delay - Delay before animation starts in ms (default: 0)
 * @param {number} options.threshold - Intersection threshold (0-1) (default: 0.1)
 * @param {boolean} options.once - Whether to animate only once (default: true)
 */
export const useScrollReveal = ({
  origin = "bottom",
  distance = 50,
  duration = 800,
  delay = 0,
  threshold = 0.1,
  once = true,
} = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial styles
    element.style.opacity = "0";
    element.style.transform = getInitialTransform(origin, distance);
    element.style.transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`;

    // Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate in
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translate(0, 0)";
            
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            // Animate out (if not once)
            entry.target.style.opacity = "0";
            entry.target.style.transform = getInitialTransform(origin, distance);
          }
        });
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px", // Start animation slightly before element is visible
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [origin, distance, duration, delay, threshold, once]);

  return elementRef;
};

/**
 * Get initial transform based on origin
 */
const getInitialTransform = (origin, distance) => {
  switch (origin) {
    case "top":
      return `translateY(-${distance}px)`;
    case "bottom":
      return `translateY(${distance}px)`;
    case "left":
      return `translateX(-${distance}px)`;
    case "right":
      return `translateX(${distance}px)`;
    default:
      return `translateY(${distance}px)`;
  }
};

/**
 * Higher-order component for scroll reveal
 */
export const withScrollReveal = (Component, options = {}) => {
  return (props) => {
    const ref = useScrollReveal(options);
    return (
      <div ref={ref}>
        <Component {...props} />
      </div>
    );
  };
};

