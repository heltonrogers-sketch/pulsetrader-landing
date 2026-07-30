# PulseTrader AI — Landing Page

Landing page premium para o PulseTrader AI, construída em **Next.js 14 (App Router)** + **Tailwind CSS**, em TypeScript.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```
app/
  layout.tsx       -> fontes (Space Grotesk, Inter, IBM Plex Mono) e metadata
  page.tsx          -> monta todas as seções
  globals.css        -> tokens de base, foco visível, reduced-motion
components/
  Header.tsx          -> navegação fixa
  Hero.tsx            -> headline + CTAs + elemento de assinatura
  PulseLine.tsx        -> SVG assinatura: ruído -> heartbeat -> candles em alta
  ProblemSection.tsx
  SolutionSection.tsx
  ScoreSection.tsx      -> card estilo terminal com o exemplo WDO
  RiskSection.tsx        -> mockup de calculadora de risco
  JournalSection.tsx      -> curva de capital + métricas
  BenefitsSection.tsx
  PricingSection.tsx
  TestimonialSection.tsx
  FinalCta.tsx
  Footer.tsx
  Reveal.tsx            -> wrapper de scroll-reveal (IntersectionObserver)
```

## Identidade visual

- **Paleta**: fundo quase-preto azulado (`#0A0E14`), superfícies (`#0F1620` / `#131C28`), accent principal teal/sinal (`#2BE0C3`), âmbar para atenção/risco (`#FFB020`), vermelho para stop (`#FF5C5C`).
- **Tipografia**: Space Grotesk (display), Inter (corpo), IBM Plex Mono (dados, tickers, scores — como em um terminal de trading real).
- **Elemento de assinatura**: uma linha de "pulso" (heartbeat) que atravessa o hero e se resolve em um gráfico de candles em tendência de alta — a metáfora central da marca ("Pulse") e da mensagem "o mercado gera ruído, nós entregamos clareza".
- Foco de teclado visível, `prefers-reduced-motion` respeitado, layout responsivo mobile-first.

## Customização de conteúdo

Todo o copy fornecido está mapeado 1:1 nos componentes de `components/`. Preços, métricas de exemplo (WDO) e depoimento estão como constantes no topo de cada arquivo — fáceis de editar sem tocar no JSX.
