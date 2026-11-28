# Repositório de slides e PPT

Duas skills para o Claude montarem e revisarem apresentações (.pptx) com cuidado estético de nível editorial.

| Skill | Para que serve |
|---|---|
| [`catalogo-composicoes-slides`](catalogo-composicoes-slides/) | Catálogo de 21 composições de slide (abertura, divisória, impacto, conteúdo, dados, fechamento) com medidas, regras de ritmo e receitas em pptxgenjs. Use **antes** de montar o deck, para planejar o roteiro escolhendo um layout por slide. Inclui, na pasta `Catálogo de composições`, as pranchas `Lxx_….jpg` com exemplos reais de cada layout, a prancha `X00` do que não copiar e o arquivo `receitas.js`. |
| [`revisor-design-slides`](revisor-design-slides/) | Controle de qualidade: mede o .pptx (tipografia, tracking, entrelinha, hierarquia, grid, texto x imagem, paleta), olha cada slide renderizado e corrige até passar. Use **depois** de gerar ou editar o deck. |

## Como instalar no Claude

1. Baixe este repositório (**Code → Download ZIP**) e descompacte.
2. Compacte **cada pasta de skill separadamente** em .zip (`catalogo-composicoes-slides.zip` e `revisor-design-slides.zip`). Cada .zip deve ter a pasta da skill na raiz, com o `SKILL.md` dentro dela.
3. No Claude, vá em **Configurações → Capacidades → Skills** e faça upload de cada .zip.

No Claude Code, basta copiar as duas pastas para `~/.claude/skills/`.

## Fluxo sugerido

1. Peça a apresentação ao Claude. A skill de catálogo planeja o roteiro (um layout por slide) e monta.
2. Em seguida, a skill revisora audita o arquivo e corrige até passar.

## Requisitos

- Catálogo: `pptxgenjs` e `sharp` (Node).
- Revisor: `lxml` e `Pillow` (Python), LibreOffice e `pdftoppm` para renderizar os slides.

Os ambientes de código do Claude já costumam ter tudo instalado.

## Sobre as pranchas

As pranchas do catálogo reúnem slides de apresentações usadas como referência visual, para fins de estudo de composição. Os direitos de cada slide pertencem aos seus autores.
