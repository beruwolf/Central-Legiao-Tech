# Central Legião Tech

Hub de links da Legião Tech: apps da equipe, produtos para consultoria, apresentações, orçamentos, calculadoras, fornecedores, gestão, conteúdo e estudos.

- Página publicada: https://claude.ai/artifact/8ULe4BJqX2iVRYK2bHTn1f
- `index.html`: a página (HTML, CSS e JS num arquivo só). Os links ficam no banco do artifact (coleção `links`).
- `links.json`: cópia dos links importados da planilha antiga (18/12/2026).

Campos de cada link: `t` nome, `u` URL, `c` categoria, `g` grupo, `n` observação, `fav` favorito, `o` ordem, `st` status (ok, atencao, quebrado), `sn` motivo do status, `ck` data da última verificação.

## Conversa com o Claude

O campo de voz/texto da Central usa o Claude (`sample`) com ferramentas. Links são gravados direto no banco da Central. Para clientes, orçamentos e conteúdo, a Central abre o app embutido e manda um pedido; o app grava no próprio banco e responde.

- `ponte/ponte.js`: núcleo que vai dentro de cada app (script `ponte-central`, antes de `</body>`), somado a `<app>.pre.js` (ajudantes) e `<app>.ops.js` (ações). `cli` = Clientes, `orc` = Orçamentos, `est` = Estúdio.
- A Central e os apps guardam a mesma chave no documento `ponte/chave` de cada banco; sem ela o app ignora o pedido. Não coloque a chave no código.
- Orçamentos expõe `window.lgOrc` e Clientes expõe `window.lgParaDocs` para a ponte. Ao refazer um app, mantenha a ponte.
- O histórico da conversa fica em `conversa/atual`, no banco da Central.
