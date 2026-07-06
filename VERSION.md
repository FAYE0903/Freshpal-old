# Fresh Pal — Version: M3 Design Spec Combined (结合M3设计规范版)

**Version ID:** `2.0.0-m3-en`  
**Saved:** 2026-07-06  
**Language:** English (full UI)  
**Design system:** Material Design 3 (`Material3_Master_Rules.md`)

---

## What this version is

This snapshot combines the **Fresh Pal Phase 1–6 product architecture** with **Material Design 3** tokens, typography, navigation, and components. It is the English-language reference build for demos and further development.

| Layer | Description |
|-------|-------------|
| **Product** | `Fresh_Pal_PRD.md` — Phase loop (1–6), Phase 4/5 cooking deep-dive |
| **Visual** | M3 light scheme, Roboto, `--md-sys-*` tokens, 80dp navigation bar |
| **Locale** | All in-app copy in English |

---

## Key UI surfaces

### Home (M3 Dashboard)
- Welcome header + household size
- **FridgeStatusBar** — Phase 3 smart inventory strip
- **Start Cooking Today** — primary filled button → Phase 4/5 cooking flow
- **Quick Access** — Phase 1 / 2 / 6 entry cards

### Bottom navigation (M3, 3 destinations)
| Tab | Route | Phase |
|-----|-------|-------|
| Home | `/` | Dashboard |
| Inventory | `/inventory` | Phase 3 |
| Analytics | `/analytics` | Phase 6 |

### Secondary routes (no bottom-nav tab)
- `/planner` — Phase 1 placeholder
- `/grocery` — Phase 2 placeholder
- `/cooking/:recipeId` — Phase 5 immersive mode (full screen)
- `/scan`, `/recipes`, `/shopping` — MVP utility flows

---

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
```

---

## Related docs

- `Fresh_Pal_PRD.md` — full phase requirements
- `Material3_Master_Rules.md` — M3 token & component reference
- `需求文档.md` — original Chinese MVP PRD (historical)

---

## Changelog from MVP prototype

| Area | MVP prototype | This version (M3 combined) |
|------|---------------|---------------------------|
| Language | Chinese | **English** |
| Home | Scan / shopping cards | M3 dashboard + phase grid |
| Nav | 5-tab green bar | **3-tab M3 navigation bar** |
| Colors | `fresh-*` green palette | **`--md-sys-color-*` M3 tokens** |
| Typography | DM Sans / mixed | **Roboto + M3 type scale** |
