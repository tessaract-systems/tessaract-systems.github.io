# Image prompts for tessaractsystems.com

Paste each prompt into your image generator. Save the result under the filename given and tell me; I will wire the images into the pages. None of the pages reference these yet, so the site works without them.

## Shared style (prepend to every prompt)

> Clean editorial vector illustration, flat geometric shapes with subtle soft depth, a single diamond/rhombus motif as the recurring element, generous negative space. Palette only: coral red #DB5461, deep slate #2A373D, ink #1E292E, pale blue mist #E3F2FD, off-white #FAFAFA, graphite grey #686963. No gradients outside the palette, no neon, no stock-photo look. No text, letters, numbers, logos or watermarks anywhere in the image. No human faces. Crisp edges, works on a light background.

**Negative prompt (if your tool has one):** text, letters, watermark, logo, photo-realistic people, faces, purple, neon, 3D render, clutter, busy background.

**Formats:** export PNG or WebP at 2x. Hero 1600x1000. Cards 1200x800. Icons 512x512 on transparent background. Social 1200x630.

## 1. Homepage hero
File: `images/hero-home.png`, 1600x1000, subject sits right, left third empty for headline.
Prompt: An abstract isometric stack of translucent layers (data), with a glowing coral diamond rising through them and thin connecting lines branching to small diamond nodes (AI agents). Slate and mist layers, coral accent only on the diamond.

## 2. Service category illustrations (7), 1200x800
- `images/svc-ai.png`: a diamond-shaped core with orbiting smaller diamonds linked by fine lines, suggesting cooperating agents; one node highlighted coral.
- `images/svc-data.png`: stacked horizontal slabs forming a platform, pipes of thin lines flowing in from the left and merging into one clean line on the right.
- `images/svc-software.png`: interlocking rectangular modules snapping together around a central diamond, blueprint feel, slate and mist.
- `images/svc-mobile.png`: two abstract rounded phone silhouettes at different angles with floating interface blocks and one coral diamond button, no screen text.
- `images/svc-security.png`: a geometric shield made of diamond facets with a small keyhole-shaped gap, scan lines crossing it, coral accent on one facet.
- `images/svc-emerging.png`: a chain of linked diamond blocks (ledger) on one side and a small circuit board with sensor dots on the other, joined by a thin line.
- `images/svc-design.png`: an abstract wireframe layout being refined: grid, baseline guides, a cursor shape, and one finished coral component.

## 3. Industry tiles (8), icons 512x512 transparent
One simple line-and-fill icon each in slate with a single coral diamond accent: fintech (coin and chart bars), retail (shopping bag), logistics (truck and route), manufacturing (gear and conveyor), energy (bolt and turbine), real estate (building outline), education (open book), travel (aeroplane and path).
Files: `images/ind-fintech.png`, `ind-retail`, `ind-logistics`, `ind-manufacturing`, `ind-energy`, `ind-realestate`, `ind-education`, `ind-travel`.

## 4. Hire role cards (12), 800x600
Abstract workstation scenes without people: a desk with a dual-monitor silhouette showing coloured blocks (no text), tailored per role by what is on the screens: data pipeline nodes (data engineers), neural-network diamonds (AI/ML), chat bubbles around a core (LLM), code brackets as shapes (Python/Node/Java/.NET), component boxes (React), cloud and container shapes (cloud/DevOps), mobile frames (mobile), shield (security).
Files: `images/role-<slug>.png` using the slugs under /hire/.

## 5. Section banners
- `images/banner-process.png` (1600x500): three diamonds connected left to right, growing in size, coral on the last.
- `images/banner-cta.png` (1600x500): wide slate field with a field of small diamonds fading out to the right.
- `images/banner-contact.png` (1200x900): an open envelope releasing a few diamond shapes, minimal.

## 6. Blog covers, 1200x630 (one per article)
- `blog-what-ai-shopping-agents-read.png`: a product card shape feeding rows of structured fields into a chat-agent diamond.
- `blog-staff-augmentation-vs-project-outsourcing.png`: three different bridge shapes between two blocks.
- `blog-hire-or-outsource-checklist.png`: a clipboard-like panel with tick marks as diamonds, no text.
- `blog-why-dashboards-disagree-semantic-layer.png`: three mismatched bar charts converging into one aligned chart.
- `blog-rag-vs-fine-tuning.png`: split composition, a library of documents on one side and a model being tuned with dials on the other.
- `blog-penetration-test-vs-vulnerability-assessment.png`: a magnifier scanning a wall on one side, a probing arrow breaking through on the other.

## 7. Social share image
`images/og-default.png`, 1200x630: slate background, large coral diamond left, soft mist diamond outline right, empty area for the logo. I add the logo and title text myself, so keep it text-free.

## Rules
- Do not generate client logos, awards, certification badges or testimonial portraits. We have no verified ones, and fake ones would be fabricated proof.
- Do not generate team photos. Real team photos are used instead.

## 8. Homepage hero background (optional, replaces the CSS pattern)
File: `images/hero-bg.jpg`, 1920x900, dark. Prompt: dark slate #2A373D background with a faint field of thin diamond outlines receding into depth, a soft pool of light at the top centre, a few coral #DB5461 diamond nodes joined by hairlines. Keep the centre calm and low-contrast so white headline text stays readable. No text, no people.
