# CANERUSH brand website

A responsive concept website for CANERUSH, a sugarcane juice brand. Built as a SunPar Technologies portfolio showcase.

## Stack
- Next.js 15, React 19, TypeScript
- GSAP and ScrollTrigger for scroll-linked motion
- Lenis for smooth scrolling
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```

Production: `npm run build`, then `npm start`. Type check: `npm run lint`.

## Pages
| Route | Content |
| --- | --- |
| `/` | Hero, scroll-told bottle story, routes into the site |
| `/story` | Why the brand exists, beliefs, the name, current status |
| `/sugarcane` | The plant, how it grows, juice names around the world, bagasse |
| `/process` | Six steps from stalk to seal, with what is still to be confirmed |
| `/bottle` | Bottle design, ways to serve, working specification |
| `/flavours` | The Original, plus Ginger and Lime concepts |
| `/faq` | Questions and answers |
| `/contact` | Contact details and a form that opens the visitor's email app |

## Where things live
- `lib/content.ts`: flavours, process steps and FAQs. `lib/site.ts`: navigation, email, site URL, bottle colours.
- `components/BottleStory.tsx`: the scroll-told bottle sequence on the home page.
- `components/PageMotion.tsx`: motion for every page, through `data-reveal`, `data-parallax`, `data-grow` and `data-fill` attributes.
- `components/SmoothScroll.tsx`: Lenis, stepped by GSAP's ticker.

## Motion rules
- Give each element's transform one owner: CSS or GSAP, never both. Use a wrapper if you need two movements.
- Animate only `transform` and `opacity`. Avoid animating `filter` and shadows.
- First-screen entrances are CSS, so they don't wait for JavaScript.
- Visitors who prefer reduced motion get a static layout with all content visible.

## Concept disclaimer
This is a visual brand concept. Formulation, pressing method, added-sugar claims, sourcing, FSSAI licensing, shelf life, manufacturing and distribution must be confirmed before being presented as fact. Replace the contact email with an approved CANERUSH address, and add social links once official profiles exist.
