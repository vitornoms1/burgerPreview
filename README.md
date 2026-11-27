# Caixa Quente Smash

Prévia de site para hamburgueria, feita com Vite, React e Tailwind.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 22.12 ou mais novo.

```sh
git clone https://github.com/vitornoms1/burgerPreview.git
cd burgerPreview
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Gerar a versão para publicar

```sh
npm run build
```

Os arquivos saem na pasta `dist/`.

## Pastas

- `src/sections/`: seções do site
- `src/components/`: menu, janelas e componentes de animação
- `src/motion/`: scroll e efeitos
- `src/styles/`: estilos
- `public/assets/`: imagens e fontes

## Antes de usar de verdade

- Preços, endereço, horários e canal de pedidos ainda não estão cadastrados, e os textos são provisórios.
- As fotos de `public/assets/fotos/` vêm do pacote Code Makers (Brasa). Confirme a licença ou troque por fotos próprias.
