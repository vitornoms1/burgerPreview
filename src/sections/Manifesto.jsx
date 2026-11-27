import { TextReveal } from '@/components/ui/text-reveal.jsx';
import { VelocityScroll } from '@/components/ui/scroll-velocity.jsx';
import { reduzido } from '@/motion/scroll.js';

const linhas = ['AQUI A CARNE', 'NÃO DESCANSA.', 'VAI PRA CHAPA,', 'TOMA PRENSA,', 'CRIA CASQUINHA', 'E SAI NA CAIXA', 'AINDA QUENTE.'];

export default function Manifesto() {
  return (
    <section className="manifesto-section" aria-label="Manifesto" data-tema="azul">
      <div className="manifesto-corpo">
        <TextReveal linhas={linhas} parado={reduzido} />
        <img src="/assets/courier.png" alt="" width="1536" height="1024" loading="lazy" />
      </div>
      <VelocityScroll text="SMASH NA CHAPA ✦ CAIXA QUENTE ✦" parado={reduzido} />
    </section>
  );
}
