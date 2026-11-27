import { useEffect, useRef, useState } from 'react';
import { travar } from '@/motion/scroll.js';

const products = {
  classico: { name: 'O CLÁSSICO', image: 'menu-classico', description: 'Pão dourado, carne prensada na chapa, queijo cheddar, picles e cebola.' },
  duplo: { name: 'DUPLO QUEIJO', image: 'menu-duplo', description: 'Pão dourado, duas carnes com casquinha, cheddar derretido entre as camadas, picles e cebola.' },
  bacon: { name: 'BACON NA CHAPA', image: 'menu-bacon', description: 'Pão dourado, duas carnes na chapa, queijo cheddar, bacon crocante, picles e cebola.' }
};

export default function InfoDialog() {
  const ref = useRef(null);
  const [painel, setPainel] = useState(null);

  useEffect(() => {
    const aoClicar = e => {
      const alvo = e.target.closest('[data-product], [data-panel]');
      if (alvo) setPainel(alvo.dataset.product ?? alvo.dataset.panel);
    };
    document.addEventListener('click', aoClicar);
    return () => document.removeEventListener('click', aoClicar);
  }, []);

  useEffect(() => {
    if (!painel) return;
    ref.current.showModal();
    travar('dialogo', true);
  }, [painel]);

  const produto = products[painel];
  return (
    <dialog ref={ref} className="info-dialog" aria-labelledby="panel-title" data-lenis-prevent
      onClose={() => { travar('dialogo', false); setPainel(null); }}
      onClick={e => {
        if (e.target !== ref.current) return;
        const box = ref.current.getBoundingClientRect();
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) ref.current.close();
      }}>
      <button className="close-dialog" aria-label="Fechar janela" onClick={() => ref.current.close()}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
      <span className="dialog-eyebrow">CAIXA QUENTE SMASH</span>
      {produto && (
        <div>
          <h2 id="panel-title">{produto.name}</h2>
          <img className="dialog-product-photo" src={`/assets/${produto.image}.webp`} alt={produto.name} width="1024" height="1024" />
          <p className="dialog-description">{produto.description}</p>
          <p className="notice">Cardápio demonstrativo. Os preços e o canal de pedidos serão disponibilizados pela loja. Este site ainda não recebe pedidos.</p>
        </div>
      )}
      {painel === 'lojas' && (
        <div>
          <h2 id="panel-title">A NOSSA<br />CAIXA É AZUL.</h2>
          <p>O endereço e os horários de funcionamento da Caixa Quente Smash serão disponibilizados aqui.</p>
          <p className="notice">Os dados das lojas ainda não foram cadastrados.</p>
        </div>
      )}
      <div className="dialog-checker" aria-hidden="true" />
    </dialog>
  );
}
