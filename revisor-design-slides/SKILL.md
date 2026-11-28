---
name: "revisor-design-slides"
description: "Revisa o design de apresentações .pptx contra o padrão estético de um conjunto de apresentações de referência (tipografia, tracking, entrelinha, hierarquia, grid, texto x imagem, paleta) e corrige até passar. Use após gerar ou editar um deck."
---

# Revisor de design de slides

Esta skill é o controle de qualidade estético das apresentações. Ela mede o .pptx (os números exatos guardados no arquivo), olha cada slide renderizado e compara as duas coisas com o padrão extraído de 23 apresentações de referência (≈425 slides) selecionadas como padrão. Depois corrige e repete até passar.

**O padrão das referências vale mais que regras genéricas de design**, inclusive as da skill pptx. Onde as duas discordarem (por exemplo, títulos em negrito de 36–44 pt e fundos creme), siga as referências descritas abaixo.

## Fluxo

1. **Salve o script de auditoria.** Se esta skill não trouxer `scripts/auditar_slides.py` junto, crie o arquivo com o código do final deste documento.
2. **Confira as fontes antes de renderizar.** Liste as fontes do deck (o script mostra na primeira linha) e veja se estão instaladas: `fc-list : family | grep -i "<nome>"`. Se uma fonte não estiver instalada, o LibreOffice troca por outra de largura diferente, e as imagens mostram texto vazando ou quebrando onde no PowerPoint não quebra. Nesse caso, avise no relatório que a checagem de encaixe do texto é aproximada, e confie nos números do script mais do que na imagem para essas caixas. Se a usuária mandar um PDF exportado pelo próprio PowerPoint/Canva, ele é a imagem de referência.
3. **Rode a auditoria numérica:** `python3 scripts/auditar_slides.py deck.pptx --json auditoria.json`
4. **Renderize e olhe cada slide:**
   ```bash
   soffice --headless --convert-to pdf deck.pptx   # na skill pptx use scripts/office/soffice.py
   rm -f slide-*.jpg && pdftoppm -jpeg -r 110 deck.pdf slide
   ```
   Abra todas as imagens. Olhe com olhos novos e compare os slides entre si, não só cada um isoladamente. Itens marcados `verificar` pelo script são conferidos aqui.
5. **Dê nota de 1 a 5 em cada quesito da rubrica** (abaixo), por slide e para o deck.
6. **Escreva o relatório** no formato indicado.
7. **Corrija e repita.** Corrija no gerador (script pptxgenjs) ou no XML, renderize de novo **só os slides alterados**, rode o script outra vez. Máximo de 3 rodadas; se ainda não passar, entregue com o relatório explicando o que ficou pendente.

**Critério de aprovação:** zero problemas `crítico` e `grave` no script, nenhum quesito da rubrica abaixo de 3, e média do deck ≥ 4.

## O padrão das referências (o "DNA")

Todos os tamanhos estão em **pt equivalentes a um slide de 13,33 × 7,5 pol** (o widescreen padrão do PowerPoint). Para outro tamanho de slide, multiplique pelo fator: num slide de 10 × 5,625 pol (padrão do pptxgenjs), pt real = pt eq. × 0,75; num de 20 × 11,25 pol (padrão do Canva), pt real = pt eq. × 1,5.

### Tipografia
- **Famílias:** 1 a 3 por deck, e muitas vezes uma superfamília só (IBM Plex Sans + Serif + Condensed; DM Sans + DM Mono). Base: grotescas modernas — Inter, Plus Jakarta Sans, DM Sans, IBM Plex Sans, Bricolage Grotesque, Libre Franklin, Space Grotesk, Work Sans. Contraste opcional com uma serifada de display (Instrument Serif, Besley, IBM Plex Serif) ou uma condensada (Archivo Narrow, Barlow Condensed, Anton). **Nunca Calibri, Arial ou Aptos**: nenhuma referência usa.
- **Escala:** 4 a 7 tamanhos no deck inteiro, com saltos grandes entre eles; 2 a 4 tamanhos por slide.
- **Títulos:** grandes. Mediana de 57 pt eq., indo de 33 a 120 pt em capas e divisórias. Em **85% dos casos o título é regular ou médio, não negrito**: o tamanho cria a hierarquia, não o peso. Cerca de 20% dos títulos aparecem em MAIÚSCULAS (estilo de alguns decks inteiros, nunca misturado ao acaso).
- **Razão título/corpo:** mediana de 3,7×, quase sempre acima de 2,8×. Abaixo de 2× parece documento, não slide.
- **Corpo:** 10 a 20 pt eq. (mediana 14). Mínimo de 9 pt eq. no corpo.
- **Microtexto (rótulos de canto, tópico, data, número de página, "caption"):** 6 a 10 pt eq., quase sempre em MAIÚSCULAS com espaçamento aberto.

### Espaçamento entre letras (tracking)
| Texto | Referências |
|---|---|
| Grande (≥ 36 pt eq.) | **−2 a −3%** do tamanho da fonte (às vezes 0). Nunca positivo |
| Corpo | 0 a −2% |
| Rótulo pequeno em MAIÚSCULAS | **+7 a +10%** (às vezes 0) |

No pptxgenjs, `charSpacing` é em pontos: charSpacing = tracking% × tamanho ÷ 100 (título de 60 pt com −2,5% → `charSpacing: -1.5`). No XML é `spc` no `<a:rPr>`, em centésimos de ponto.

### Entrelinha
| Texto | Referências |
|---|---|
| Grande (≥ 36 pt eq.) | **0,9 a 1,05** (títulos de várias linhas ficam bem fechados) |
| Corpo | **1,2 a 1,4** |

No pptxgenjs: `lineSpacingMultiple: 0.95`. No XML: `<a:lnSpc><a:spcPct val="95000"/></a:lnSpc>`.

### Layout e grid
- **Margens laterais:** 3 a 6% da largura. Microtextos podem chegar a 1,5–2% das bordas.
- **Alinhamento:** corpo à esquerda (≈ 65% dos parágrafos). Alinhado à direita é usado de propósito em layouts assimétricos. Centralizado só em capa, citação e título isolado. Nunca corpo longo centralizado ou justificado.
- **Densidade:** mediana de 36 palavras por slide, 75% abaixo de 67. Acima de 95 é exceção.
- **Colunas de texto estreitas:** blocos de corpo raramente passam de ~45% da largura do slide.
- **Assimetria intencional:** texto de um lado e imagem do outro, título no alto à esquerda e corpo embaixo, muito espaço vazio. Espaço vazio é parte do design, não sobra.
- **Moldura editorial recorrente:** microtextos nos cantos (tópico, data, número), fios finos (hairlines) como estrutura, numeração 01/02/03 e números gigantes em divisórias de seção.

### Imagens
- 65% dos slides têm imagem; só 3% não têm nem imagem nem forma gráfica.
- A área de imagem é bimodal: ou zero, ou grande (sangrada na metade ou no slide inteiro; 25% dos slides passam de 59% da área).
- Fotos tratadas de forma coerente no deck (todas P&B, ou todas com o mesmo tom). Grades de fotos alinhadas ao grid.
- Imagens recortadas, nunca esticadas. Resolução suficiente para projetar.

### Cor
- **Fundo dominante:** branco, off-white quente (F4F5E7, F5F1E9, F6F4EF, D6D2BB), preto, ou uma cor saturada assumida (laranja, roxo profundo, vermelho).
- **2 a 4 cores de texto por deck**, normalmente quase-preto (141412, 1F1F1F, 202020) e quase-branco (F6F5F3, EEEEEE) mais um acento.
- **Um acento forte** (vermelho, laranja, ciano, roxo) usado com parcimônia, em blocos sólidos de cor ou em títulos, não em detalhezinhos espalhados.
- Ritmo: alternar fundo claro, escuro e de cor entre seções.

## Rubrica visual (nota de 1 a 5)

| Quesito | 5 = como as referências | 1 = problema |
|---|---|---|
| **Hierarquia** | Um elemento domina claramente; dá para entender o slide em 3 segundos; no máximo 3 níveis | Tudo do mesmo tamanho ou competindo |
| **Tipografia** | Títulos grandes, leves e fechados (tracking e entrelinha negativos); microtexto espaçado; 1–3 famílias | Fonte padrão, negrito em tudo, títulos tímidos |
| **Respiro e densidade** | Espaço negativo generoso, colunas estreitas, grupos separados por distâncias maiores que os espaços internos | Slide lotado, caixas encostadas, espaço vazio sobrando num canto e apertado no outro |
| **Grid e alinhamento** | Margens consistentes; elementos compartilham eixos; títulos do mesmo tipo de slide na mesma posição | Coisas quase alinhadas (pior que desalinhadas de propósito) |
| **Texto x imagem** | Imagem com papel claro (sangrada, metade, grade); texto nunca sobre área confusa da foto; tratamento de foto coerente | Imagem pequena perdida, esticada, pixelada ou com texto ilegível por cima |
| **Cor** | Fundo dominante, 1 acento, texto quase-preto/quase-branco, contraste legível | Muitas cores com peso igual, pouco contraste |
| **Ritmo e consistência** | Layouts variam, mas o sistema é o mesmo; alternância de fundos entre seções | Todos os slides iguais, ou cada um num estilo |
| **Sem cara de IA** | Parece feito por um designer editorial | Tem os sinais da lista abaixo |

**Sinais de slide feito por IA (cada um tira ponto):** barrinha colorida embaixo do título; faixa colorida em uma borda do slide ou do card; ícones genéricos em círculos coloridos em todo slide; fileiras de cards iguais com sombra; título + tópicos repetidos slide após slide; tudo centralizado; Calibri/Arial; negrito em todos os títulos; gradiente genérico de fundo; emojis; frases de efeito vazias em letras enormes.

## Formato do relatório

```
# Revisão de design: <arquivo>  —  rodada N
Nota do deck: X,X / 5  ·  Aprovado / Não aprovado
Fontes: … (instaladas? se não, encaixe de texto conferido só pelos números)

| Quesito | Nota | Observação |
| … |

## Corrigir primeiro (maior impacto)
1. [GRAVE] Slides 3, 5, 8 · Hierarquia: título de 32 pt eq. com corpo de 18 → subir título para 54–60 pt eq. (≥ 3×) e corpo para 14.
2. …

## Slide a slide
Slide 1 — OK
Slide 2 — 3,5 · Tracking do título +0% → −2,5% (charSpacing −1,4); entrelinha 1,2 → 0,95.
…
```

Sempre dê o valor atual e o valor-alvo com número ("legenda em 14 pt eq., padrão 8–10"). Agrupe problemas repetidos num item só, listando os slides. Ordene por impacto, não pela ordem dos slides.

## Ao corrigir
- Corrija a causa no gerador (estilos, layouts, constantes de tamanho), não slide por slide à mão, para o problema não voltar.
- Para encaixar texto: corte palavras, alargue a caixa ou divida o slide. Não diminua a fonte abaixo do mínimo, e não use ajuste automático (`normAutofit`), que só esconde que o texto não coube.
- Depois de corrigir, rode também a QA técnica da skill pptx (validate.py, texto provisório).

## Script de auditoria

O script mede o .pptx e aponta, por slide, os problemas com valor atual e valor de referência. Gravidades: `crítico` (estraga a apresentação), `grave` (foge muito do padrão), `leve` (ajuste fino), `verificar` (pode ser proposital: confira na imagem). Ele foi calibrado para que as 23 referências passem quase limpas. O que ele **não** vê fica para a rubrica visual: equilíbrio, respiro, relação texto x imagem, contraste sobre foto.

Salve como `scripts/auditar_slides.py` e rode com `python3 scripts/auditar_slides.py deck.pptx`. Depende de `lxml` e `Pillow`.

```python
#!/usr/bin/env python3
"""Auditoria de design de .pptx contra o padrão de um conjunto de apresentações de referência.

Uso:  python3 auditar_slides.py apresentacao.pptx [--json relatorio.json]
Tamanhos são comparados em "pt equivalentes" a um slide de 13,33 x 7,5 pol
(o tamanho padrão widescreen), para que slides de qualquer dimensão usem a mesma régua.
"""
import sys, re, io, json, zipfile, posixpath
from collections import Counter, defaultdict
from lxml import etree

NS = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
      'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
EMU = 914400
RID = '{%s}id' % NS['r']
REMB = '{%s}embed' % NS['r']
FONTES_PADRAO = {'calibri', 'calibri light', 'arial', 'aptos', 'aptos display', 'helvetica', 'times new roman'}
PLACEHOLDER = re.compile(r'lorem|ipsum|\bxxx+\b|\[inserir|\[insert|clique para (adicionar|editar)|click to (add|edit)|\bTODO\b', re.I)


def num(v):
    try:
        return float(v) if v not in (None, 'NaN') else 0.0
    except ValueError:
        return 0.0


def familia(f):
    return re.sub(r'\s+(Bold|Italics?|Light|Medium|SemiBold|Black|ExtraBold|Thin|Regular|Condensed Bold)$', '', f or '?').strip()


def rels(z, part):
    d, b = posixpath.split(part)
    p = f'{d}/_rels/{b}.rels'
    if p not in z.namelist():
        return {}
    return {r.get('Id'): posixpath.normpath(posixpath.join(d, r.get('Target'))) for r in etree.fromstring(z.read(p))}


def tema(z):
    n = sorted(x for x in z.namelist() if re.match(r'ppt/theme/theme\d+\.xml$', x))
    cores, fontes = {}, {}
    if n:
        t = etree.fromstring(z.read(n[0]))
        cs = t.find('.//a:clrScheme', NS)
        for c in (cs if cs is not None else []):
            v = c.find('a:srgbClr', NS); s = c.find('a:sysClr', NS)
            cores[etree.QName(c).localname] = v.get('val') if v is not None else (s.get('lastClr') if s is not None else None)
        for k in ('majorFont', 'minorFont'):
            e = t.find(f'.//a:{k}/a:latin', NS)
            if e is not None:
                fontes[k] = e.get('typeface')
    return cores, fontes


def cor(rpr, cores):
    if rpr is None or rpr.find('a:solidFill', NS) is None:
        return None
    f = rpr.find('a:solidFill', NS)
    c = f.find('a:srgbClr', NS)
    if c is not None:
        return c.get('val').upper()
    c = f.find('a:schemeClr', NS)
    if c is not None:
        v = {'tx1': 'dk1', 'tx2': 'dk2', 'bg1': 'lt1', 'bg2': 'lt2'}.get(c.get('val'), c.get('val'))
        return (cores.get(v) or v).upper()


def caixa(el):
    x = el.find('.//a:xfrm', NS)
    if x is None or x.find('a:off', NS) is None or x.find('a:ext', NS) is None:
        return None
    o, e = x.find('a:off', NS), x.find('a:ext', NS)
    return [int(o.get('x')) / EMU, int(o.get('y')) / EMU, int(e.get('cx')) / EMU, int(e.get('cy')) / EMU]


def ler_slide(z, part, cores, fonte_tema):
    root = etree.fromstring(z.read(part))
    rl = rels(z, part)
    textos, imagens, formas = [], [], []
    for el in root.find('.//p:cSld/p:spTree', NS).iter():
        tag = etree.QName(el).localname
        if tag == 'pic':
            b = caixa(el); blip = el.find('.//a:blip', NS)
            if b and blip is not None:
                src = el.find('.//a:srcRect', NS)
                crop = [num(src.get(k)) / 100000 for k in ('l', 't', 'r', 'b')] if src is not None else [0, 0, 0, 0]
                imagens.append({'caixa': b, 'alvo': rl.get(blip.get(REMB)), 'crop': crop})
        elif tag in ('sp', 'cxnSp'):
            b = caixa(el)
            body = el.find('p:txBody', NS)
            txt = ''.join(t.text or '' for t in body.iter('{%s}t' % NS['a'])) if body is not None else ''
            if not txt.strip():
                if b:
                    formas.append(b)
                continue
            bpr = body.find('a:bodyPr', NS)
            nf = bpr.find('a:normAutofit', NS) if bpr is not None else None
            ins = [int(bpr.get(k_)) / EMU if bpr is not None and bpr.get(k_) else 0.1 for k_ in ('lIns', 'rIns')]
            paras = []
            for p in body.findall('a:p', NS):
                ppr = p.find('a:pPr', NS)
                lp = ppr.find('a:lnSpc/a:spcPct', NS) if ppr is not None else None
                lt = ppr.find('a:lnSpc/a:spcPts', NS) if ppr is not None else None
                runs = []
                for r in p.findall('a:r', NS):
                    t = r.findtext('a:t', namespaces=NS) or ''
                    if not t.strip():
                        continue
                    rp = r.find('a:rPr', NS)
                    lat = rp.find('a:latin', NS) if rp is not None else None
                    f = lat.get('typeface') if lat is not None else None
                    if f in (None, '+mn-lt', '+mj-lt'):
                        f = fonte_tema.get('majorFont' if f == '+mj-lt' else 'minorFont')
                    runs.append({'t': t, 'fonte': f,
                                 'pt': int(rp.get('sz')) / 100 if rp is not None and rp.get('sz') else None,
                                 'spc': int(rp.get('spc')) / 100 if rp is not None and rp.get('spc') else 0.0,
                                 'caps': (rp is not None and rp.get('cap') == 'all') or (t.isupper() and len(t.strip()) > 2),
                                 'cor': cor(rp, cores)})
                if runs:
                    paras.append({'algn': ppr.get('algn') if ppr is not None else None,
                                  'ln_pct': int(lp.get('val')) / 100000 if lp is not None else None,
                                  'ln_pt': int(lt.get('val')) / 100 if lt is not None else None, 'runs': runs})
            if paras:
                textos.append({'caixa': b, 'ins': ins, 'encolhido': nf is not None and nf.get('fontScale') is not None, 'paras': paras})
    return textos, imagens, formas


def auditar(path):
    z = zipfile.ZipFile(path)
    cores, fonte_tema = tema(z)
    pres = etree.fromstring(z.read('ppt/presentation.xml'))
    sz = pres.find('p:sldSz', NS); W, H = int(sz.get('cx')) / EMU, int(sz.get('cy')) / EMU
    k = 7.5 / H  # fator para pt equivalentes
    prel = rels(z, 'ppt/presentation.xml')
    partes = [prel[s.get(RID)] for s in pres.findall('.//p:sldIdLst/p:sldId', NS)]
    problemas = []  # (slide, gravidade, regra, mensagem)
    def P(n, g, regra, msg): problemas.append({'slide': n, 'gravidade': g, 'regra': regra, 'msg': msg})

    fam_deck, cores_deck, tam_deck, titulos = Counter(), Counter(), Counter(), []
    resumo = []
    for n, part in enumerate(partes, 1):
        textos, imagens, formas = ler_slide(z, part, cores, fonte_tema)
        runs = [(r, p, t) for t in textos for p in t['paras'] for r in p['runs']]
        palavras = sum(len(r['t'].split()) for r, _, _ in runs)
        tams = [r['pt'] * k for r, _, _ in runs if r['pt']]
        resumo.append({'slide': n, 'palavras': palavras, 'imagens': len(imagens), 'formas': len(formas)})
        for r, p, t in runs:
            fam_deck[familia(r['fonte'])] += len(r['t'])
            if r['cor']: cores_deck[r['cor']] += len(r['t'])
            if r['pt']: tam_deck[round(r['pt'] * k)] += len(r['t'])
            if PLACEHOLDER.search(r['t']):
                P(n, 'crítico', 'texto-provisório', f'Texto provisório esquecido: "{r["t"][:40]}"')
        if not tams:
            continue
        mx, mn = max(tams), min(tams)
        porc = Counter()
        for r, _, _ in runs:
            if r['pt']: porc[round(r['pt'] * k, 1)] += len(r['t'])
        legiveis = Counter({t_: c for t_, c in porc.items() if t_ >= 10})
        corpo = (legiveis or porc).most_common(1)[0][0]
        niveis = len(set(round(x) for x in tams))
        # hierarquia
        if mx > corpo * 1.15 and palavras > 8:
            razao = mx / corpo
            if razao < 1.5:
                P(n, 'grave', 'hierarquia', f'Título só {razao:.1f}x maior que o corpo ({mx:.0f} vs {corpo:.0f} pt eq.). Referências: mediana 3,7x, quase sempre acima de 2x.')
            elif razao < 2.2:
                P(n, 'leve', 'hierarquia', f'Contraste título/corpo de {razao:.1f}x ({mx:.0f} vs {corpo:.0f} pt eq.); nas referências a mediana é 3,7x.')
        if niveis > 4:
            P(n, 'leve', 'escala', f'{niveis} tamanhos de fonte diferentes no mesmo slide; referências usam 2–4.')
        # título
        tit = [t for t in textos if any(r['pt'] and abs(r['pt'] * k - mx) < 0.5 for p in t['paras'] for r in p['runs'])]
        if tit and tit[0]['caixa'] and mx >= 24:
            titulos.append((n, round(mx), tit[0]['caixa']))
        for t in textos:
            b = t['caixa']
            pal = sum(len(r['t'].split()) for p in t['paras'] for r in p['runs'])
            tmax = max((r['pt'] or 0) * k for p in t['paras'] for r in p['runs'])
            meta = pal <= 6 and tmax < 12  # rodapés, números de página, rótulos de canto
            if t['encolhido']:
                P(n, 'grave', 'texto-encolhido', f'Caixa com ajuste automático encolhendo o texto ("{t["paras"][0]["runs"][0]["t"][:30]}…"): o texto não coube.')
            if b:
                x, y, w, h = b
                if x < -0.05 or y < -0.05 or x + w > W + 0.05 or y + h > H + 0.05:
                    P(n, 'verificar', 'fora-do-slide', f'Caixa de texto passa da borda do slide ("{t["paras"][0]["runs"][0]["t"][:30]}…"): confira na imagem se o texto foi cortado (sangria proposital é aceitável em títulos gigantes).')
                elif not meta and pal > 3:
                    al = t['paras'][0]['algn'] or 'l'
                    if (al in ('l', 'just') and x + t['ins'][0] < 0.015 * W) or (al == 'r' and x + w - t['ins'][1] > 0.985 * W):
                        P(n, 'leve', 'margem', f'Texto a menos de 1,5% da borda lateral ("{t["paras"][0]["runs"][0]["t"][:30]}…"). Referências: 3–6% da largura.')
            for p in t['paras']:
                pt = max((r['pt'] or 0) for r in p['runs']) * k
                ppal = sum(len(r['t'].split()) for r in p['runs'])
                ln = p['ln_pct'] or ((p['ln_pt'] * k / pt) if p['ln_pt'] and pt else None)
                if pt >= 36 and ln and ln > 1.2 and h_multilinha(t, W, k):
                    P(n, 'leve', 'entrelinha', f'Título de {pt:.0f} pt eq. com entrelinha {ln:.2f}; referências usam 0,9–1,05 em textos grandes.')
                if 12 <= pt < 36 and ln and ln < 1.1 and ppal > 15:
                    P(n, 'leve', 'entrelinha', f'Parágrafo com entrelinha apertada ({ln:.2f}); referências usam 1,2–1,4 no corpo.')
                if p['algn'] in ('ctr', 'just') and ppal > 30:
                    P(n, 'leve', 'alinhamento', f'Parágrafo longo ({ppal} palavras) {"centralizado" if p["algn"]=="ctr" else "justificado"}; referências alinham corpo à esquerda.')
                for r in p['runs']:
                    if not r['pt']:
                        continue
                    e = r['pt'] * k; trk = r['spc'] / r['pt'] * 100
                    if e < 6 or (e < 8 and not meta):
                        P(n, 'grave', 'tamanho-mínimo', f'Texto de {e:.1f} pt eq. ("{r["t"][:25]}"): ilegível projetado. Mínimo: 9 pt eq. no corpo (referências: 10–14), 6 pt em rótulos de canto.')
                    elif e < 9 and not meta:
                        P(n, 'leve', 'tamanho-mínimo', f'Corpo de {e:.1f} pt eq. ("{r["t"][:25]}"); as referências raramente descem de 10 pt eq. no corpo.')
                    if e >= 36 and trk > 0.5:
                        P(n, 'leve', 'tracking', f'Título de {e:.0f} pt com espaçamento entre letras positivo ({trk:+.1f}%); referências usam −2 a −3% em textos grandes.')
                    if e < 16 and r['caps'] and len(r['t']) > 3 and trk < -2.5:
                        P(n, 'leve', 'tracking', f'Rótulo pequeno em MAIÚSCULAS com letras apertadas ("{r["t"][:20]}", {trk:+.1f}%); nas referências esses rótulos ficam entre 0 e +10%.')
        if palavras > 100:
            P(n, 'grave', 'densidade', f'{palavras} palavras no slide; referências: mediana 36, raramente acima de 95.')
        elif palavras > 70:
            P(n, 'leve', 'densidade', f'{palavras} palavras; acima do usual nas referências (mediana 36).')
        if not imagens and len(formas) == 0 and palavras > 25:
            P(n, 'leve', 'só-texto', 'Slide só com texto, sem imagem, forma ou elemento gráfico.')
        # texto sobre texto
        sobre = False
        cx = [t['caixa'] for t in textos if t['caixa']]
        for i in range(len(cx)):
            for j in range(i + 1, len(cx)):
                a, b = cx[i], cx[j]
                ix = min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0]); iy = min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1])
                if ix > 0.05 and iy > 0.05 and ix * iy > 0.15 * min(a[2] * a[3], b[2] * b[3]):
                    sobre = True
        if sobre:
            P(n, 'verificar', 'sobreposição', 'Caixas de texto se sobrepõem: confira na imagem se algum texto colide com outro.')
        # sublinhado decorativo sob o título
        if tit and tit[0]['caixa']:
            tx, ty, tw, th = tit[0]['caixa']
            for f in formas:
                fx, fy, fw, fh = f
                if fh < 0.012 * H and 0.05 * W < fw < 0.4 * W and 0 <= fy - (ty + th) < 0.08 * H and abs(fx - tx) < 0.05 * W:
                    P(n, 'grave', 'barra-de-ia', 'Barrinha decorativa logo abaixo do título: é marca típica de slide feito por IA e não aparece nas referências.')
        # imagens
        for im in imagens:
            alvo = im['alvo']
            if not alvo or alvo not in z.namelist() or not alvo.lower().endswith(('.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp', '.tif', '.tiff')):
                continue
            try:
                from PIL import Image
                pw, ph = Image.open(io.BytesIO(z.read(alvo))).size
            except Exception:
                continue
            if pw < 200 or ph < 200:
                continue  # fios, texturas e ícones pequenos
            l, t_, r_, b_ = im['crop']
            vw, vh = pw * (1 - l - r_), ph * (1 - t_ - b_)
            x, y, w, h = im['caixa']
            if vw > 0 and vh > 0 and w > 0 and h > 0:
                dist = (w / h) / (vw / vh)
                if abs(dist - 1) > 0.15:
                    P(n, 'grave', 'imagem-distorcida', f'Imagem {posixpath.basename(alvo)} esticada/achatada {abs(dist-1)*100:.0f}% (proporção diferente da original). Recorte em vez de esticar.')
                elif abs(dist - 1) > 0.06:
                    P(n, 'verificar', 'imagem-distorcida', f'Imagem {posixpath.basename(alvo)} com proporção {abs(dist-1)*100:.0f}% diferente da original: em foto de pessoa ou objeto isso aparece; em textura ou grafismo, não.')
                dpi = vw / (w * 13.333 / W)
                if dpi < 90 and w > 0.25 * W:
                    P(n, 'leve', 'resolução', f'Imagem {posixpath.basename(alvo)} com ~{dpi:.0f} ppi no tamanho exibido; pode ficar pixelada no projetor.')

    # regras do deck inteiro
    fams = [f for f, c in fam_deck.most_common() if c > 20]
    if len(fams) > 3:
        P(0, 'grave', 'fontes', f'{len(fams)} famílias de fonte ({", ".join(fams[:6])}); referências usam 1–3.')
    padrao = [f for f in fams if f.lower() in FONTES_PADRAO]
    if padrao:
        P(0, 'grave', 'fontes', f'Fonte padrão do Office em uso ({", ".join(padrao)}). Nenhuma referência usa Calibri/Arial/Aptos; prefira as famílias do padrão (Inter, IBM Plex, DM Sans, Plus Jakarta Sans, Bricolage Grotesque…).')
    tot = sum(tam_deck.values()) or 1
    escala = sorted(s for s, c in tam_deck.items() if c / tot > 0.02)
    if len(escala) > 7:
        P(0, 'leve', 'escala', f'{len(escala)} tamanhos de fonte em uso no deck ({escala}); referências usam 4–7 degraus bem separados.')
    ctot = sum(cores_deck.values()) or 1
    cs = [c for c, v in cores_deck.items() if v / ctot > 0.01]
    if len(cs) > 5:
        P(0, 'leve', 'paleta', f'{len(cs)} cores de texto diferentes ({", ".join(cs[:8])}); referências usam 2–4.')
    # deriva de posição de títulos do mesmo tamanho
    grupos = defaultdict(list)
    for n, s, b in titulos:
        grupos[s].append((n, b))
    for s, lst in grupos.items():
        if len(lst) >= 3:
            xs = Counter(round(b[0] / W * 50) for _, b in lst)  # passo de 2% da largura
            ys = Counter(round(b[1] / H * 50) for _, b in lst)
            if len(xs) >= 3 and xs.most_common(1)[0][1] >= 2:
                fora = [n for n, b in lst if round(b[0] / W * 50) != xs.most_common(1)[0][0] and abs(b[0] / W * 50 - xs.most_common(1)[0][0]) < 4]
                if fora:
                    P(0, 'leve', 'consistência', f'Títulos de {s} pt quase alinhados, mas não exatamente (slides {fora}): ou alinhe ao mesmo x, ou afaste de propósito.')
    return {'arquivo': posixpath.basename(path), 'tamanho_pol': [round(W, 2), round(H, 2)], 'fator_pt_equivalente': round(k, 3),
            'fontes': fams, 'escala_pt_eq': escala, 'cores_texto': cs, 'slides': resumo, 'problemas': problemas}


def h_multilinha(t, W, k):
    b = t['caixa']
    if not b:
        return True
    pt = max((r['pt'] or 0) for p in t['paras'] for r in p['runs'])
    return b[3] * 72 > pt * 1.6  # altura da caixa comporta mais de uma linha


if __name__ == '__main__':
    a = sys.argv[1:]
    out = None
    if '--json' in a:
        i = a.index('--json'); out = a[i + 1]; del a[i:i + 2]
    rel = auditar(a[0])
    if out:
        json.dump(rel, open(out, 'w'), ensure_ascii=False, indent=1)
    ordem = {'crítico': 0, 'grave': 1, 'leve': 2, 'verificar': 3}
    print(f"# {rel['arquivo']}  ({rel['tamanho_pol'][0]}x{rel['tamanho_pol'][1]} pol, pt eq. = pt x {rel['fator_pt_equivalente']})")
    print('Fontes:', ', '.join(rel['fontes']) or '-', '| Escala (pt eq.):', rel['escala_pt_eq'], '| Cores de texto:', ', '.join(rel['cores_texto']))
    c = Counter(p['gravidade'] for p in rel['problemas'])
    print(f"Problemas: {c.get('crítico',0)} críticos, {c.get('grave',0)} graves, {c.get('leve',0)} leves, {c.get('verificar',0)} para conferir na imagem\n")
    for p in sorted(rel['problemas'], key=lambda p: (ordem[p['gravidade']], p['slide'])):
        print(f"[{p['gravidade'].upper()}] {'Deck' if p['slide']==0 else 'Slide '+str(p['slide'])} · {p['regra']}: {p['msg']}")
```