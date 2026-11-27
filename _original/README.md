# Caixa Quente Smash

Site completo da Caixa Quente Smash, com hero, cardápio, preparo, entrega, chamada final e rodapé, construído a partir das referências aprovadas.

## Abrir localmente

Requer Node.js. Não há dependências para instalar.

```sh
npm start
```

Abra http://localhost:5173.

## Estrutura

- `dist/index.html`: HTML semântico, textos SVG selecionáveis, navegação e janela modal.
- `dist/styles.css`: fontes locais, composição, quadriculado e versão móvel.
- `dist/app.js`: interações dos botões e fechamento acessível das janelas.
- `dist/assets/reference.png`: referência original usada na ilustração do entregador.
- `dist/assets/hero-burger.webp` e `hero-burger-small.webp`: fotografia isolada da hero, com transparência e seleção responsiva por `srcset`.
- `dist/hero.css`: enquadramentos da hero para desktop, tablet, celular e telas baixas na horizontal; proporção da foto preservada e antebraço ancorado na borda inferior.
- `dist/assets/sky.webp`: céu recriado com geração de imagem.
- `dist/assets/anton.ttf`, `teko.ttf`, `inter-extrabold.ttf`: fontes locais do Google Fonts.
- `ASSETS.md`: informações e prompts dos assets.

O layout de desktop segue as referências. A versão móvel é uma adaptação, pois não foi fornecida uma referência móvel. A fonte Teko foi calibrada por linha para aproximar os desenhos e proporções das imagens; a fonte original não foi identificada. O céu é uma recriação, não uma extração idêntica.

Os links navegam às seções da página. Os três botões de produto abrem os respectivos detalhes e restauram o foco ao fechar. O botão de lojas abre as informações disponíveis. Para receber pedidos, preencher preços, endereço, área de entrega e canal real de compra.

## Integração das seções

- `dist/sections.css`: sistema compartilhado de espaçamento, fundo de papel, seções e adaptação móvel.
- Cardápio e preparo compartilham o mesmo fundo creme, sem uma quebra de cor.
- Uma curva amarela conecta o preparo à entrega. O bilhete é HTML/SVG, totalmente contido na seção, com espaço em todas as bordas.
- O amarelo da entrega encaixa diretamente na curva azul do fechamento, sem faixa intermediária. O quadriculado aparece como assinatura da hero e do rodapé.
- Textos, controles, linhas, bilhete e elementos de transição são código. As fotografias são arquivos separados com transparência; as seções não são screenshots aplicadas como fundo.
- As imagens originais de produção ficam em `source-assets/`; as versões WebP usadas pelo navegador ficam em `dist/assets/`.

Verificação: larguras de 360, 390, 768, 1024, 1280 e 1600 px; carregamento das fontes e imagens; ausência de rolagem lateral; bilhete inteiro dentro da seção; links internos válidos; detalhes dos três produtos; fechamento por botão e Escape; restauração do foco; nenhum erro de JavaScript. Script: `node verify-page.mjs` (usa Playwright e Edge do ambiente de desenvolvimento). Capturas locais em `qa-output/`.

A hero também foi conferida em 21 tamanhos, de 320 a 2560 px de largura, incluindo 393 × 852, as larguras vizinhas aos breakpoints, orientação horizontal e densidade de pixels 2. No mobile, segue a referência vertical: título central, foto abaixo, CTA à direita, entregador e frase na base, quadriculado em primeiro plano e céu vertical próprio. A altura mínima usa `100dvh`, com fallbacks `100svh` e `100vh`, para preencher a área visível mesmo com mudanças na barra do navegador. A foto cresce proporcionalmente à altura disponível, preservando o enquadramento e a qualidade. Em tablets, o palco central é limitado a 600 px para manter proporções legíveis. Em telas baixas na horizontal, usa a composição compacta.

O teste `node verify-hero.mjs` verifica proporção da foto, carregamento, continuidade do antebraço até o quadriculado, separação entre título e produto, posição do botão e ausência de rolagem lateral. Também exercita abertura do menu, Escape, retorno do foco, navegação, lojas e mudança para desktop. O menu fechado fica fora da ordem de foco por `inert`.
