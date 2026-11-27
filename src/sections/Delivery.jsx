export default function Delivery() {
  return (
    <section className="delivery-section" data-tema="amarelo" id="entrega" aria-labelledby="delivery-title">
      <div className="section-shell delivery-layout">
        <div className="delivery-heading"><p className="eyebrow">O CAMINHO DO SEU SMASH</p><h2 className="type-art" id="delivery-title" aria-label="Da chapa até você."><svg viewBox="0 0 600 400" aria-hidden="true"><text x="0" y="169" fontSize="260" textLength="580" lengthAdjust="spacingAndGlyphs" fill="url(#section-blue)">DA CHAPA</text><text x="0" y="385" fontSize="260" textLength="580" lengthAdjust="spacingAndGlyphs" fill="url(#section-blue)">ATÉ VOCÊ.</text></svg></h2></div>
        <aside className="order-ticket" aria-label="Um pedido. Três bons momentos."><span className="ticket-mark" aria-hidden="true">▪ ▪</span><svg viewBox="0 0 480 150" aria-hidden="true"><text x="0" y="68" fontSize="100" textLength="295" lengthAdjust="spacingAndGlyphs">UM PEDIDO.</text><text x="0" y="145" fontSize="100" textLength="470" lengthAdjust="spacingAndGlyphs">TRÊS BONS MOMENTOS.</text></svg><span className="ticket-perforation" aria-hidden="true"></span></aside>
        <svg className="delivery-route" viewBox="0 0 1440 780" preserveAspectRatio="none" aria-hidden="true"><path d="M50 615C60 450 505 410 420 300S600 130 760 330 1080 640 1310 450" fill="none" stroke="currentColor" strokeWidth="30"/></svg>
        <div className="parcel-visual"><img src="/assets/delivery-parcel.webp" alt="Caixa azul Caixa Quente Smash fechada sobre papel quadriculado." width="1536" height="1024" loading="lazy" /></div>
        <article className="delivery-step delivery-first"><span className="step-number">01</span><div><h3>VOCÊ ESCOLHE</h3><p>Seu favorito entra em cena.</p></div><svg className="griddle-photo" viewBox="40 550 410 220" role="img" aria-label="Smash dourando na chapa"><defs><clipPath id="griddle-window"><ellipse cx="245" cy="660" rx="202" ry="106"/></clipPath></defs><image href="/assets/delivery-reference.webp" width="1672" height="941" clipPath="url(#griddle-window)"/></svg></article>
        <article className="delivery-step delivery-second"><span className="step-number">02</span><div><h3>A GENTE PREPARA</h3><p>Da chapa direto pra caixa.</p></div></article>
        <article className="delivery-step delivery-third"><span className="step-number">03</span><div><h3>É SÓ APROVEITAR</h3><p>O próximo encontro<br />é na sua porta.</p></div></article>
        <img className="delivery-runner" src="/assets/courier.png" alt="" width="1536" height="1024" loading="lazy" />
        <div className="delivery-door" aria-hidden="true"><span className="door-arch"><i></i></span><span className="door-step"></span></div>
        <p className="delivery-signoff">Smash feito na chapa.<br />Chega <mark>quente na sua porta.</mark></p>
        <a className="solid-link delivery-cta" href="#cardapio">BORA PEDIR <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
