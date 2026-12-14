# UI design review (ui-design-review skill)

Scope: every page in Arabic and English, desktop 1440 and phone, production build, reduced-motion screenshots.

## First impression (before)

Credible and tidy, but it reads as a printed document: pale page heads, list rows, hairlines and a lot of white.
Photography, the strongest asset, sat small inside rows. Score 6/10.

## Scores (0–10)

| Dimension | Before | After | Notes |
|---|---|---|---|
| Visual hierarchy | 6 | 8 | Cover heads and image-led cards give each page one clear focal point. |
| Typography | 8 | 8 | Readex scale is sound; unchanged. |
| Color | 6 | 8 | Navy now carries the page heads and the method band, so the palette has rhythm (dark / white / wash). |
| Spacing | 7 | 7 | Unchanged system; denser home sections. |
| Consistency | 8 | 8 | New parts reuse the level mark, the thick-and-thin band and the bolt crop. |
| Imagery | 5 | 8 | Generated covers now lead (page heads, project cards, division tiles); real site photos stay in the body. |
| Layout & grid | 6 | 8 | Bento projects grid and 3×2 division tiles replace flat lists. |
| Components | 7 | 8 | Cards with hover states, a running chains band, key figures. |
| Branding | 7 | 8 | Drawing-sheet grid in heads ties back to the "Section A–A" idea. |
| Modern standards | 5 | 8 | Static feel addressed here and by the animation pass that follows. |

## Sections replaced

- **Inner page head** (all inner pages): pale blue block → navy band with a drawing-sheet grid, a cover photograph fading into the navy, and the logo's thick-and-thin line as its base.
- **Service page photos**: the generated cover moved to the head; the body now shows three real site photos.
- **Project page**: the 21:9 photo under the head became the head's cover.
- **Home, delivered projects**: three schedule rows → one lead cover card and two stacked cards.
- **Home, restaurant chains**: grey callout → navy band with the ten names running past (paused on hover, static with reduced motion; screen readers get the plain list).
- **Home, delivery method**: moved onto navy with large step numbers.
- **Home, divisions**: six list rows → six cover tiles with glyph, number and hover lift.
- **Home, map**: key figures (16 cities, 5 regions, 10 chains, 6 divisions) derived from the content files.

## Handed to the animation pass

Hooks are in the markup as `data-anim` (`head`, `title`, `item`, `stagger`, `media`, `steps`, `figures`).
