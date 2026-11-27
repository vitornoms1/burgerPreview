// Letreiro que acelera com o scroll. Inspirado no "Scroll Based Velocity" da Magic UI (MIT),
// listado em 21st.dev.
import { useRef } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react';
import { cn } from '@/lib/utils.js';

export function VelocityScroll({ text, velocidade = 3, className, parado = false }) {
  const ref = useRef(null);
  const visivel = useInView(ref);
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const suave = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const fator = useTransform(suave, [0, 1000], [0, 4], { clamp: false });
  const sentido = useRef(1);
  const x = useTransform(base, v => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (parado || !visivel) return;
    const f = fator.get();
    if (f < 0) sentido.current = -1;
    else if (f > 0) sentido.current = 1;
    base.set(base.get() - sentido.current * velocidade * (delta / 1000) * (1 + Math.abs(f)));
  });

  return (
    <div ref={ref} className={cn('velocity', className)}>
      <span className="sr-only">{text}</span>
      <motion.div className="velocity-faixa" style={{ x }} aria-hidden="true">
        {[0, 1, 2, 3].map(i => <span key={i}>{`${text} `.repeat(3)}</span>)}
      </motion.div>
    </div>
  );
}
