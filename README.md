# dev-portifolio

Portfólio de desenvolvedor de **Guilherme Dugonski** — elegante, espacial e animado com [GSAP](https://gsap.com).

**Site:** https://dugonski.github.io/dev-portifolio/

## Seções

| Seção | O que acontece |
|-------|----------------|
| Loader | Nome revelado com contador de 0 a 100% |
| Hero | Três cenas fixadas e trocadas pela rolagem (apresentação com card de código, stack orbitando, o que eu entrego) em volta de um buraco negro em canvas |
| Sobre | Título revelado por linha (SplitText), texto digitado e contadores |
| Stack | Fileiras infinitas de tecnologias que aceleram com a velocidade da rolagem, com filtro por categoria |
| Trajetória | Linha do tempo de projetos e estudos com filtro animado (Flip) |
| Projetos | Projeto em destaque + cards que trocam o destaque |
| Contato | Cubo em wireframe girando com a rolagem |

Extras: nav que muda de cor conforme o tema da seção, `prefers-reduced-motion` e layout mobile.

## Stack

- HTML, CSS e JavaScript puros — sem etapa de build
- GSAP 3.13: `ScrollTrigger`, `ScrollToPlugin`, `SplitText`, `TextPlugin`, `Flip` (em `assets/vendor/gsap`)
- Ícones do [Simple Icons](https://simpleicons.org) (CC0)
- Fontes self-hosted: Cormorant Garamond, DM Sans e JetBrains Mono (SIL Open Font License)

## Estrutura

```
index.html
assets/
  css/style.css
  fonts/
  js/
    icons.js      # paths SVG dos ícones de tecnologias
    blackhole.js  # buraco negro animado em canvas
    main.js       # cenas, seções e rolagem
  vendor/gsap/
.github/workflows/deploy.yml
```

## Rodando localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Editando o conteúdo

- **Textos e trajetória:** `index.html`
- **Tecnologias e projetos:** objetos `TECH` e `PROJECTS` no topo de `assets/js/main.js`
- **Cores:** variáveis em `:root` no topo de `assets/css/style.css` (ex.: troque `--accent` para mudar o acento)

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
feat(projects): add spotlight project gallery
fix(hero): prevent title overflow on small screens
```

Cada branch é integrada à `main` com merge `--no-ff`, preservando o histórico das features.
