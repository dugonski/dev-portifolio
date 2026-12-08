# dev-portifolio

Portfólio de desenvolvedor de **Guilherme Dugonski** — a jornada do código, do terminal ao deploy, animada com [GSAP](https://gsap.com).

**Site:** https://dugonski.github.io/dev-portifolio/

> 🚧 Em reconstrução: por enquanto existe só a primeira tela.

## Telas

| Tela | O que acontece |
|------|----------------|
| Terminal | Um terminal azul-escuro digita `git clone` (com barra de progresso), `npm run intro`, limpa a tela e escreve o nome em destaque, seguido de uma ficha no estilo neofetch. Barra de status estilo tmux com relógio. `Esc` pula a animação. |

## Stack

- HTML, CSS e JavaScript puros — sem etapa de build
- GSAP 3.13 (em `assets/vendor/gsap`)
- Fonte self-hosted: JetBrains Mono (SIL Open Font License)

## Estrutura

```
index.html
assets/
  css/style.css
  fonts/
  js/main.js       # roteiro do terminal
  vendor/gsap/
.github/workflows/deploy.yml
```

## Rodando localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Editando o conteúdo

- **Informações do terminal:** objeto `PROFILE` no topo de `assets/js/main.js`
- **Roteiro de comandos:** função `run()` em `assets/js/main.js`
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
feat(projects): add spotlight project gallery
fix(hero): prevent title overflow on small screens
```

Cada branch é integrada à `main` com merge `--no-ff`, preservando o histórico das features.
