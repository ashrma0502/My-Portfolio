import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [data-interactive="true"]';

export const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 520, damping: 32, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 520, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    syncEnabled();
    finePointer.addEventListener('change', syncEnabled);
    reducedMotion.addEventListener('change', syncEnabled);

    return () => {
      finePointer.removeEventListener('change', syncEnabled);
      reducedMotion.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor');
      return;
    }

    document.documentElement.classList.add('custom-cursor');

    const handleMove = (e) => {
      // Offset by half of the 32px base ring so center-origin scale stays aligned.
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
      setIsVisible(true);
    };

    const handleOver = (e) => {
      setIsHovering(Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR)));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isHovering ? 1.5 : 1,
        backgroundColor: isHovering
          ? 'rgba(6, 182, 212, 0.12)'
          : 'rgba(139, 92, 246, 0.25)',
        borderColor: isHovering
          ? 'rgba(34, 211, 238, 0.85)'
          : 'rgba(139, 92, 246, 0.75)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9999] mix-blend-screen"
    />
  );
};
