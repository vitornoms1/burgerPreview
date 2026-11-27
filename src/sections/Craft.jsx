export default function Craft() {
  return (
    <section className="craft-section paper-surface" id="nosso-jeito" aria-labelledby="craft-title">
      <div className="section-shell craft-layout">
        <div className="craft-heading"><p className="eyebrow">O NOSSO JEITO</p><h2 className="type-art" id="craft-title" aria-label="O segredo tá na crosta."><svg viewBox="0 0 650 375" aria-hidden="true"><text x="0" y="160" fontSize="245" textLength="605" lengthAdjust="spacingAndGlyphs" fill="url(#section-blue)">O SEGREDO</text><text x="0" y="360" fontSize="245" textLength="640" lengthAdjust="spacingAndGlyphs" fill="url(#section-blue)">TÁ NA CROSTA.</text></svg></h2><svg className="crosta-underline" viewBox="0 0 280 20" aria-hidden="true"><path d="M3 14Q138-4 275 9L266 17Q141 5 5 19Z"/></svg></div>
        <div className="anatomy-visual"><span className="anatomy-platform" aria-hidden="true"></span><img src="/assets/smash-anatomy.webp" alt="Camadas do nosso smash: pão dourado, picles, duas carnes com cheddar e caixa azul." width="1024" height="1536" loading="lazy" /></div>
        <article className="craft-note note-crust"><span className="note-number">01</span><h3>CASQUINHA<br />NA CARNE</h3><p>Carne prensada na chapa.<br />Borda fina, sabor intenso.</p><svg className="crust-detail" viewBox="135 550 220 220" role="img" aria-label="Detalhe da crosta dourada da carne"><defs><clipPath id="crust-circle"><ellipse cx="245" cy="660" rx="110" ry="110"/></clipPath></defs><image href="/assets/delivery-reference.webp" width="1672" height="941" clipPath="url(#crust-circle)"/></svg></article>
        <article className="craft-note note-cheese"><span className="note-number">02</span><h3>QUEIJO NO PONTO</h3><p>Derretido entre as camadas.</p></article>
        <article className="craft-note note-bread"><span className="note-number">03</span><h3>PÃO DOURADO</h3><p>Macio por dentro.<br />Selado na chapa.</p></article>
        <svg className="anatomy-lines" viewBox="0 0 1440 850" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M410 540C490 540 480 420 575 420"/><path d="M1000 375C1080 375 1050 282 1150 282"/><path d="M1010 610C1090 660 1110 595 1180 595"/></g><g fill="#ffd34c" stroke="currentColor" strokeWidth="1.4"><circle cx="410" cy="540" r="6"/><circle cx="575" cy="420" r="6"/><circle cx="1000" cy="375" r="6"/><circle cx="1150" cy="282" r="6"/><circle cx="1010" cy="610" r="6"/><circle cx="1180" cy="595" r="6"/></g></svg>
        <a className="craft-link text-link" href="#cardapio"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m8 42 13-16m-5-7 9-11 16 13-9 11-16-13Zm7-2 7 5m-3-9 7 5"/></svg>CONHEÇA O NOSSO SMASH <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
