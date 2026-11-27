import { useState } from 'react';
import { ScrollTrigger } from '@/motion/scroll.js';

// Prévia: respostas sem preço, endereço ou prazo, porque a loja ainda não informou.
const perguntas = [
  ['Como é o smash de vocês?', 'Casquinha primeiro.', 'Carne prensada na chapa, com borda fina e sabor intenso. Cheddar derretido, picles e cebola no pão dourado.'],
  ['Qual o ponto da carne?', 'Smash tem crosta.', 'A carne é prensada bem fina, então sai passada, com a borda crocante.'],
  ['Posso tirar o picles?', 'Pode. A gente supera.', 'A ideia é montar do seu jeito. As regras de personalização serão confirmadas junto com o canal de pedidos.'],
  ['Vocês fazem entrega?', 'É na sua porta.', 'A entrega faz parte da proposta. Área e taxa ainda serão divulgadas.'],
  ['Já dá pra pedir pelo site?', 'Ainda não.', 'Esta é uma prévia. Preços e canal de pedidos serão disponibilizados pela loja.']
];

export default function Faq() {
  const [aberta, setAberta] = useState(0);
  return (
    <section className="faq-section" id="duvidas" aria-labelledby="faq-title" data-tema="amarelo">
      <div className="section-shell">
        <div className="faq-topo">
          <h2 id="faq-title">DÚVIDAS<span aria-hidden="true">***</span></h2>
          <div className="faq-disco" aria-hidden="true"><img src="/assets/fotos/disco.webp" alt="" loading="lazy" /></div>
        </div>
        <div className="faq-lista" onTransitionEnd={e => e.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}>
          {perguntas.map(([pergunta, aparte, resposta], i) => {
            const on = aberta === i;
            return (
              <div className={`faq-item${on ? ' aberto' : ''}`} key={pergunta}>
                <h3>
                  <button id={`faq-b${i}`} aria-expanded={on} aria-controls={`faq-r${i}`} onClick={() => setAberta(on ? -1 : i)}>
                    <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-p">{pergunta}</span>
                    <small>{aparte}</small>
                    <span className="faq-sinal" aria-hidden="true">{on ? '−' : '+'}</span>
                  </button>
                </h3>
                <div className="faq-resposta" id={`faq-r${i}`} role="region" aria-labelledby={`faq-b${i}`} inert={!on}>
                  <div><p>{resposta}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
