import { useRef, useCallback } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

interface MagneticOptions {
  strength?: number;
  damping?: number;
  stiffness?: number;
}

export function useMagnetic(options: MagneticOptions = {}) {
  const { strength = 0.3, damping = 15, stiffness = 150 } = options;
  const ref = useRef<HTMLElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping, stiffness };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const xTransformed = useTransform(xSpring, (value) => value * strength);
  const yTransformed = useTransform(ySpring, (value) => value * strength);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      x.set(distanceX);
      y.set(distanceY);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    ref,
    x: xTransformed,
    y: yTransformed,
    handleMouseMove,
    handleMouseLeave,
  };
}
