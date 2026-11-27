export default function Menu() {
  return (
    <section className="menu-section paper-surface" id="cardapio" aria-labelledby="menu-title">
      <div className="section-shell">
        <div className="menu-heading">
          <div><p className="eyebrow">NOSSO CARDÁPIO</p><h2 className="type-art" id="menu-title" aria-label="Escolhe o seu."><svg viewBox="0 0 1000 205" aria-hidden="true"><defs><linearGradient id="section-blue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0755cf"/><stop offset=".4" stopColor="#0037bc"/><stop offset=".65" stopColor="#0631b0"/><stop offset="1" stopColor="#082899"/></linearGradient></defs><text x="0" y="190" fontSize="290" textLength="995" lengthAdjust="spacingAndGlyphs" fill="url(#section-blue)">ESCOLHE O SEU.</text></svg></h2></div>
          <div className="menu-intro"><p>Da chapa pra caixa.<br />Da caixa pra você.</p><a className="outline-link" href="#produtos">VER CARDÁPIO COMPLETO <span aria-hidden="true">↗</span></a><img className="menu-runner" src="/assets/courier.png" alt="" width="1536" height="1024" loading="lazy" /></div>
        </div>
        <div className="product-grid" id="produtos">
          <article className="product" aria-labelledby="classic-title">
            <div className="product-visual"><img src="/assets/menu-classico.webp" alt="Smash clássico com cheddar, picles e cebola sobre papel quadriculado azul." width="1024" height="1024" loading="lazy" /></div>
            <p className="product-index">01</p><div className="product-title-row"><h3 id="classic-title" aria-label="O Clássico"><svg viewBox="0 -25 380 120" aria-hidden="true"><text x="0" y="90" fontSize="140" textLength="310" lengthAdjust="spacingAndGlyphs">O CLÁSSICO</text></svg></h3><button className="product-plus" data-product="classico" aria-label="Ver detalhes de O Clássico">+</button></div><p className="product-description">Carne na chapa, cheddar,<br />picles e cebola.</p>
          </article>
          <article className="product product-featured" aria-labelledby="double-title">
            <div className="product-visual"><img src="/assets/menu-duplo.webp" alt="Smash duplo com cheddar derretido entre as carnes, picles e cebola." width="1024" height="1024" loading="lazy" /><span className="duplo-badge" aria-hidden="true">VAI DE<br />DUPLO?</span></div>
            <p className="product-index">02</p><div className="product-title-row"><h3 id="double-title" aria-label="Duplo Queijo"><svg viewBox="0 -25 380 120" aria-hidden="true"><text x="0" y="90" fontSize="140" textLength="365" lengthAdjust="spacingAndGlyphs">DUPLO QUEIJO</text></svg></h3><button className="product-plus" data-product="duplo" aria-label="Ver detalhes de Duplo Queijo">+</button></div><p className="product-description">Duas carnes, cheddar derretido,<br />picles e cebola.</p>
          </article>
          <article className="product" aria-labelledby="bacon-title">
            <div className="product-visual"><img src="/assets/menu-bacon.webp" alt="Smash duplo com bacon crocante, cheddar, picles e cebola." width="1024" height="1024" loading="lazy" /></div>
            <p className="product-index">03</p><div className="product-title-row"><h3 id="bacon-title" aria-label="Bacon na Chapa"><svg viewBox="0 -25 380 120" aria-hidden="true"><text x="0" y="90" fontSize="140" textLength="375" lengthAdjust="spacingAndGlyphs">BACON NA CHAPA</text></svg></h3><button className="product-plus" data-product="bacon" aria-label="Ver detalhes de Bacon na Chapa">+</button></div><p className="product-description">Duas carnes, cheddar, bacon,<br />picles e cebola.</p>
          </article>
        </div>
        <div className="menu-to-craft"><span></span><p>O SABOR COMEÇA BEM ANTES DA PRIMEIRA MORDIDA.</p><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v19m-7-7 7 7 7-7"/></svg></div>
      </div>
    </section>
  );
}
