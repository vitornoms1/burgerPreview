import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { reduzido } from '@/motion/scroll.js';

// Fotos em preto e branco do pacote Code Makers (Brasa).
const fotos = [
  { classe: 'f1', vai: 90, arquivo: 'espatula', alt: 'Espátula prensando a carne na chapa', w: 900, h: 1125 },
  { classe: 'f2', vai: -70, arquivo: 'montagem', alt: 'Mãos montando um smash duplo', w: 900, h: 1125 },
  { classe: 'f3', vai: 130, arquivo: 'fritas', alt: 'Batatas fritas na bandeja', w: 1100, h: 880 },
  { classe: 'f4', vai: -110, arquivo: 'crosta', alt: 'Casquinha da carne na chapa', w: 1100, h: 880 }
];

function Foto({ classe, vai, progresso, children }) {
  const y = useTransform(progresso, [0, 1], [vai, -vai]);
  return (
    <motion.figure className={`chapa-foto ${classe}`} style={reduzido ? undefined : { y }}
      initial={reduzido ? false : 'fora'} whileInView="dentro" viewport={{ once: true, amount: 0.2 }}>
      <motion.div variants={{ fora: { clipPath: 'inset(100% 0 0 0)' }, dentro: { clipPath: 'inset(0% 0 0 0)' } }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.div>
    </motion.figure>
  );
}

export default function Chapa() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <section className="chapa-section" id="chapa" ref={ref} aria-labelledby="chapa-title" data-tema="amarelo">
      <div className="chapa-texto">
        <h2 id="chapa-title">A CHAPA NÃO ESPERA <span>ninguém.</span></h2>
        <p>Carne prensada na chapa quente, borda fina e casquinha.</p>
        <p>Cheddar derretido, picles e cebola. Da chapa pra caixa, sem enrolação.</p>
        <a className="solid-link" href="#cardapio">VER O CARDÁPIO <span aria-hidden="true">→</span></a>
      </div>
      <div className="chapa-fotos">
        {fotos.map(f => (
          <Foto key={f.classe} classe={f.classe} vai={f.vai} progresso={scrollYProgress}>
            <img src={`/assets/fotos/${f.arquivo}.webp`} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
          </Foto>
        ))}
      </div>
    </section>
  );
}
