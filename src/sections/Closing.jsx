export default function Closing() {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="section-shell closing-layout">
        <div className="closing-copy"><h2 className="type-art" id="closing-title" aria-label="Bateu a fome?"><svg viewBox="0 0 620 520" aria-hidden="true"><text x="0" y="250" fontSize="380" textLength="605" lengthAdjust="spacingAndGlyphs" fill="currentColor">BATEU</text><text x="0" y="505" fontSize="380" textLength="120" lengthAdjust="spacingAndGlyphs" fill="currentColor">A</text><text x="147" y="505" fontSize="380" textLength="460" lengthAdjust="spacingAndGlyphs" fill="#ffd34c">FOME?</text></svg></h2><p>Seu próximo smash começa aqui.</p><a className="cream-link" href="#cardapio">PEDIR MEU SMASH <span aria-hidden="true">↗</span></a></div>
        <img className="combo-visual" src="/assets/smash-combo.webp" alt="Smash duplo na caixa azul, batatas douradas e refrigerante no copo da marca." width="1536" height="1024" loading="lazy" />
        <img className="closing-runner" src="/assets/courier.png" alt="" width="1536" height="1024" loading="lazy" />
      </div><div className="footer-checker" aria-hidden="true"></div>
    </section>
  );
}
