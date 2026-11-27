// Faixa de fotos em paralelogramos que desliza com o scroll.
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { reduzido } from '@/motion/scroll.js';

const fotos = ['menu-classico', 'menu-duplo', 'smash-combo', 'menu-bacon', 'delivery-parcel', 'menu-duplo', 'menu-classico'];

export default function Faixa() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  return (
    <div className="faixa" ref={ref} aria-hidden="true">
      <motion.div className="faixa-trilho" style={reduzido ? undefined : { x }}>
        {fotos.map((foto, i) => (
          <div className="faixa-corte" key={i}><img src={`/assets/${foto}.webp`} alt="" loading="lazy" /></div>
        ))}
      </motion.div>
    </div>
  );
}
