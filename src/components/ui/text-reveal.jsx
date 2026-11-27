// Texto que acende com o scroll. Inspirado no "Text Reveal" da Magic UI (MIT),
// listado em 21st.dev; versão própria, letra por letra.
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/utils.js';

function Letra({ progresso, de, ate, fixa, apagada, acesa, children }) {
  const color = useTransform(progresso, [de, ate], [apagada, acesa]);
  return <motion.span aria-hidden="true" style={{ color: fixa ? acesa : color }}>{children}</motion.span>;
}

export function TextReveal({ linhas, className, apagada = '#2a58cc', acesa = '#fffcef', parado = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const total = linhas.join('').length;
  let n = 0;
  return (
    <p ref={ref} className={cn('text-reveal', className)} aria-label={linhas.join(' ')} role="text">
      {linhas.map(linha => (
        <span className="text-reveal-linha" key={linha}>
          {[...linha].map((letra, i) => {
            const indice = n++;
            return (
              <Letra key={i} progresso={scrollYProgress} de={indice / total} ate={(indice + 1) / total}
                fixa={parado || i === 0} apagada={apagada} acesa={acesa}>{letra}</Letra>
            );
          })}
        </span>
      ))}
    </p>
  );
}
