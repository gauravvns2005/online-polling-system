import { useEffect, useRef } from "react";
import "./ScrollReveal.css";

/**
 * ScrollReveal Component - Adds smooth scroll animation to children
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to animate
 * @param {string} props.direction - Animation direction: 'up', 'down', 'left', 'right', 'fade' (default: 'up')
 * @param {number} props.delay - Delay in ms before animation starts (default: 0)
 * @param {number} props.duration - Animation duration in ms (default: 800)
 * @param {number} props.distance - Distance in pixels for slide animation (default: 50)
 * @param {boolean} props.once - Whether to animate only once (default: true)
 */
const ScrollReveal = ({
  children,
  direction = "up",
  delay = 0,
  duration = 800,
  distance = 50,
  once = true,
}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial styles based on direction
    const initialStyles = getInitialStyles(direction, distance);
    element.style.opacity = "0";
    element.style.transform = initialStyles.transform;
    element.style.transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`;

    // Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate in
            setTimeout(() => {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translate(0, 0) scale(1)";
            }, delay);

            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            // Animate out (if not once)
            entry.target.style.opacity = "0";
            entry.target.style.transform = initialStyles.transform;
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [direction, delay, duration, distance, once]);

  return (
    <div ref={elementRef} className="scroll-reveal">
      {children}
    </div>
  );
};

const getInitialStyles = (direction, distance) => {
  switch (direction) {
    case "up":
      return { transform: `translateY(${distance}px)` };
    case "down":
      return { transform: `translateY(-${distance}px)` };
    case "left":
      return { transform: `translateX(${distance}px)` };
    case "right":
      return { transform: `translateX(-${distance}px)` };
    case "fade":
      return { transform: "translate(0, 0)" };
    case "scale":
      return { transform: "scale(0.9)" };
    default:
      return { transform: `translateY(${distance}px)` };
  }
};

export default ScrollReveal;

