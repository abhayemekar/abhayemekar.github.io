# Contrast

Every text and background pair in use on the v5 site, measured on 2026-12-22 from
computed styles in Chrome, on all six pages and the 404, with every tile, claim and
tool opened. WCAG AA asks for 4.5:1 for text this size.

**Lowest:** 5.04:1 in light, 5.52:1 in dark. Nothing fails.

## Light theme

| Ground | Text | Ratio | Smallest text |
|---|---|---|---|
| Paper `#ffffff` | `#06302a` | 14.34 | 15px |
| Paper `#ffffff` | `#3b5c55` | 7.37 | 13px |
| Paper `#ffffff` | `#b5124f` | 6.64 | 18px |
| Paper `#ffffff` | `#4c6a63` | 5.92 | 12.4px |
| Tint (quiet sections, decisions, a tile, a layer) `#e2f5e8` | `#06302a` | 12.61 | 15px |
| Tint (quiet sections, decisions, a tile, a layer) `#e2f5e8` | `#3b5c55` | 6.48 | 15px |
| Tint (quiet sections, decisions, a tile, a layer) `#e2f5e8` | `#b5124f` | 5.83 | 18px |
| Tint (quiet sections, decisions, a tile, a layer) `#e2f5e8` | `#4c6a63` | 5.20 | 12.4px |
| Mint (header, hero, footer, yDirect, Shipping) `#97e0b2` | `#06302a` | 9.30 | 15px |
| Mint (header, hero, footer, yDirect, Shipping) `#97e0b2` | `#2c4d46` | 6.03 | 15px |
| Pink (evidence wash, SearchScribe, Frontend) `#ffc6da` | `#06302a` | 9.80 | 13px |
| Pink (evidence wash, SearchScribe, Frontend) `#ffc6da` | `#3b5c55` | 5.04 | 12.4px |
| Leaf (Backend) `#5fc48b` | `#06302a` | 6.66 | 22px |
| Kokum (PyTurbo, AI and agents) `#b5124f` | `#ffffff` | 6.64 | 15px |
| Kokum (PyTurbo, AI and agents) `#b5124f` | `#ffe3ec` | 5.52 | 15px |
| Deep green (Check me, CandidLens, Data, inside the lens, filled buttons) `#06302a` | `#ffffff` | 14.34 | 18px |
| Deep green (Check me, CandidLens, Data, inside the lens, filled buttons) `#06302a` | `#dcf7e5` | 12.62 | 15px |
| Deep green (Check me, CandidLens, Data, inside the lens, filled buttons) `#06302a` | `#97e0b2` | 9.30 | 22px |
| Deep green (Check me, CandidLens, Data, inside the lens, filled buttons) `#06302a` | `#a8ccbc` | 8.22 | 15px |
| Lens pink (a trust step in a tile) `#ff9cc2` | `#06302a` | 7.37 | 15px |
| Pale mint (a filled button inside the lens) `#dcf7e5` | `#06302a` | 12.62 | 18px |

## Dark theme

| Ground | Text | Ratio | Smallest text |
|---|---|---|---|
| Page `#05211d` | `#dcf7e5` | 14.88 | 15px |
| Page `#05211d` | `#a8ccbc` | 9.69 | 13px |
| Page `#05211d` | `#ff9cc2` | 8.69 | 18px |
| Page `#05211d` | `#8db3a3` | 7.34 | 12.4px |
| Quiet sections, decisions `#082a25` | `#dcf7e5` | 13.51 | 18px |
| Quiet sections, decisions `#082a25` | `#a8ccbc` | 8.79 | 15px |
| Quiet sections, decisions `#082a25` | `#ff9cc2` | 7.88 | 18px |
| Quiet sections, decisions `#082a25` | `#8db3a3` | 6.66 | 12.4px |
| CandidLens, Data `#0b332c` | `#dcf7e5` | 12.12 | 15px |
| CandidLens, Data `#0b332c` | `#a8ccbc` | 7.89 | 15px |
| Header, hero, footer, Check me, ForecastGPT, ML `#0f4239` | `#dcf7e5` | 9.94 | 15px |
| Header, hero, footer, Check me, ForecastGPT, ML `#0f4239` | `#a8ccbc` | 6.47 | 15px |
| Wine (evidence wash, SearchScribe, Frontend) `#5b2a41` | `#dcf7e5` | 9.98 | 13px |
| Wine (evidence wash, SearchScribe, Frontend) `#5b2a41` | `#ffe9f1` | 9.81 | 15px |
| Wine (evidence wash, SearchScribe, Frontend) `#5b2a41` | `#ecc6d5` | 7.34 | 15px |
| Wine (evidence wash, SearchScribe, Frontend) `#5b2a41` | `#a8ccbc` | 6.49 | 12.4px |
| Leaf (Backend) `#1a6245` | `#dcf7e5` | 6.42 | 22px |
| Kokum (PyTurbo, AI and agents, a trust step) `#b5124f` | `#ffffff` | 6.64 | 15px |
| Kokum (PyTurbo, AI and agents, a trust step) `#b5124f` | `#ffe3ec` | 5.52 | 15px |
| Mint (yDirect, Shipping, inside the lens) `#97e0b2` | `#06302a` | 9.30 | 15px |
| Mint (yDirect, Shipping, inside the lens) `#97e0b2` | `#2c4d46` | 6.03 | 15px |
| Pale mint (filled buttons) `#dcf7e5` | `#05211d` | 14.88 | 18px |
| Deep green (a filled button inside the lens) `#06302a` | `#97e0b2` | 9.30 | 18px |

## Lines and marks

Non-text marks need 3:1.

| Mark | Ground | Ratio |
|---|---|---|
| Link underline, light `#cc1c5e` | paper `#ffffff` | 5.39 |
| Link underline, light `#cc1c5e` | mint `#97e0b2` | 3.50 |
| Link underline, light `#cc1c5e` | tint `#e2f5e8` | 4.74 |
| Link underline on the pink and mint tiles `#b5124f` | pink `#ffc6da` | 4.53 |
| Link underline on the pink and mint tiles `#b5124f` | mint `#97e0b2` | 4.30 |
| Link underline, dark `#ff9cc2` | page `#05211d` | 8.69 |
| Lens lines, light `#ff9cc2` | deep green `#06302a` | 7.37 |
| Lens lines, dark `#b5124f` | mint `#97e0b2` | 4.30 |

## Measuring it again

Run `v5contrast.mjs` (in the owner's harness folder, outside this repo) against
`npm run preview` after any colour change. It reads one pair wrongly: the outlined
button while the hero's inside is open. The script sees the hero's ground behind it,
but the open layer sits between them. The real pairs are `#dcf7e5` on `#06302a`,
12.62:1, in light, and `#06302a` on `#97e0b2`, 9.30:1, in dark.
