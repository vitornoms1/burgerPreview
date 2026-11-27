# Assets e geração

Modo utilizado: ferramenta integrada `image_gen`, com a imagem fornecida pelo usuário como referência. Os arquivos selecionados estão em `dist/assets/`.

## Céu — `sky.webp`

Prompt: “Use case: precise-object-edit. Input is the edit target. Create an exact clean background plate from this website reference. Remove ALL text, navigation, burger, packaging, hand, delivery cartoon, icons, CTA, yellow accents and bottom checkerboard. Preserve and extend ONLY the original bright light blue daytime sky with its soft white clouds. Match exactly its pastel cyan/azure color, photographic softness, cloud placement on the sides and near the bottom, and open blue negative space near the top center. Entire 16:9 landscape image filled edge to edge with sky. No horizon or land. No lettering, logos, graphics, objects, borders or checkerboard. This will be the background image behind actual HTML text and cutout photography.”

## Fotografia da hero — `burger-hand.png`

Prompt: “Use case: background-extraction. Input image is the edit target. Extract ONLY the exact central photographic subject: the double smash cheeseburger in the royal blue CAIXA QUENTE SMASH carton, held from below by the human hand and forearm. Preserve the subject as exactly as possible: same burger, bun, two meat patties, melted yellow cheddar, pickles, box perspective, printed cream CAIXA QUENTE and yellow SMASH typography, fingers, skin texture, lighting, scale and pose. Remove ALL sky, navigation, headline typography, courier illustration, CTA badge, checkerboard and any other elements. Output actual transparent alpha around only the burger, blue box, hand and forearm. Keep the full forearm bottom edge and burger top uncropped. Tall portrait cutout, tightly framed around subject with small transparent margin. Do not redesign or stylize. This is an exact photographic cutout for rebuilding the provided website as HTML.”

A hero usa esta fotografia isolada com transparência, em vez do recorte vetorial sobre a screenshot original. As versões `hero-burger.webp` (1024 × 1536) e `hero-burger-small.webp` (640 × 960) preservam a proporção e são selecionadas pelo navegador via `srcset`. Não há máscara poligonal nas bordas do hambúrguer ou da mão.

## Alternativa de entregador — `courier.png`

Prompt: “Use case: background-extraction. Extract only the small royal blue vintage cartoon delivery runner located in the bottom-left area of the input reference. Faithfully reproduce the exact clean blue and cream retro advertising line-art: happy young delivery boy in cap running to the right, bent legs, sneakers, backpack, holding a small blue food carton with white checker squares in his outstretched hands. Include the blue horizontal speed lines and the small outlined dust puff behind him and thin ground line. Remove ALL surrounding sky, all text below and above, all yellow rays, burger and everything else. Actual transparent alpha background. The runner should fill the canvas, with the same pose, proportions, vintage line detail, blue ink #003cbd and warm white fills as the reference. Do not include any letters or words. Landscape 3:2 tight isolated illustration asset, not a new scene.”

No desktop, a hero usa o desenho original com recorte e filtro SVG de tinta azul. No mobile, usa esta alternativa PNG com preenchimento claro para preservar a legibilidade da ilustração sobre a mão.
