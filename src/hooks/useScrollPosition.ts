import { useState, useEffect } from 'react';

export function useScrollPosition(_threshold = 80): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
}

export function useNavbarShrunk(threshold = 80): boolean {
  const scrollY = useScrollPosition(threshold);
  return scrollY > threshold;
}
