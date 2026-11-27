# Caixa Quente Smash

Prévia de site para hamburgueria, em Vite + React + Tailwind, com animações em GSAP, Lenis e Motion.

## Rodar

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ para publicar
```

## Onde fica cada coisa

- `src/sections/`: uma seção por arquivo (hero e smash, chapa, manifesto, cardápio, faixa, preparo, entrega, dúvidas, fecho, rodapé).
- `src/components/`: navegação/menu e janela de detalhes. `components/ui/` recebe componentes no padrão do 21st.dev (alias `@/`, `cn` em `lib/utils.js`).
- `src/motion/`: scroll suave, faíscas e entradas.
- `src/styles/motion.css`: estilos das animações; os demais CSS são os do site original.
- `public/assets/`: imagens e fontes.
- `_original/`: cópia do site estático anterior.

## Animações

Entrada da hero; título esmagado no scroll (`SMASH` sobre `FOME`); parallax na seção da chapa; manifesto que acende; letreiro que acelera com o scroll; faixa de fotos; menu em tela cheia; dúvidas em acordeão.

`text-reveal` e `scroll-velocity` são versões próprias inspiradas nos componentes da Magic UI listados no 21st.dev (o código de lá não foi copiado).

## Fotos de terceiros

`public/assets/fotos/` vem do pacote Code Makers da Brasa (fotos geradas por IA, segundo o guia do pacote). Confirmar a licença ou trocar por fotos da hamburgueria.

## Antes de publicar

Preços, endereço, horários, área de entrega e canal de pedidos continuam sem cadastro. Os textos da seção da chapa, do manifesto e das dúvidas são provisórios.
