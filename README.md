# dev-portifolio

Portfólio de desenvolvedor de **Guilherme Dugonski** — simples, espacial e em pixel art, animado com [GSAP](https://gsap.com).

**Site:** https://dugonski.github.io/dev-portifolio/

## Seções

| Seção | O que acontece |
|-------|----------------|
| Hero | `olá, mundo!` digitado, astronauta e planeta em pixel art flutuando em passos |
| Sobre | Ficha de personagem (lvl, classe, barras de atributo) e caixa de diálogo estilo RPG digitada ao rolar |
| Inventário | Suas ferramentas dev como itens de jogo, com filtro animado (Flip) e descrição do item selecionado |
| Missões | Projetos como quests, com os ícones das linguagens usadas |
| Contato | Foguete que decola conforme a rolagem |

Extras: céu de estrelas pixelado em canvas com parallax por camadas, barra de XP que mostra o progresso da rolagem, movimentos "travados" em múltiplos de 4px para manter o visual 8-bit, `prefers-reduced-motion` e layout mobile.

## Stack

- HTML, CSS e JavaScript puros — sem etapa de build
- GSAP 3.13: `ScrollTrigger`, `ScrollToPlugin`, `TextPlugin`, `Flip` (em `assets/vendor/gsap`)
- Sprites em pixel art desenhados como mapas de caracteres e renderizados em SVG (`shape-rendering: crispEdges`)
- Fontes self-hosted: Pixelify Sans, Silkscreen e Space Grotesk (SIL Open Font License)

## Estrutura

```
index.html
assets/
  css/style.css
  fonts/
  js/
    sprites.js   # mapas de pixels + paletas de cada sprite
    pixel.js     # renderizador de sprites e céu pixelado
    main.js      # inventário, animações e rolagem
  vendor/gsap/
.github/workflows/deploy.yml
```

## Rodando localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Editando o conteúdo

- **Textos e projetos:** `index.html`
- **Ferramentas do inventário:** array `TOOLS` em `assets/js/main.js` (o `id` é o nome do sprite)
- **Sprites:** `assets/js/sprites.js` — cada caractere é um pixel, `.` é transparente e a `palette` define as cores
- **Cores:** variáveis em `:root` no topo de `assets/css/style.css`

## Deploy

O workflow `.github/workflows/deploy.yml` publica o site no GitHub Pages a cada push na `main`.
Na primeira vez, ative em **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Convenções

**Branches** — `tipo/descricao-curta`:

- `feat/` nova funcionalidade
- `fix/` correção
- `style/` ajustes visuais
- `refactor/` refatoração
- `docs/` documentação
- `ci/` integração e deploy
- `chore/` manutenção

**Commits** — [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

```
feat(missions): add horizontal scroll project gallery
fix(hero): prevent title overflow on small screens
```

Cada branch é integrada à `main` com merge `--no-ff`, preservando o histórico das features.
