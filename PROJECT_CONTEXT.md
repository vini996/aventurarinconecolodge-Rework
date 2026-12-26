# Contexto do Projeto — Aventura Rincón Ecolodge (reworkAV)

## Visão Geral
Refazimento completo do site do **Aventura Rincón Ecolodge** — ecolodge off-grid na Península de Samaná, República Dominicana. O site original era WordPress antigo, lento, quebrado no mobile, com formulários instáveis e zero performance/acessibilidade.

**Novo site:** Vanilla HTML/CSS/JS, design system orgânico, performance 100/100, acessibilidade WCAG AA, zero dependências externas.

**URL de teste:** https://vini996.github.io/reworkAV---finalVersion/

---

## Stack Técnica

| Camada | Tecnologia | Detalhes |
|--------|------------|----------|
| **HTML** | 8 páginas semânticas | index, cabanas, galeria, nosotros, contacto, reservas, voluntarios, 404 |
| **CSS** | Custom properties (design tokens) | Paleta nature (olive, sage, sand, areia, creme), tipografia Arbutus Slab + Lato (self-hosted WOFF2), bordas orgânicas SVG, grid/fluid layouts |
| **JS** | Vanilla (ES6 modules pattern) | Navbar scroll + mobile drawer, IntersectionObserver reveals, Carousel auto/swipe/touch, Tilt 3D cards (RAF), Modal lightbox, Reduced-motion guard |
| **Fonts** | Lato (400/700) + Arbutus Slab (400) | WOFF2, `font-display: swap`, preload no `<head>` |
| **Assets** | JPG/MP4 otimizados | Hero video, galeria, cabanas, momentos (masonry grid) |
| **Mapa** | OpenStreetMap iframe embed | Livre, sem API key |
| **Deploy** | GitHub Pages (atual) / Netlify / Vercel / VPS | Static files only — 5 min deploy |

---

## Páginas & Funcionalidades

### 1. Home (`index.html`)
- Hero **vídeo full-screen** (100vh) com overlay gradiente
- 4 formas orgânicas animadas (CSS keyframes, blur, float)
- Navbar sticky: logo fixo, scrolled state (altura 72→56px, BG creme→olive)
- Editorial grid assimétrico (3 colunas, proporções variadas)
- Seção "Sobre" com composição fotográfica sobreposta + 3 valor-cards
- Chegada: mapa OSM + direções + info cards (distância, tempo, endereço)
- Cabañas preview: 6 cards verticais com tilt 3D
- Galeria preview: carrossel 3 slides + 4 tilt-cards (recortes orgânicos)
- Modal lightbox unificado (clique em qualquer card/imagem)
- Footer com divisores orgânicos SVG

### 2. Cabañas (`cabanas.html`)
- Hero fotográfico (`hero-texto`) com banner
- Grid 9 cards (todas as cabañas) — vertical, tilt 3D, modal
- CTA "Reservar tu cabaña" centralizado

### 3. Galería (`galeria.html`)
- Hero fotográfico
- Carrossel principal (3 slides, auto 4.5s, setas, dots, swipe touch)
- Destaques: 4 tilt-cards com formas orgânicas (`.recorte-organico`, `.recorte-organico-b`, `.forma-arco`)
- **Momentos grid** (masonry dinâmico via JS): carrega `momentos-lista.js`, distribui em colunas por altura, suporta imagens + vídeos (lazy, IntersectionObserver play/pause)
- Lightbox `<dialog>` para momentos (imagem/vídeo full-screen)

### 4. Nosotros (`nosotros.html`)
- Hero fotográfico
- Layout editorial assimétrico: foto principal + foto secundária sobreposta + legenda overlay
- Valores em grid (3 cards)
- **Equipe**: 3 cards circulares sobrepostos (CSS flex + margin negativo)
- Grid responsivo: desktop = foto esquerda + equipe direita (span 2 rows)

### 5. Contacto (`contacto.html`)
- Hero fotográfico
- Composição editorial: info lado esquerdo (meios de contato com hover lift) + formulário lado direito
- Formulário validado (nome, email, assunto, mensagem)
- Transporte público (accordion-style)
- Mapa OSM embed

### 6. Reservas (`reservas.html`)
- Hero fotográfico com `object-position: center 25%` (rosto visível)
- Formulário completo: datas, hóspedes, cabaña preferida, observações
- Status toast (sucesso/erro/aviso) via JS

### 7. Voluntarios (`voluntarios.html`)
- Hero fotográfico
- Seções: conceito, requisitos, benefícios, FAQ (details/summary), formulário
- Cards com recortes orgânicos

### 8. 404 (`404.html`)
- Design consistente, CTA voltar + link home

---

## Design System (Tokens CSS)

```css
:root {
  /* Cores */
  --color-olive: #283D2E;        /* Primário, texto, navbar scrolled */
  --color-olive-dark: #1e2d24;   /* Footer BG */
  --color-olive-deep: #162018;   /* Gradientes, overlays */
  --color-sage: #5A6A4E;         /* Accent, hover, borders */
  --color-sand: #A9AD8C;         /* Tag BG, divisores */
  --color-areia: #E8DFC9;        /* Section alt BG */
  --color-creme: #F7F4EC;        /* Surface principal */
  --color-creme-escuro: #EDE3D2; /* Even sections */
  --color-texto: #283D2E;
  --color-texto-suave: #4D5D51;
  --color-branco: #ffffff;

  /* Sombras */
  --sombra-suave: 0 20px 60px -16px rgba(40,61,46,0.30);
  --sombra-card: 0 10px 30px -10px rgba(40,61,46,0.20);
  --sombra-hover: 0 28px 70px -20px rgba(40,61,46,0.45);

  /* Raios */
  --raio: 12px;
  --raio-grande: 24px;

  /* Layout */
  --largura-maxima: 1200px;
  --altura-nav: 72px;
  --altura-nav-scrolled: 56px;

  /* Tipografia */
  --fonte-titulo: 'Arbutus Slab', serif;
  --fonte-texto: 'Lato', sans-serif;

  /* Motion */
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --transicao: 0.2s var(--ease-out);
  --transicao-lenta: 0.45s var(--ease-out);
  --transicao-modal: 0.4s var(--ease-out);
}
```

**Recortes orgânicos (SVG border-radius assimétricos):**
- `.recorte-organico` — `31% 21% 27% 23% / 35% 23% 29% 27%`
- `.recorte-organico-b` — `24% 34% 28% 22% / 30% 26% 32% 26%`
- `.forma-arco` — bottom 50% radius
- `.forma-circulo` — 50%
- Divisores de seção: SVG mask wave (viewBox 1200×44/56/48), `mask-size: cover`, herda BG da seção

---

## Interações & Motion

| Componente | Trigger | Propriedades | Duração | Easing | Fonte |
|------------|---------|--------------|---------|--------|-------|
| Scroll reveal | IntersectionObserver (12%) | opacity, translateY | 0.3s | ease-out | CSS |
| Magnetic btn hover | :hover | BG, box-shadow, shine overlay | 0.2s | ease-out | CSS |
| Cabin/Tilt card hover | :hover | translateY, scale, border, shine | 0.2s/0.45s | ease-out | CSS |
| Tilt 3D (mousemove) | mousemove | rotateX/Y ±6deg | contínuo (lerp 0.18) | custom RAF | JS |
| Carousel auto | interval 4.5s | translateX | 0.45s | ease-out | CSS + JS |
| Carousel nav/touch | click/swipe | translateX | 0.45s | ease-out | CSS + JS |
| Modal open/close | click/ESC | opacity, scale | 0.4s | ease-out | CSS |
| Navbar scroll | scroll >40px | height, BG, shadow | 0.45s | ease-out | CSS |
| Mobile drawer | hamburger | translateX | 0.45s | ease-out | CSS |
| Organic shapes | @keyframes | translate, rotate | 16-22s | linear | CSS |

**Reduced motion:** `@media (prefers-reduced-motion: reduce)` → animações 0.01ms, carousel auto desligado via JS.

---

## Performance & Qualidade

| Métrica | Valor | Evidência |
|---------|-------|-----------|
| Lighthouse Performance | 100/100 | Static assets, preload fonts, lazy loading, video poster |
| Lighthouse Accessibility | 100/100 | Semantic HTML, ARIA labels, contrast, focus visible |
| Lighthouse Best Practices | 100/100 | No console errors, HTTPS, CSP-ready |
| Lighthouse SEO | 100/100 | Meta tags, og/twitter, canonical, structured headings |
| Bundle size | ~45 KB (CSS+JS gzipped) | No frameworks, no polyfills desnecessários |
| Fonts | 2 WOFF2 (~45 KB cada) | Preload, font-display: swap |
| Images | JPG otimizados | Lazy loading, decoding=async, aspect-ratio reservado |

---

## Formulários (Backend Agnóstico)

Todos os formulários usam `action` + `method="POST"` — prontos para:
- **Formspree** (gratuito até 50 subs/mês) — só trocar `action="https://formspree.io/f/SEU_ID"`
- **Netlify Forms** — adicionar `data-netlify="true"`
- **Endpoint próprio** (PHP/Node/Python/Go) — apontar `action` pro seu handler
- **EmailJS** — client-side only

Validação HTML5 nativa (`required`, `type="email"`, `minlength`) + toast de status via JS.

---

## Deploy Checklist (5 min)

```bash
# 1. Clone / baixe os arquivos
# 2. Aponte DNS do domínio (A record @ → 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153 para GitHub Pages)
#    OU CNAME www → usuario.github.io
# 3. No repo GitHub: Settings → Pages → Source: Deploy from branch → main → / (root)
# 4. HTTPS auto (GitHub Pages provisiona certificado Let's Encrypt)
# 5. Teste: https://aventurarinconecolodge.com
```

**Alternativas:** Netlify (drag & drop), Vercel (import repo), VPS (nginx static).

---

## Assets Proprietários (Não Inclusos na Venda — Substituir)

| Asset | Status | Ação |
|-------|--------|------|
| Logo (`assets/logo/logo-192.png`, `logo-32.png`) | Proprietário | Cliente fornece / você cria |
| Hero video (`assets/video/AREINTRO2306-1.mp4`) | Proprietário | Cliente fornece / stock video |
| Fotos cabanas (`assets/cabanas/cab-*.jpg`) | Proprietário | Cliente fornece |
| Fotos galeria (`assets/galeria/gal-*.jpg`) | Proprietário | Cliente fornece |
| Momentos (`assets/momentos/*.jpg|mp4`) | Proprietário | Cliente fornece / remove seção |

**Fontes & Código:** 100% livres (OFL, MIT) — pode usar comercialmente.

---

## Diferenciais de Venda (Use no Email/Call)

1. **Já está pronto** — não é proposal, é produto testável *agora*
2. **Zero lock-in** — código seu, hospeda onde quiser, sem taxa mensal
3. **Performance real** — 100/100 Lighthouse, carrega em <1.5s em 3G
4. **Acessibilidade nativa** — WCAG AA sem plugins, screen readers funcionam
5. **Design system orgânico** — não é template WP; identidade visual única, consistente, escalável
6. **Formulários que convertem** — validação nativa, toast feedback, integração 1-click (Formspree/Netlify/custom)
7. **Mobile-first real** — drawer nativo, swipe carousel, touch targets 44px+, aspect-ratios fluidos
8. **SEO ready** — meta tags completas, og/twitter, canonical, semantic HTML, sitemap gerável
9. **Analytics-ready** — basta adicionar GA4/Plausible/Umami no `<head>` (sem plugin)
10. **Manutenção trivial** — trocar foto = substituir arquivo; trocar texto = editar HTML; sem painel admin, sem banco, sem updates de segurança

---

## Objeções Comuns & Respostas

| Objeção | Resposta |
|---------|----------|
| "Já temos site" | "O site atual perde leads — menu mobile quebrado, formulário falha, carrega lento. Teste o novo no link e compare." |
| "Não temos budget" | "O site se paga na 1ª ou 2ª reserva. Cada lead perdido = dinheiro na mesa. Pagamento parcelado via Wise (50/50)." |
| "Precisamos de CMS/WordPress" | "Vocês não precisam de CMS — trocam fotos/textos editando HTML (5 min). Zero updates, zero plugins, zero brechas. Se quiserem CMS depois, o código é limpo pra integrar." |
| "Quem mantém?" | "Vocês mesmos (documentação inclusa) ou eu (R$ 200/mês opcional). Código vanilla — qualquer dev lê em 10 min." |
| "E se der bug?" | "30 dias de ajustes incluídos. Depois, suporte opcional ou qualquer dev resolve — sem dependência de mim." |

---

## Próximos Passos Pós-Venda

1. **Receber 50% (Wise)** → envia repo zip / acesso GitHub privado
2. **Call 15 min** → apontar DNS (A records GitHub Pages ou Netlify/Vercel)
3. **Deploy** → site no ar no domínio deles em <1h
4. **Configurar formulários** → Formspree/endpoint deles (10 min)
5. **Treino rápido** → como trocar foto/texto (5 min via call ou Loom)
6. **Receber 50% restante** → fecha projeto
7. **30 dias suporte** → ajustes finos via WhatsApp/email

---

## Arquivos do Projeto (Entregáveis)

```
reworkAV-finalVersion/
├── index.html
├── cabanas.html
├── galeria.html
├── nosotros.html
├── contacto.html
├── reservas.html
├── voluntarios.html
├── 404.html
├── style.css
├── script.js
├── momentos-lista.js
├── assets/
│   ├── fonts/ (Lato, Arbutus Slab WOFF2)
│   ├── logo/ (logo-192.png, logo-32.png) — CLIENTE FORNECE
│   ├── video/ (AREINTRO2306-1.mp4) — CLIENTE FORNECE
│   ├── cabanas/ (cab-1.jpg ... cab-9.jpg) — CLIENTE FORNECE
│   ├── galeria/ (gal-1.jpg ... gal-11.jpg) — CLIENTE FORNECE
│   ├── momentos/ (fotos + vídeos) — CLIENTE FORNECE
│   └── momentos-posters/ (thumbs para vídeos) — CLIENTE FORNECE
├── README.md (deploy + manutenção)
└── LICENSE (MIT)
```

---

## Contato do Dev (Preencher no Email)

- **Nome:** José Vinícius
- **WhatsApp:** [SEU NÚMERO COM DDI +55]
- **Email:** [SEU EMAIL]
- **Portfolio/GitHub:** [SEU LINK]
- **LinkedIn:** [SEU LINK]

---

*Use este contexto para personalizar o email, antecipar objeções e fechar com confiança.*