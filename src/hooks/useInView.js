import { useEffect, useRef, useState } from "react";

/**
 * Hook that observes when elements enter the viewport.
 * Returns a ref and a boolean indicating visibility.
 */
export function useInView({ threshold = 0.1, root = null, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(element);
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [root, rootMargin, threshold]);

  return [ref, isInView];
}
