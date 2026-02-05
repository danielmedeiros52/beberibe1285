# Redesign Completo - Podcast Beberibe 1285

**Data:** 2026-02-04
**Status:** Aprovado para implementação

---

## Visão Geral

Redesign completo do site do Podcast Beberibe 1285 com:
- Suporte a **Dark Mode e Light Mode**
- **Regra de ouro:** Vermelho nunca toca preto diretamente (sempre branco como separador)
- Elementos visuais inspirados na **Cobra Coral** (mascote do Santa Cruz FC)
- Referências culturais de **Pernambuco** e história do **Santa Cruz FC**
- Área de destaque para **patrocinadores** integrada de forma natural

**Referência:** Site oficial https://beberibe1285.com.br/

---

## 1. Sistema de Cores

### Paleta Principal (Tricolor)

| Cor | Hex | Uso |
|-----|-----|-----|
| Vermelho Coral | `#e31c3d` | Destaques, CTAs, acentos |
| Branco | `#ffffff` | Separador obrigatório, fundos light |
| Off-white | `#f5f5f5` / `#f8f9fa` | Fundos secundários light |
| Preto | `#1a1a1a` | Texto dark, fundos dark |
| Cinza escuro | `#2d2d2d` / `#121212` | Cards dark mode |

### Regra de Separação (Cobra Coral)

```
ERRADO:  [VERMELHO][PRETO]
CERTO:   [VERMELHO][BRANCO][PRETO]
```

O branco SEMPRE separa vermelho e preto, inspirado no padrão natural da cobra coral.

### Light Mode

- Fundo: `#ffffff` / `#f8f9fa`
- Cards: Branco com `box-shadow` suave
- Texto: `#1a1a1a`
- Destaques: `#e31c3d`
- Separadores: `#e0e0e0`

### Dark Mode

- Fundo: `#121212` (não preto puro)
- Cards: `#1e1e1e` com borda sutil
- Texto: `#ffffff`
- Destaques: `#e31c3d`
- Separadores: `#333333` ou `rgba(255,255,255,0.1)`

### Cores de Patrocinadores

Cada patrocinador tem sua cor usada em bordas/acentos:
- **Bet da Sorte:** Azul escuro `#1a237e`
- *(outros conforme necessário)*

---

## 2. Elementos Visuais e Identidade

### Padrão Cobra Coral

- **Divisores de seção:** Linhas onduladas com padrão vermelho-branco-preto
- **Bordas decorativas:** Padrão de "escamas" sutis em backgrounds
- **Hover effects:** Animação ondulada suave
- **Loading states:** Animação serpentina

### Elementos de Pernambuco

- **Formas orgânicas:** Curvas que remetem ao Rio Capibaribe/Beberibe
- **Texturas sutis:** Padrões geométricos inspirados em arte popular nordestina
- **Tipografia:** Fontes com personalidade mas legíveis

### Elementos do Santa Cruz FC

- Escudo integrado no header
- Slogan "Tricolor, sua casa é aqui!" em destaque
- Números históricos apresentados com orgulho

### Micro-interações

- Botões: hover com scale + brilho
- Cards: elevação no hover
- Tema: transição suave dark/light
- Scroll reveal nas seções

---

## 3. Componentes Base

### Header (Fixo)

```
[Logo Beberibe 1285] [Home|Episódios|Loja|Sobre|Parceiros] [🌙/☀️] [🛒]
```

- Logo à esquerda
- Menu central
- Toggle tema + carrinho à direita
- Mobile: menu hambúrguer com animação ondulada

### Footer

```
┌─────────────────────────────────────────────────────────────┐
│ ═══ Divisor padrão cobra coral (vermelho-branco-preto) ═══  │
├─────────────────────────────────────────────────────────────┤
│ Logo+Slogan │ Links Rápidos │ Redes Sociais │ Newsletter    │
├─────────────────────────────────────────────────────────────┤
│                    Logos Patrocinadores                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Estrutura das Páginas

### Home

1. **Hero** - Slogan, imagem/vídeo fundo, CTAs (YouTube, Spotify)
2. **Próximo Jogo/Tabela** - Widget do campeonato
3. **Destaque Patrocinador** - "Apresentado por [Parceiro]" + última live embedded
4. **Últimos Episódios** - Grid 3 cards + "Ver todos"
5. **Nossa História** - Resumo + stats (705+ eps, 100+ membros)
6. **Faça Parte** - Stats redes sociais com links
7. **Loja Preview** - 3-4 produtos destaque
8. **Blog/Artigos** - Últimos 3 posts
9. **Apoie o Podcast** - PIX + "Seja Membro" YouTube
10. **Parceiros** - Logos com hover

### Episódios

- Filtros: busca + filtro por plataforma
- Cards horizontais: thumbnail, título, data, duração
- Modal/expand com embed ao clicar
- Paginação ou infinite scroll

### Loja

- Sidebar categorias (desktop) / dropdown (mobile)
- Grid produtos com badges (Novo/Desconto)
- Hover: zoom + botão adicionar
- Carrinho: sidebar deslizante

### Sobre

- Hero com foto/arte + slogan
- Timeline: história 2020 → hoje
- A Equipe: cards dos apresentadores
- Números: stats animados
- Onde Ouvir: ícones plataformas

### Parceiros (Nova)

- Card por parceiro: logo, descrição, cor como borda
- Conteúdo relacionado: embed de live/vídeo em parceria
- CTA: link para site do parceiro
- "Seja um parceiro": formulário/contato

---

## 5. Responsividade

### Breakpoints

| Dispositivo | Largura | Layout |
|-------------|---------|--------|
| Desktop | 1200px+ | Completo, sidebars visíveis |
| Tablet | 768px - 1199px | Grid 2 colunas |
| Mobile | < 768px | 1 coluna, menu hambúrguer |

### Mobile First

- Header compacto com hambúrguer
- Cards em lista vertical
- Filtros em dropdown/modal
- Botões min 44px área de toque
- Embeds responsivos 16:9

---

## 6. Acessibilidade

- Contraste WCAG AA em ambos os temas
- Focus states visíveis (outline vermelho + offset branco)
- Alt text em imagens
- Navegação por teclado
- `prefers-reduced-motion` respeitado

---

## 7. Performance

- Lazy loading (imagens, embeds)
- Skeleton loaders
- CSS variables para transição de tema sem flash

---

## 8. Arquivos a Modificar/Criar

### Modificar

- `src/index.css` - Sistema de cores e CSS variables
- `src/App.jsx` - Context do tema + toggle
- `src/App.css` - Layout base
- `src/components/Header.jsx` + `.css`
- `src/components/Footer.jsx` + `.css`
- `src/components/EpisodeCard.jsx` + `.css`
- `src/components/ProductCard.jsx` + `.css`
- `src/pages/Home.jsx` + `.css`
- `src/pages/Episodes.jsx` + `.css`
- `src/pages/Shop.jsx` + `.css`
- `src/pages/About.jsx` + `.css`

### Criar

- `src/context/ThemeContext.jsx` - Gerenciamento dark/light mode
- `src/components/ThemeToggle.jsx` + `.css`
- `src/components/SponsorHighlight.jsx` + `.css`
- `src/components/CoralDivider.jsx` + `.css` - Divisor padrão cobra coral
- `src/components/MatchWidget.jsx` + `.css` - Próximo jogo/tabela
- `src/components/BlogCard.jsx` + `.css`
- `src/pages/Partners.jsx` + `.css` - Página de parceiros
- `src/data/partners.js` - Dados dos patrocinadores
- `src/data/blog.js` - Dados dos artigos

---

## Próximos Passos

1. Criar plano de implementação detalhado
2. Configurar git worktree para desenvolvimento isolado
3. Implementar em fases:
   - Fase 1: Sistema de cores + ThemeContext
   - Fase 2: Componentes base (Header, Footer, Dividers)
   - Fase 3: Home page
   - Fase 4: Páginas internas
   - Fase 5: Testes e ajustes finais
