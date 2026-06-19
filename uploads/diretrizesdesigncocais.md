# Diretrizes de Design — Água Mineral Cocais

> **Documento-base do Design System & Manual de Marca**
> Versão 1.0 — Junho/2026
> Aplica-se a: site, redes sociais, material gráfico e impresso.

Este documento tem **dois usos ao mesmo tempo**:

1. **Guia de construção** — instruções de *como* montar o design system (tokens, nomenclatura, como estruturar no Figma / Canva / InDesign). É o roteiro para quem vai produzir o manual da marca e os kits de criação.
2. **Rascunho de manual** — já pode ser lido como o próprio Manual de Marca: cores, tipografia, logotipo, mascote, SKUs, assets e formas de falar.

Tudo aqui está ancorado em duas fontes reais: o **Manual de Marca Cocais 2026** (cores, gradientes, tipografia Neulis, logotipo, complementos, mascote Cocalito) e o **código do site** já em produção (`src/styles.css`, `src/content/*`), de onde vêm os tokens, a copy e os assets. Onde houver divergência entre as duas fontes, o ponto está **sinalizado** para decisão — nada foi inventado.

---

## Índice

1. [Essência da marca](#1-essência-da-marca)
2. [Princípios de design](#2-princípios-de-design)
3. [Cores](#3-cores)
4. [Gradientes](#4-gradientes)
5. [Tipografia](#5-tipografia)
6. [Logotipo](#6-logotipo)
7. [Complementos gráficos](#7-complementos-gráficos)
8. [Mascote — Cocalito](#8-mascote--cocalito)
9. [SKUs / Linha de produtos](#9-skus--linha-de-produtos)
10. [Assets — inventário e convenções](#10-assets--inventário-e-convenções)
11. [Identidade verbal / Formas de falar](#11-identidade-verbal--formas-de-falar)
12. [Aplicação em redes sociais](#12-aplicação-em-redes-sociais)
13. [Aplicação em material gráfico / impresso](#13-aplicação-em-material-gráfico--impresso)
14. [Galeria da linha editorial (referência)](#14-galeria-da-linha-editorial-referência)
15. [Como construir o design system (passo a passo)](#15-como-construir-o-design-system-passo-a-passo)
16. [Checklist e pendências](#16-checklist-e-pendências)

---

## 1. Essência da marca

**Quem somos.** Água Mineral Cocais — a única água mineral da Ilha de São Luís (MA) **sem adição de sais**, extraída direto da **Fonte Pirinã**, no coração da **Mata dos Cocais**, em São José de Ribamar. Uma empresa do **Grupo Castro**.

**Promessa central (tagline oficial):**
> *"A única água mineral da Ilha sem adição de sais."*

**Território de marca:**

| Pilar | Significado |
|---|---|
| **Pureza** | Água 100% natural, envase mecanizado, "sem a mão humana", laboratório próprio com análises diárias. |
| **Origem** | Fonte Pirinã + Mata dos Cocais — natureza preservada, pertencimento maranhense. |
| **Confiança** | Classificação ANM, selo fiscal, qualidade comprovada, marca regional consolidada. |
| **Agilidade** | Entrega e atendimento rápidos para casa, trabalho, treino e negócio. |

**Atributos de personalidade:** puro · natural · leve · confiável · regional · acolhedor. A marca é técnica quando precisa provar qualidade, e **carismática** quando fala com o público (é aí que entra o mascote Cocalito).

---

## 2. Princípios de design

Herdados do design system do site (`design-system/design-system.md`) e elevados a princípios de marca:

1. **Claro, arejado, editorial.** Muito espaço em branco. O fundo padrão é claro (quase branco, azulado). O escuro é usado em blocos de respiro, não como base.
2. **Azul domina, ciano pontua.** A cor de destaque (ciano vivo) é *pontuação*, não preenchimento — números, detalhes, um CTA. Nunca chapa inteira de ciano vibrante.
3. **Tipografia como protagonista.** Títulos grandes em Neulis carregam a comunicação; imagem e cor são suporte.
4. **Mobile-first.** Toda peça é pensada primeiro para tela pequena; alvos de toque ≥ 44px; escala de tipo fluida.
5. **Natureza sempre presente.** Onda, folhas da mata, água e bolhas aparecem como assinatura silenciosa — sem poluir.
6. **Consistência > novidade.** Mesmas cores, mesma fonte, mesmos elementos. A força da marca está na repetição.

---

## 3. Cores

### 3.1 Paleta oficial do Manual de Marca 2026

| # | Amostra | HEX | RGB | CMYK | Pantone | Papel sugerido |
|---|---|---|---|---|---|---|
| 1 | 🟩 Verde | `#54A891` | 84, 168, 145 | 67 / 17 / 50 / 1 | 563 C | Institucional / RH / sustentabilidade |
| 2 | 🟩 Turquesa | `#7ED3C1` | 126, 211, 193 | 47 / 0 / 29 / 0 | 338 C | Apoio, fundos institucionais, vagas |
| 3 | 🟦 Ciano claro | `#AFF4E6` | 175, 244, 230 | 26 / 0 / 15 / 0 | 337 CP | Fundos suaves, respiros |
| 4 | 🟦 Azul escuro | `#285F8B` | 40, 95, 139 | 88 / 61 / 23 / 5 | 2185 C | **Primária** — logo, títulos, base |
| 5 | 🟦 Azul-médio | `#4EA1C5` | 78, 161, 197 | 68 / 24 / 13 / 0 | 7688 C | Secundária — apoio, gráficos |
| 6 | 🟦 Azul-céu | `#9DE4F8` | 157, 228, 248 | 35 / 1 / 3 / 0 | 297 C | Destaque claro, ondas, água |

> A paleta tem **duas famílias**: verdes/turquesa (1–3, mais "natureza/institucional") e azuis (4–6, mais "água/produto"). O **azul `#285F8B` é a cor-mãe** — ela ancora logo e títulos.

### 3.2 Tokens reais já implementados no site

O site usa uma paleta vizinha, definida em `src/styles.css` (`:root`). Ela é mais **azul/ciano** que o manual (que puxa mais para o verde). Tabela real:

| Token CSS | HEX | Uso no site |
|---|---|---|
| `--ink` | `#002938` | Texto principal (navy quase preto) |
| `--primary` | `#005b89` | Marca primária — header, títulos, botões |
| `--secondary` | `#00a1c6` | Apoio — hover de CTA, estados ativos |
| `--accent` | `#3be3ff` | Destaque ciano vivo — números, detalhes |
| `--cyan-pale` | `#c8edff` | Ciano pálido — chips, hover de card |
| `--sky-light` | `#abe4ff` | Azul-céu — gradientes suaves |
| `--mint` | `#8cffe9` | Menta — ilustração / destaque pontual |
| `--page` / `--bg` | `#fbfdfd` / `#f5f9fb` | Fundos de página |
| `--card` | `#ffffff` | Superfícies / cards |
| `--muted` | `rgba(0,41,56,.64)` | Texto secundário |
| `--rule` | `rgba(0,41,56,.10)` | Bordas / divisores 1px |
| `--wa` | `#25d366` | Verde WhatsApp |
| `--pedido` | `#1aa86a` | Verde do botão "Fazer pedido" |

### 3.3 Mapeamento Manual ↔ Site (ponto a alinhar)

| Cor do manual | Token mais próximo no site | Status |
|---|---|---|
| `#285F8B` (azul escuro) | `--primary #005b89` | Próximo, **não idêntico** |
| `#4EA1C5` (azul-médio) | `--secondary #00a1c6` | Muito próximo |
| `#9DE4F8` (azul-céu) | `--sky-light #abe4ff` | Próximo |
| `#AFF4E6` (ciano claro) | `--cyan-pale #c8edff` | Próximo (manual mais "menta") |
| `#7ED3C1` (turquesa) | `--mint #8cffe9` | Aproximado (site mais neon) |
| `#54A891` (verde) | — | **Não existe no site** |

> **Decisão necessária:** o manual é a fonte de verdade da marca, mas o site nasceu com uma paleta um pouco diferente. Recomendação: **adotar os HEX do manual como oficiais** e ajustar os tokens do site para casar com eles (ver §15.1). Enquanto isso não acontece, registre que impresso usa o manual e o site usa os tokens atuais.

### 3.4 Regras de uso da cor

- **Proporção 60/30/10:** ~60% claro/branco · ~30% azul (`#285F8B`/`#4EA1C5`) · ~10% destaque (ciano `#9DE4F8`/`#3be3ff`).
- **Verdes (1–2)** são reservados para institucional, RH (vagas), sustentabilidade e elementos de "natureza". Não use verde como base de peça de produto.
- **Texto:** navy escuro (`#002938`/`#285F8B`) sobre claro; branco sobre azul/escuro. Nunca ciano claro sobre branco (contraste insuficiente).
- **Acessibilidade:** garantir contraste mínimo AA (4.5:1) em texto corrido. Ciano vivo só em texto grande/decorativo, nunca em corpo.

---

## 4. Gradientes

O manual traz seis faixas de gradiente (verdes e azuis). No site, os gradientes reais são:

| Nome | Receita CSS | Uso |
|---|---|---|
| **Hero** | `linear-gradient(135deg, #005b89 0%, #00acff 100%)` | Hero / blocos escuros de impacto |
| **Soft** | `linear-gradient(180deg, #abe4ff 0%, #fff 100%)` | Topo de seção, transição claro→branco |
| **Footer** | `linear-gradient(135deg, #2f4a5e 0%, #005b89 100%)` | Rodapé escuro |
| **Água (animado)** | `linear-gradient(242deg, #94e6f9, #fff, #d1fbff)` | Fundo vivo de produtos / formulários |

**Diretriz:** gradientes sempre na direção água/luz (claro → escuro ou diagonal 135°). Evite gradiente arco-íris ou com verde + azul misturados na mesma faixa, exceto em peças institucionais que usem a família verde do manual.

---

## 5. Tipografia

### 5.1 Famílias

| Função | Fonte | Pesos | Onde |
|---|---|---|---|
| **Títulos / display** | **Neulis Bold** (700) e Black (900) | 700, 900 | Headlines, números, hero |
| **Corpo** | **Neulis Regular** (400) | 400, 500 | Texto corrido, legendas |
| **UI / alternativa** | **NeulisAlt** (Medium/SemiBold) | 500, 600 | Interface, botões, labels |
| **Eyebrow / técnico** | JetBrains Mono *(site)* | 600 | Selos, rótulos CAIXA-ALTA |
| **Fallback web** | Inter → system-ui | — | Quando Neulis não carrega |

Arquivos das fontes já no projeto: `public/assets/fonts/Neulis-*.woff2` e `NeulisAlt-*.woff2` (pesos Regular/Medium/SemiBold/Bold/Black). Stack no site: `--display: "Neulis", "NeulisAlt", system-ui, sans-serif`.

### 5.2 Escala fluida (referência do site)

| Estilo | Tamanho | Peso | Tracking / Line-height |
|---|---|---|---|
| Display | `clamp(48px, 8vw, 112px)` | Neulis 800–900 | `-0.045em` / `0.88` |
| Hero | `clamp(40px, 7vw, 70px)` | Neulis 800 | — / `0.95` |
| H2 | `clamp(34px, 5vw, 60px)` | Neulis 700–800 | — |
| H3 | `clamp(28px, 3.4vw, 48px)` | Neulis 700 | — |
| Corpo | `16px` | Neulis/NeulisAlt 400 | — / `1.6–1.65` |
| Eyebrow | `11px` | 600, CAIXA-ALTA | `0.18em` |

### 5.3 Dois registros de título (importante)

- **Registro institucional / editorial** (site, peças formais): **Title Case**, Neulis Bold. Ex.: *"Qualidade e confiança direto da fonte."*
- **Registro de campanha / social** (teaser, posts): **minúsculas**, display arredondado com glifos alternativos (o "a" e o "r" curvos vistos nos posts → **NeulisAlt**). Ex.: *"algo novo está brotando na fonte pirinã!"*, *"hey cliente estamos esperando por você!"*

> Padronize: campanha social = minúsculas + NeulisAlt; institucional/produto = Title Case + Neulis Bold. Não misturar os dois no mesmo bloco.

### 5.4 Do / Don't

- ✅ Ênfase com **negrito** em 1–3 palavras-chave por frase (ex.: **transformando**, **mais agilidade**, **qualidade**).
- ✅ Hierarquia clara: 1 título dominante por peça.
- ❌ Não usar mais de duas famílias na mesma peça.
- ❌ Não esticar/condensar a fonte manualmente. Não usar itálico falso.

---

## 6. Logotipo

### 6.1 Variantes (do manual + assets do site)

| Variante | Descrição | Asset no site |
|---|---|---|
| **Wordmark "Cocais" (azul)** | "Cocais" serifado + onda dupla | `logo.png` |
| **Wordmark branco** | Versão para fundos escuros | `logo-claro.png`, `logo-branco-ciano.svg` |
| **Assinatura completa** | "água mineral" + "Cocais" + "natural" + onda | usada em rótulo/crachá |
| **Header / footer** | Recortes otimizados | `logo-home.png`, `logo-footer.png` |

A **onda dupla** sob a palavra "Cocais" é elemento permanente da assinatura — nunca remover. Em versões reduzidas, pode-se usar "Cocais" sem "água mineral/natural", mas sempre com a onda.

### 6.2 Regras

- **Área de proteção:** margem livre mínima = altura da letra "C" em todos os lados.
- **Tamanho mínimo:** ~24px de altura em tela; ~12mm em impresso (para o "Cocais" continuar legível).
- **Versões corretas:** azul `#285F8B` sobre claro; branco sobre azul/foto escura; preto 1 cor para fax/gravação.
- **Proibido:** distorcer, recolorir fora da paleta, aplicar sombra/contorno pesado, rotacionar, separar a onda do texto, colocar sobre fundo de baixo contraste.

---

## 7. Complementos gráficos

Elementos de apoio que assinam a marca sem competir com o logo:

| Elemento | O que é | Quando usar |
|---|---|---|
| **Onda dupla** | Faixa fluida (cheia + contorno) nas cores da marca | Bordas de peça, divisórias de seção, topo/rodapé |
| **Padrão de folhas** | Silhueta das palmeiras/folhas da Mata dos Cocais (linha turquesa) | Rodapé de peças institucionais, fundo de crachá |
| **Tipografia de fundo** | Palavra "Cocais" em **outline** grande, marca d'água | Topo de stories e capas (visto no teaser) |
| **Água / bolhas** | Textura fotográfica de água, bolhas, raios de luz | Peças de produto (galão/garrafa submersos) |

**Diretriz:** no máximo **um** complemento dominante por peça. Outline de fundo + onda de rodapé é o combo padrão das peças de campanha.

No site, onda/bolhas/glow são gerados via CSS (gradientes radiais e SVG inline) — não há arquivo de "onda" isolado. Para impresso, recriar a onda a partir do vetor do logo.

---

## 8. Mascote — Cocalito

**Quem é.** Cocalito é um **guaxinim** inspirado no animal nativo da Mata dos Cocais, chamado pelos antigos de **Pirinã**. Ele personifica a **higiene e a pureza absoluta** da água — pelo hábito natural de lavar o que encontra, é o "selo vivo de limpeza", unindo carisma maranhense e cultura local.

**Visual:** boné e camisa polo turquesa/azul da marca, crachá "Cocais — Cocalito mascote", cauda listrada, expressão simpática e acolhedora.

### 8.1 Poses e contexto por canal (assets reais)

| Pose / asset | Contexto |
|---|---|
| `cocalito-hero.mp4` / `.webm` / `.gif` | Animação do hero da home (fundo branco) |
| `cocalito-pulando.webp` | Seção ambiental da home |
| `cocalito-caminhao.webp` | Página **Revendas** (logística/entrega) |
| `cocalito-lab.webp` | Página **Trabalhe na Cocais** (laboratório) |
| `cocalito-telefone.webp` | Página **Links & Contato** |
| `cocalito-abracado-produtos.png` | Showcase abraçando os 4 SKUs |

### 8.2 Regras de uso

- ✅ Sempre com **uniforme da marca** (boné + polo + crachá).
- ✅ Use-o como **anfitrião amigável**: avisos, campanhas, RH, atendimento, datas comemorativas.
- ✅ Uma pose por peça; expressão positiva.
- ❌ Não recolorir o pelo, não tirar o uniforme, não usar em contexto que comprometa credibilidade técnica (ex.: laudo, dado de pH — esses são da marca, não do mascote).
- ❌ Não esticar, espelhar de forma que inverta o crachá, nem combinar com outro mascote.

---

## 9. SKUs / Linha de produtos

Quatro formatos, **uma única água**. Copy oficial (de `src/content/produtos.ts`):

| # | SKU | Tamanho | Copy | Asset |
|---|---|---|---|---|
| 01 | **Pet 350ml** | 350 ml | "Para lancheiras, eventos e reuniões. A Fonte Pirinã em formato que cabe em qualquer lugar." | `produto-310ml.webp` |
| 02 | **Pet 510ml** | 510 ml | "Sua dose de saúde para o treino ou para o dia a dia no calor da Ilha." | `produto-510ml-new.webp` |
| 03 | **Pet 1,5L** | 1,5 litros | "Para almoços em família ou passeios. A leveza da fonte para compartilhar." | `produto-1500ml-new.webp` |
| 04 | **Garrafão** | 20 litros | "O preferido das casas e empresas de São Luís. Saúde em grande quantidade." | `produto-20l-new.webp` |

Há também o **copo** (visto nas peças de família de produtos). Confirmar volume e incluir no inventário oficial.

**Quando usar cada SKU na comunicação:**
- 350/510 ml → conveniência, treino, eventos, rua.
- 1,5 L → família, casa, passeio.
- Garrafão 20 L → casa e empresa, recorrência, programa de entrega.
- Família completa (4 SKUs + copo) → peças institucionais / "linha completa".

**Naming de arquivo:** `produto-<volume>.webp` (ex.: `produto-350ml.webp`). Manter sufixo `-new` apenas durante transição; padronizar depois.

---

## 10. Assets — inventário e convenções

### 10.1 Onde ficam (no repositório do site)

```
public/assets/
├── fonts/                 → Neulis-*.woff2, NeulisAlt-*.woff2 (11 arquivos)
├── products/              → pet-350/510/1500.png, garrafao-20l.png
├── logo*.png / .svg       → logo, logo-claro, logo-home, logo-footer, logo-branco-ciano.svg
├── cocalito-*.{mp4,webm,gif,webp,png}  → mascote (hero + poses por página)
├── produto-*.webp         → SKUs otimizados
├── fonte-aerea.webp / fonte.png / sede.png  → ambiental / institucional
├── rotulo.webp            → rótulo da garrafa
└── *.webm                 → vídeos (origem-fonte, fonte-pirina, produtos-hero, video-site)
public/
├── icon-192/512.png, icon-maskable-512.png, apple-touch-icon.png  → PWA
└── manifest.webmanifest
```

### 10.2 Convenções

- **Formato:** `WebP` para imagem estática (otimizado, ~−95% vs PNG), `MP4` (fundo branco, compatível iOS+Android) + `WebM` (transparência) + `GIF` (fallback) para o mascote animado, `SVG` para logo vetorial.
- **Nomenclatura:** minúsculas, sem acento, hífen como separador. Padrão: `<tipo>-<descrição>[-variante].<ext>` → `cocalito-caminhao.webp`, `produto-510ml.webp`, `logo-claro.png`.
- **Versões claro/escuro:** todo logo precisa de versão para fundo claro e para fundo escuro.
- **Otimização:** sempre lazy-load em web; exportar @2x para impresso (300 dpi, CMYK).
- **Pendência:** não há **OG image** dedicada (`og-image.png`) para compartilhamento social — criar (ver §16).

---

## 11. Identidade verbal / Formas de falar

### 11.1 Tom de voz

Direto, acolhedor e confiante. Fala como **gente do Maranhão** que tem orgulho da própria água: claro, sem jargão desnecessário, mas com credibilidade quando o assunto é qualidade. Equilibra **carinho** (mascote, "sua família") e **prova** (lab, ANM, sem adição de sais).

**Quatro princípios:**
1. **Pureza acima de tudo** — sempre que possível, reforce "100% natural" e "sem adição de sais".
2. **Origem com orgulho** — cite Fonte Pirinã, Mata dos Cocais, Ilha de São Luís.
3. **Benefício do cliente** — fale do uso real (casa, treino, trabalho, família).
4. **Convite, não imposição** — CTAs amigáveis; WhatsApp como porta principal.

### 11.2 Frases-âncora (reais, reutilizáveis)

- "A única água mineral da Ilha sem adição de sais."
- "100% natural, direto da Fonte Pirinã."
- "Brotada na mata, envasada sem a mão humana."
- "A floresta cuida da água que cuida da sua família."
- "O que você lê é exatamente o que você bebe."
- "Quatro formatos. Uma única água."
- Selos de marquee: *água 100% natural · sem adição de sais · fonte pirinã · envase mecanizado · mata dos cocais · classificação anm · área de preservação · desde 1996.*

### 11.3 Vocabulário da marca

| Use | Evite |
|---|---|
| Fonte Pirinã · Mata dos Cocais · Ilha de São Luís | "nascente genérica", regionalismo forçado |
| "sem adição de sais", "100% natural" | "purificada", "tratada" (descaracteriza) |
| Cocalito (mascote) | "o bichinho", "o guaxinim" sem nome |
| Grupo Castro *(holding/dona da marca)* | atribuir a posse a outro grupo |

### 11.4 Diretrizes de escrita

- Ênfase em **negrito** em poucas palavras-chave por frase.
- Números sempre claros: "20 litros", "1,5 L", "510 ml", "(98) 92003-3204".
- CTA padrão = WhatsApp **(98) 92003-3204**; secundário = Instagram **@aguamineralcocais**.
- Registro social = minúsculas e leve; registro institucional/produto = Title Case e firme (ver §5.3).

### 11.5 Bloco institucional (assinatura legal)

- **Razão:** COCAIS-MA ÁGUAS MINERAIS LTDA · **CNPJ:** 08.159.182/0001-50 · **IE:** 12.229.151-4
- **Endereço:** Estrada Salinas N. 1, Matinha — São José de Ribamar — MA — CEP 65116-835
- **Contato:** WhatsApp (98) 92003-3204 · contato@cocaisbr.com · @aguamineralcocais
- **Horário administrativo:** Seg–Sex, 08h–17h
- **Copyright:** "Água Mineral Cocais © Uma empresa do Grupo Castro • 2026."

---

## 12. Aplicação em redes sociais

### 12.1 Formatos

| Peça | Dimensão | Proporção |
|---|---|---|
| **Story / Reels capa** | 1080 × 1920 | 9:16 |
| **Feed retrato** | 1080 × 1350 | 4:5 |
| **Feed quadrado** | 1080 × 1080 | 1:1 |
| **Avatar** | 320 × 320 | logo "Cocais" sobre azul ou branco |

### 12.2 Anatomia padrão de uma peça

1. **Faixa de assinatura no topo** — tipografia de fundo "Cocais" em outline (mascara d'água) **ou** logo em cartão branco arredondado.
2. **Título dominante** — Neulis/NeulisAlt, registro conforme o tema (campanha = minúsculas; institucional = Title Case).
3. **Corpo curto** — 2–4 linhas, ênfase em negrito.
4. **Onda de rodapé** — assinatura inferior nas cores da marca.
5. **Barra de contato** (quando houver oferta/ação) — cartão branco arredondado com 📱 (98) 92003-3204 e 📷 @aguamineralcocais; logo "Cocais" branco ao lado.

### 12.3 Sistema de cores por tipo de post

| Tipo de post | Fundo | Texto |
|---|---|---|
| Campanha / teaser | Azul vivo (`#285F8B`→ciano) | Branco |
| Produto | Foto de água / azul profundo | Branco |
| Institucional / horários | Claro (branco/cinza) | Navy |
| Vagas (RH) | Azul **ou** turquesa `#7ED3C1` | Branco / navy |
| Sustentabilidade | Verde `#54A891` | Branco |

### 12.4 Grid de perfil

Alternar ritmo: campanha (azul) → produto (foto) → institucional (claro). Manter ~1 em cada 3 posts com o **mascote** para humanizar. Avatar e destaques (capas dos stories) sempre com a onda/logo.

### 12.5 Como montar (Canva ou Figma)

- **Kit de Marca:** subir logos (todas as variantes), fontes Neulis/NeulisAlt, e a paleta (HEX da §3.1) como cores da marca.
- **Templates fixos:** criar 1 template por tipo (teaser, produto, vagas, parceria, horários, institucional) nos 3 formatos (9:16, 4:5, 1:1). Reaproveitar a barra de contato e a onda como **componentes** travados.
- **Estilos de texto compartilhados:** Título / Subtítulo / Corpo / Contato — para padronizar tamanho e peso.

---

## 13. Aplicação em material gráfico / impresso

### 13.1 Cor no impresso

- Trabalhar em **CMYK / Pantone** da §3.1 (não usar os HEX de tela direto na gráfica).
- Para fidelidade de marca em grandes áreas (rótulo, fachada, frota): especificar **Pantone** (ex.: azul-mãe = **2185 C**).
- Provas de cor antes de tiragem grande.

### 13.2 Peças

| Peça | Diretriz |
|---|---|
| **Rótulo** | Assinatura completa ("água mineral / Cocais / natural") + onda + dados ANM obrigatórios. Referência: `rotulo.webp`. |
| **Crachá + cordão** | Padrão "Cocalito" do manual: cordão com padrão de folhas + outline "Cocais"; crachá com assinatura no topo e foto/mascote. |
| **Papelaria** | Cartão, papel timbrado e e-mail signature com logo azul, onda e bloco institucional (§11.5). |
| **Frota / uniforme** | Logo grande + onda; polo turquesa/azul (mesmo do mascote). |
| **PDV / banner** | Família de SKUs + tagline + contato; muito espaço, azul dominante. |

### 13.3 Como montar (Illustrator / InDesign)

- **Swatches:** cadastrar as 6 cores como Pantone + CMYK.
- **Character/Paragraph Styles:** Título (Neulis Bold), Corpo (Neulis Regular), Eyebrow (caixa-alta).
- **Sangria** 3 mm, marcas de corte, imagens 300 dpi.
- **Vetor:** logo e onda sempre em vetor (`.svg`/`.ai`), nunca PNG ampliado.

---

## 14. Galeria da linha editorial (referência)

Descrição das peças de referência fornecidas (linha editorial atual). Servem de **modelo de template** — recriar dentro das diretrizes acima.

> As imagens não acompanham este arquivo (entregue como documento de texto). As descrições abaixo bastam para reconstruir cada layout.

1. **Teaser de rebranding — "algo novo está brotando na fonte pirinã!"**
   *Formato:* feed 4:5 e story 9:16. *Fundo:* azul vivo; topo em turquesa/menta com a palavra "Cocais" em **outline** grande (marca d'água). *Tipografia:* título em **minúsculas**, display arredondado (NeulisAlt), branco. *Corpo:* "estamos nos **transformando**…", "mas **fique tranquilo**, a essência… **permanecem intactas**", "**aguarde**, o que é puro vai ficar ainda **melhor!**" com palavras-chave em negrito. *Rodapé:* onda dupla. *Uso:* anúncio de novidade/nova identidade.

2. **Produto submerso — galão 20L + garrafa 510ml**
   *Formato:* 4:5. *Estilo:* render fotográfico subaquático, raios de sol, bolhas. *Marca:* rótulos "água mineral Cocais" nos produtos; mascote no rótulo do galão. *Uso:* peça de desejo/produto, sem muito texto.

3. **Família de produtos — "água mineral pura por natureza sem adição de sais!"**
   *Formato:* story 9:16. *Fundo:* claro/cinza com ondas turquesa no topo e base. *Topo:* logo completo "água mineral Cocais". *Título:* navy, mix Title Case + negrito. *Centro:* família de SKUs (1,5L, 510ml, garrafão 20L, 350ml, copo). *Rodapé:* barra branca com 📱 (98) 92003-3204, 📷 @aguamineralcocais e **QR code**. *Uso:* institucional de linha.

4. **"hey cliente estamos esperando por você!"**
   *Formato:* story 9:16. *Fundo:* azul profundo subaquático com galão 20L e bolhas. *Título:* branco, minúsculas, display arredondado, canto superior esquerdo. *Rodapé:* barra de contato + logo "Cocais" branco. *Uso:* reativação/atendimento.

5. **"confira o melhor horário para te atendermos:"**
   *Formato:* story 9:16. *Fundo:* claro. *Topo:* logo. *Base:* família de SKUs + barra de contato. *Uso:* informação de atendimento.
   > **Horário oficial (fonte de verdade = site):** **Segunda a Sexta, das 08h às 17h** (horário administrativo). Ao recriar esta peça, usar esse horário. As faixas "seg–qui 07–16 / sex 07–15" da arte antiga ficam descontinuadas, salvo se houver um horário de atendimento ao público distinto e confirmado pela operação.

6. **Vaga — "Temos vagas! Auxiliar de Produção (Masculino)"**
   *Formato:* story 9:16. *Fundo:* azul, com outline "Cocais" no topo. *Texto:* navy/branco — Requisito (Ensino Médio completo), bairros de preferência (Cidade Olímpica, Jardim Tropical, Nova Terra, Mata, Matinha, Vila Sarney), instrução de envio de currículo por WhatsApp, endereço completo. *Rodapé:* barra de contato + logo. *Uso:* RH.

7. **Vaga — "Temos vagas! Operador de Empilhadeira"**
   *Igual à peça 6*, porém **fundo turquesa `#7ED3C1`** com texto navy. Requisito: Ensino Médio + 6 meses de experiência comprovada. Mostra o uso da **família verde/turquesa** do manual para peças de RH.

8. **"Grande Parceria!"**
   *Formato:* story 9:16. *Fundo:* azul com outline "Cocais". *Centro:* foto de aperto de mão emoldurada em cartão arredondado; logo "Cocais" em cartão branco no topo. *Copy:* "União de forças! Água Cocais e **Grupo Maná**, uma parceria de sucesso pelo bem do Maranhão."
   > **Esclarecimento:** a **Cocais pertence ao Grupo Castro** (holding/dona da marca — assinatura institucional "Uma empresa do Grupo Castro"). O **Grupo Maná** citado nesta peça é um **parceiro comercial** dessa ação específica, não a dona da marca. Não confundir os papéis: posse = Grupo Castro; parceria pontual = Grupo Maná.

**Padrões recorrentes a oficializar como template:** outline "Cocais" no topo · onda de rodapé · barra de contato branca arredondada (WhatsApp + Instagram + logo) · título grande (minúsculo p/ campanha, Title Case p/ institucional) · negrito em palavras-chave.

---

## 15. Como construir o design system (passo a passo)

### 15.1 Camada de tokens

Centralize os valores em um arquivo de tokens, fonte única para web, social e impresso. Estrutura sugerida (`tokens.json`):

```json
{
  "color": {
    "brand": {
      "green":     { "value": "#54A891", "pantone": "563 C" },
      "turquoise": { "value": "#7ED3C1", "pantone": "338 C" },
      "cyan-pale": { "value": "#AFF4E6", "pantone": "337 CP" },
      "blue-deep": { "value": "#285F8B", "pantone": "2185 C" },
      "blue-mid":  { "value": "#4EA1C5", "pantone": "7688 C" },
      "sky":       { "value": "#9DE4F8", "pantone": "297 C" }
    },
    "semantic": {
      "primary":   "{color.brand.blue-deep}",
      "secondary": "{color.brand.blue-mid}",
      "accent":    "{color.brand.sky}",
      "ink":       "#002938",
      "surface":   "#ffffff",
      "bg":        "#f5f9fb"
    }
  },
  "font": {
    "display": "Neulis",
    "body": "Neulis",
    "ui": "NeulisAlt"
  }
}
```

**Ligação com o site:** os tokens semânticos viram as variáveis de `src/styles.css` (`--primary`, `--secondary`, etc.). Para casar o site com o manual, atualizar os HEX dos tokens atuais (`#005b89` → `#285F8B`, `#00a1c6` → `#4EA1C5`, `#abe4ff` → `#9DE4F8`) — decisão de §3.3.

### 15.2 Biblioteca Figma

Organizar em páginas:
- **Foundations** — cores (estilos), tipografia (text styles), grids, sombras, onda/complementos como componentes.
- **Components** — botões (primário, WhatsApp), cartões, eyebrow/selo, barra de contato, marquee.
- **Mascote** — Cocalito (todas as poses) como componentes/variants.
- **Templates · Social** — teaser, produto, vagas, parceria, horários, institucional, nos 3 formatos.
- **Templates · Print** — rótulo, crachá, papelaria, banner.

### 15.3 Kit Canva (para o time de social)

- Subir **Kit de Marca**: logos, fontes Neulis/NeulisAlt, paleta da §3.1.
- Recriar os templates da §14 como modelos Canva travados (só editar texto/foto).
- Componentes reutilizáveis: barra de contato, onda de rodapé, outline "Cocais".

### 15.4 Governança

- **Versionamento:** este documento é v1.0; toda mudança de cor/fonte/logo gera nova versão datada.
- **Fonte única de verdade:** tokens (§15.1) → Figma/Canva/CSS. Não criar cor "na mão" fora do kit.
- **Naming:** seguir §10.2 para todo asset novo.
- **Aprovação:** peça nova passa por checklist (logo correto? paleta da marca? fonte certa? contato certo? tom de voz?) antes de publicar.

---

## 16. Checklist e pendências

**Definições já fechadas:**
- ✅ **Posse da marca:** Cocais pertence ao **Grupo Castro**. Grupo Maná = parceiro comercial pontual (§14.8).
- ✅ **Horário oficial:** **Seg–Sex, 08h–17h** (administrativo, conforme o site) — §11.5 e §14.5.

**Para construir o manual final a partir daqui:**
- [ ] Definir paleta oficial única (manual vs site) e atualizar tokens — §3.3.
- [ ] Adicionar a cor `#54A891` (verde) ao site, se for oficial — §3.3.
- [ ] Confirmar volume do **copo** e incluir no inventário de SKUs — §9.
- [ ] Criar **OG image** dedicada para compartilhamento social — §10.2.
- [ ] Exportar logos/onda em **vetor** (`.svg`/`.ai`) para impresso — §13.3.
- [ ] Montar `tokens.json` + bibliotecas Figma e Canva — §15.

**Status do que já existe (pronto para usar):**
- ✅ Tipografia Neulis (todos os pesos) — em produção.
- ✅ Logos (cor, branco, SVG) e mascote Cocalito (animado + poses).
- ✅ 4 SKUs com copy oficial; assets WebP otimizados.
- ✅ Tom de voz e frases-âncora mapeados do site.
- ✅ Tokens de cor e gradientes implementados no site.

---

*Documento-base — Água Mineral Cocais · Grupo Castro · Junho/2026. Evoluir conforme as pendências da §16 forem fechadas.*
