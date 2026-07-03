# Material Design 3 — Master Rules & Reference

> **Single source of truth** for Material Design 3 (MD3) tokens, theming, layout, navigation, and components.  
> Consolidated from: layout-and-responsive, component-catalog, color-system, typography-and-shape, theming-and-dynamic-color, navigation-patterns.

---

## Table of Contents

1. [Platform & Implementation Notes](#1-platform--implementation-notes)
2. [Google I/O 2026 — Expressive Update](#2-google-io-2026--expressive-update)
3. [Design Tokens](#3-design-tokens)
4. [Theming](#4-theming)
5. [Layout & Responsive Design](#5-layout--responsive-design)
6. [Navigation Patterns](#6-navigation-patterns)
7. [Component Catalog](#7-component-catalog)
8. [Audit Checklists](#8-audit-checklists)

---

## 1. Platform & Implementation Notes

| Platform | Primary API / Surface |
|----------|----------------------|
| **Jetpack Compose** | `androidx.compose.material3` — `MaterialTheme`, window size classes, adaptive scaffolds |
| **Flutter** | `ThemeData` + `ColorScheme`, `useMaterial3: true`; `dynamic_color` on Android 12+ |
| **Web** | CSS custom properties `--md-sys-*` + `@material/web` elements |

**Compose-first guidance:**
- Prefer **`calculateWindowSizeClass`** (`material3-window-size-class`) and **`androidx.compose.material3.adaptive`** over hand-rolled width checks.
- Use **`enableEdgeToEdge()`** + **`WindowInsets`** (`statusBarsPadding`, `navigationBarsPadding`, `imePadding`, `displayCutoutPadding`) + **`Scaffold`** `contentWindowInsets`.
- Foldables: **`WindowInfoTracker`**, **`FoldingFeature`**, Jetpack WindowManager APIs.

**Web caveat:** [Material Web is maintenance-only](https://m3.material.io/develop/web); M3 Expressive is **not** on Web. Use `@material/web` + CSS tokens as spec-aligned approximations.

**Token naming:**
- System: `--md-sys-{category}-{name}` (e.g. `--md-sys-color-primary`)
- Component: `--md-{component}-{element}-{property}` (e.g. `--md-filled-button-container-color`)

---

## 2. Google I/O 2026 — Expressive Update

Material's [I/O 2026 update](https://m3.material.io/blog/whats-new-at-io26):

| Area | Guidance |
|------|----------|
| **Layout** | Expressive scaffold across mobile, desktop, foldables, watches, XR. Prefer adaptive scaffolds + window size classes. |
| **Spacing** | 8dp spacing token scale for margins, padding, gaps. |
| **Components** | Refreshed **lists**, **menus**, **search**, **search app bars** — richer style, motion, flexible config. |
| **Typography** | 15 **emphasized** styles (higher weight) for active/selected/important states. |
| **Shape** | Extended corner scale + shape morphing on interaction (Compose primary). |
| **Motion** | Spring physics (`standard` vs `expressive`); Web uses easing/duration fallback. |
| **Watch** | Physics motion, arc text, edge-hugging containers — don't shrink phone layouts. |
| **XR** | Spatial panels, depth elevation — account for depth, comfort, panel placement. |

Verify expressive APIs against your active Material3 BOM. Compose is primary; web/CSS are approximations.

---

## 3. Design Tokens

### 3.1 Color System

#### Color Roles

MD3 defines 29+ semantic roles. **Compose:** `MaterialTheme.colorScheme`. **Web:** `--md-sys-color-{role}`.

**Accent (primary / secondary / tertiary — each has 4 roles):**

| Group | Roles | Usage |
|-------|-------|-------|
| Primary | primary, on-primary, primary-container, on-primary-container | FABs, high-emphasis buttons, active states |
| Secondary | secondary, on-secondary, secondary-container, on-secondary-container | Tonal buttons, filter chips, selection |
| Tertiary | tertiary, on-tertiary, tertiary-container, on-tertiary-container | Contrasting accents, input fields, badges |

**Error (static — unchanged by dynamic color):** error, on-error, error-container, on-error-container

**Surface:**

| Role | Purpose |
|------|---------|
| surface, on-surface, on-surface-variant | Page background and text hierarchy |
| surface-container-lowest → highest | 5-level nesting (navigation, panes) |
| surface-dim, surface-bright | Always dimmest/brightest regardless of theme flip |

**Inverse:** inverse-surface, inverse-on-surface, inverse-primary (snackbars, contrasting overlays)

**Outline:**
- `outline` — interactive boundaries, 3:1 contrast (text field borders). **Not for dividers.**
- `outline-variant` — decorative (dividers, card borders). **Not for interactive boundaries.**

**Fixed accent (same in light & dark — use cautiously):** primary-fixed, primary-fixed-dim, on-primary-fixed, on-primary-fixed-variant (+ secondary/tertiary equivalents)

#### Tonal Palette System

1. Choose **seed color** (hex)
2. Generate 5 palettes: Primary, Secondary, Tertiary, Neutral, Neutral-Variant
3. Tonal stops 0–100 (16 key stops: 0, 10, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90, 95, 98, 99, 100)
4. Map roles to tones per light/dark scheme

**Light scheme (key mappings):**

| Role | Palette | Tone |
|------|---------|------|
| Primary / On Primary / Primary Container / On Primary Container | Primary | 40 / 100 / 90 / 10 |
| Surface / On Surface | Neutral | 98 / 10 |
| Surface Container / Low / Lowest / High / Highest | Neutral | 94 / 96 / 100 / 92 / 90 |
| Outline / Outline Variant | Neutral-Variant | 50 / 80 |

**Dark scheme (key mappings):**

| Role | Palette | Tone |
|------|---------|------|
| Primary / On Primary / Primary Container / On Primary Container | Primary | 80 / 20 / 30 / 90 |
| Surface / On Surface | Neutral | 6 / 90 |
| Surface Container / Low / Lowest / High / Highest | Neutral | 12 / 10 / 4 / 17 / 22 |
| Outline / Outline Variant | Neutral-Variant | 60 / 30 |

#### Color Pairing Rules

**Never pair outside intended pairs** — breaks contrast under dynamic/high contrast modes.

| Container/Fill | Text/Icon |
|---------------|-----------|
| primary | on-primary |
| primary-container | on-primary-container |
| secondary / secondary-container | on-secondary / on-secondary-container |
| tertiary / tertiary-container | on-tertiary / on-tertiary-container |
| error / error-container | on-error / on-error-container |
| surface / surface-container-* | on-surface or on-surface-variant |
| inverse-surface | inverse-on-surface or inverse-primary |

#### Baseline Static Scheme

See Section 4.10 for full light/dark CSS token blocks (default seed `#6750A4`).

---

### 3.2 Typography

**Scale:** 15 baseline + 15 emphasized styles = 5 categories (Display, Headline, Title, Body, Label) × 3 sizes (Large, Medium, Small).

**Baseline (Roboto):**

| Style | Weight | Size (sp) | Line Height | Tracking |
|-------|--------|-----------|-------------|----------|
| Display Large | 400 | 57 | 64 | -0.25px |
| Display Medium | 400 | 45 | 52 | 0 |
| Display Small | 400 | 36 | 44 | 0 |
| Headline Large/Medium/Small | 400 | 32/28/24 | 40/36/32 | 0 |
| Title Large/Medium/Small | 400/500/500 | 22/16/14 | 28/24/20 | 0/0.15/0.1px |
| Body Large/Medium/Small | 400 | 16/14/12 | 24/20/16 | 0.5/0.25/0.4px |
| Label Large/Medium/Small | 500 | 14/12/11 | 20/16/16 | 0.1/0.5/0.5px |

**Emphasized:** Higher weight for selected/active/important content. Token: `emphasized.{style-name}`.

**Typeface roles:** Brand → Display & Headline. Plain → Title, Body, Label.

**Units:** Android `sp` 1:1; Web `rem` = sp/16 (16px root).

**Component mapping:**

| Component | Style |
|-----------|-------|
| Button label | Label Large |
| Card title / body | Title Medium / Body Medium |
| Top app bar title | Title Large |
| Navigation label | Label Medium |
| Dialog headline / body | Headline Small / Body Medium |
| Chip label | Label Large |
| Text field input / label | Body Large / Body Small (floating) |
| List headline / supporting | Body Large / Body Medium |
| Snackbar / Tooltip | Body Medium / Body Small |
| Tab label | Title Small |
| Badge count | Label Small |

**CSS token pattern:**

```css
--md-sys-typescale-body-large-font: 'Roboto', sans-serif;
--md-sys-typescale-body-large-weight: 400;
--md-sys-typescale-body-large-size: 1rem;
--md-sys-typescale-body-large-line-height: 1.5rem;
--md-sys-typescale-body-large-tracking: 0.03125rem;
```

---

### 3.3 Shape

| Token | Value | Default Components |
|-------|-------|-------------------|
| none | 0 | — |
| extra-small | 4dp | Snackbar |
| small | 8dp | Text fields, menus, chips |
| medium | 12dp | Cards |
| large | 16dp | FAB, extended FAB, nav drawer |
| large-increased | 20dp | Expressive |
| extra-large | 28dp | Dialogs, bottom/side sheets |
| extra-large-increased | 32dp | Expressive |
| extra-extra-large | 48dp | Expressive |
| full | 9999px | Buttons, badges, pills, sliders |

**Shape morphing (Expressive):** Press/selected/loading states morph shape. Compose-native; Web approximates with CSS `border-radius` transitions.

---

### 3.4 Elevation

MD3 uses **tonal surface color** for elevation, not shadows.

| Level | DP | Surface Role | At-Rest Components |
|-------|-----|-------------|-------------------|
| 0 | 0 | surface | Flat app bar, filled/outlined buttons & cards, chips, lists, nav rail, tabs |
| 1 | 1 | surface-container-low | Elevated cards/buttons/chips, modal sheets, modal nav drawer |
| 2 | 3 | surface-container | Scrolled app bar, menus, nav bar, tooltips, toolbar |
| 3 | 6 | surface-container-high | FAB, dialogs, search, date/time pickers |
| 4–5 | 8–12 | surface-container-highest | Hover/focus increase only |

**Shadows only when:** floating over busy content, extra depth needed, or platform convention expects them.

---

### 3.5 Motion

**Springs (Expressive):** No fixed duration; `standard` vs `expressive` schemes. Compose: `MotionScheme`. Web: easing/duration fallback.

**Emphasized easing:**

| Type | Cubic-bezier | Use |
|------|-------------|-----|
| Emphasized | (0.2, 0, 0, 1) | On screen |
| Emphasized Decelerate | (0.05, 0.7, 0.1, 1) | Enter |
| Emphasized Accelerate | (0.3, 0, 0.8, 0.15) | Exit |

**Duration scale:** Short 50–200ms | Medium 250–400ms | Long 450–600ms | Extra Long 700–1000ms

**Pairings:** Enter = Emphasized Decelerate 400ms | Exit permanent = Emphasized Accelerate 200ms | On screen = Emphasized 500ms

---

### 3.6 Spacing

**4dp base grid** (always use multiples of 4dp):

| Use | Values |
|-----|--------|
| Component padding | 4, 8, 12, 16, 24dp |
| Between components | 8, 12, 16, 24dp |
| Section spacing | 24, 32, 48dp |
| Layout margins | 16dp (compact), 24dp (medium+) |
| Grid gutters | 8dp (compact), 16dp (medium), 24dp (large+) |

**8dp token scale (I/O 2026 — define once):**

```kotlin
object MdSpacing {
    val xxs = 4.dp; val xs = 8.dp; val sm = 16.dp
    val md = 24.dp; val lg = 32.dp; val xl = 48.dp
}
```

Don't scatter raw `Dp` literals in reusable UI.

---

## 4. Theming

### 4.1 Architecture

| Platform | Surface |
|----------|---------|
| Compose | `MaterialTheme(colorScheme, typography, shapes, …)` |
| Flutter | `ThemeData` + `ColorScheme`, `useMaterial3: true` |
| Web | CSS `--md-sys-*` on `:root` or subtree |

### 4.2 Compose Theme

```kotlin
@Composable
fun MyAppTheme(darkTheme: Boolean = isSystemInDarkTheme(), dynamicColor: Boolean = true, content: @Composable () -> Unit) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val ctx = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(ctx) else dynamicLightColorScheme(ctx)
        }
        darkTheme -> darkColorScheme(/* or Theme.kt from Material Theme Builder */)
        else -> lightColorScheme(/* or Theme.kt */)
    }
    MaterialTheme(colorScheme, Typography(), Shapes(), content)
}
```

### 4.3 Flutter Theme

```dart
MaterialApp(
  theme: ThemeData(useMaterial3: true, colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)),
  darkTheme: ThemeData(useMaterial3: true, colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple, brightness: Brightness.dark)),
);
// Android 12+ dynamic: package:dynamic_color + DynamicColorBuilder
```

### 4.4 Web Scheme Generation

```javascript
import { argbFromHex, hexFromArgb, SchemeContent, Hct, themeFromSourceColor, applyTheme, Blend } from '@material/material-color-utilities';

function generateTheme(seedHex, isDark = false, contrast = 0.0) {
  const scheme = new SchemeContent(Hct.fromInt(argbFromHex(seedHex)), isDark, contrast);
  return {
    '--md-sys-color-primary': hexFromArgb(scheme.primary),
    '--md-sys-color-on-primary': hexFromArgb(scheme.onPrimary),
    '--md-sys-color-primary-container': hexFromArgb(scheme.primaryContainer),
    '--md-sys-color-on-primary-container': hexFromArgb(scheme.onPrimaryContainer),
    '--md-sys-color-secondary': hexFromArgb(scheme.secondary),
    '--md-sys-color-on-secondary': hexFromArgb(scheme.onSecondary),
    '--md-sys-color-secondary-container': hexFromArgb(scheme.secondaryContainer),
    '--md-sys-color-on-secondary-container': hexFromArgb(scheme.onSecondaryContainer),
    '--md-sys-color-tertiary': hexFromArgb(scheme.tertiary),
    '--md-sys-color-on-tertiary': hexFromArgb(scheme.onTertiary),
    '--md-sys-color-tertiary-container': hexFromArgb(scheme.tertiaryContainer),
    '--md-sys-color-on-tertiary-container': hexFromArgb(scheme.onTertiaryContainer),
    '--md-sys-color-error': hexFromArgb(scheme.error),
    '--md-sys-color-on-error': hexFromArgb(scheme.onError),
    '--md-sys-color-error-container': hexFromArgb(scheme.errorContainer),
    '--md-sys-color-on-error-container': hexFromArgb(scheme.onErrorContainer),
    '--md-sys-color-surface': hexFromArgb(scheme.surface),
    '--md-sys-color-on-surface': hexFromArgb(scheme.onSurface),
    '--md-sys-color-on-surface-variant': hexFromArgb(scheme.onSurfaceVariant),
    '--md-sys-color-surface-container-lowest': hexFromArgb(scheme.surfaceContainerLowest),
    '--md-sys-color-surface-container-low': hexFromArgb(scheme.surfaceContainerLow),
    '--md-sys-color-surface-container': hexFromArgb(scheme.surfaceContainer),
    '--md-sys-color-surface-container-high': hexFromArgb(scheme.surfaceContainerHigh),
    '--md-sys-color-surface-container-highest': hexFromArgb(scheme.surfaceContainerHighest),
    '--md-sys-color-surface-dim': hexFromArgb(scheme.surfaceDim),
    '--md-sys-color-surface-bright': hexFromArgb(scheme.surfaceBright),
    '--md-sys-color-outline': hexFromArgb(scheme.outline),
    '--md-sys-color-outline-variant': hexFromArgb(scheme.outlineVariant),
    '--md-sys-color-inverse-surface': hexFromArgb(scheme.inverseSurface),
    '--md-sys-color-inverse-on-surface': hexFromArgb(scheme.inverseOnSurface),
    '--md-sys-color-inverse-primary': hexFromArgb(scheme.inversePrimary),
  };
}

function applyThemeTokens(seedHex, isDark = false, contrast = 0.0) {
  for (const [prop, val] of Object.entries(generateTheme(seedHex, isDark, contrast)))
    document.documentElement.style.setProperty(prop, val);
}

// Harmonize brand colors: Blend.harmonize(customArgb, primaryArgb)
```

### 4.5 Dynamic Color Sources

| Source | Platform | API |
|--------|----------|-----|
| Wallpaper | Android 12+ | `dynamicLightColorScheme` / `dynamicDarkColorScheme` |
| Content (album art, etc.) | All | `QuantizerCelebi` + `Score` (Web); app-specific extraction |
| Web wallpaper | — | No browser equivalent |

### 4.6 Dark Theme & Runtime Switching

Dark auto-generated from same seed. CSS: `@media (prefers-color-scheme: dark)` or `.dark-theme` class. Runtime: listen to `prefers-color-scheme`, expose `toggleDark()`, `setContrast()`, `setSeed()`.

### 4.7 Contrast Levels

| Level | Value | Effect |
|-------|-------|--------|
| Standard | 0.0 | Default |
| Medium | 0.5 | Increased readability |
| High | 1.0 | Maximum legibility |

```javascript
new SchemeContent(hct, isDark, 1.0); // high contrast
```

### 4.8 Brand Integration

| Brand | MD3 Role |
|-------|----------|
| Primary brand | Seed for primary palette |
| Secondary brand | Override secondary or harmonize |
| Accent | Map to tertiary |
| Alert | Override error (or keep default) |
| Background | Generated from seed — don't hardcode |

### 4.9 Scoped Themes & Overrides

```css
.premium-section {
  --md-sys-color-primary: #B69DF8;
  --md-sys-color-primary-container: #3F2D7A;
}
md-filled-button {
  --md-filled-button-container-color: var(--md-sys-color-tertiary);
  --md-filled-button-label-text-color: var(--md-sys-color-on-tertiary);
}
md-outlined-text-field {
  --md-outlined-text-field-container-shape: var(--md-sys-shape-corner-medium);
}
```

**Compose:** `TextFieldDefaults`, `ButtonDefaults`, `MaterialTheme` customization.

### 4.10 Baseline Light/Dark CSS Tokens

**Light:**

```css
:root {
  --md-sys-color-primary: #6750A4;
  --md-sys-color-on-primary: #FFFFFF;
  --md-sys-color-primary-container: #EADDFF;
  --md-sys-color-on-primary-container: #21005D;
  --md-sys-color-secondary: #625B71;
  --md-sys-color-on-secondary: #FFFFFF;
  --md-sys-color-secondary-container: #E8DEF8;
  --md-sys-color-on-secondary-container: #1D192B;
  --md-sys-color-tertiary: #7D5260;
  --md-sys-color-on-tertiary: #FFFFFF;
  --md-sys-color-tertiary-container: #FFD8E4;
  --md-sys-color-on-tertiary-container: #31111D;
  --md-sys-color-error: #B3261E;
  --md-sys-color-on-error: #FFFFFF;
  --md-sys-color-error-container: #F9DEDC;
  --md-sys-color-on-error-container: #410E0B;
  --md-sys-color-surface: #FEF7FF;
  --md-sys-color-on-surface: #1D1B20;
  --md-sys-color-on-surface-variant: #49454F;
  --md-sys-color-surface-container-lowest: #FFFFFF;
  --md-sys-color-surface-container-low: #F7F2FA;
  --md-sys-color-surface-container: #F3EDF7;
  --md-sys-color-surface-container-high: #ECE6F0;
  --md-sys-color-surface-container-highest: #E6E0E9;
  --md-sys-color-surface-dim: #DED8E1;
  --md-sys-color-surface-bright: #FEF7FF;
  --md-sys-color-outline: #79747E;
  --md-sys-color-outline-variant: #CAC4D0;
  --md-sys-color-inverse-surface: #322F35;
  --md-sys-color-inverse-on-surface: #F5EFF7;
  --md-sys-color-inverse-primary: #D0BCFF;
}
```

**Dark:**

```css
@media (prefers-color-scheme: dark) {
  :root {
    --md-sys-color-primary: #D0BCFF;
    --md-sys-color-on-primary: #381E72;
    --md-sys-color-primary-container: #4F378B;
    --md-sys-color-on-primary-container: #EADDFF;
    --md-sys-color-secondary: #CCC2DC;
    --md-sys-color-on-secondary: #332D41;
    --md-sys-color-secondary-container: #4A4458;
    --md-sys-color-on-secondary-container: #E8DEF8;
    --md-sys-color-tertiary: #EFB8C8;
    --md-sys-color-on-tertiary: #492532;
    --md-sys-color-tertiary-container: #633B48;
    --md-sys-color-on-tertiary-container: #FFD8E4;
    --md-sys-color-error: #F2B8B5;
    --md-sys-color-on-error: #601410;
    --md-sys-color-error-container: #8C1D18;
    --md-sys-color-on-error-container: #F9DEDC;
    --md-sys-color-surface: #141218;
    --md-sys-color-on-surface: #E6E0E9;
    --md-sys-color-on-surface-variant: #CAC4D0;
    --md-sys-color-surface-container-lowest: #0F0D13;
    --md-sys-color-surface-container-low: #1D1B20;
    --md-sys-color-surface-container: #211F26;
    --md-sys-color-surface-container-high: #2B2930;
    --md-sys-color-surface-container-highest: #36343B;
    --md-sys-color-surface-dim: #141218;
    --md-sys-color-surface-bright: #3B383E;
    --md-sys-color-outline: #938F99;
    --md-sys-color-outline-variant: #49454F;
    --md-sys-color-inverse-surface: #E6E0E9;
    --md-sys-color-inverse-on-surface: #322F35;
    --md-sys-color-inverse-primary: #6750A4;
  }
}
```

---

## 5. Layout & Responsive Design

### 5.1 Window Size Classes

| Class | Width | Devices | Columns | Margins | Gutters |
|-------|-------|---------|---------|---------|---------|
| Compact | < 600dp | Phone portrait | 4 | 16dp | 8dp |
| Medium | 600–839dp | Tablet portrait, foldable | 8 | 24dp | 16dp |
| Expanded | 840–1199dp | Tablet landscape, small desktop | 12 | 24dp | 16dp |
| Large | 1200–1599dp | Desktop | 12 | 24dp | 24dp |
| Extra-large | 1600dp+ | Ultra-wide | 12 | 24dp | 24dp |

**CSS breakpoints:** `@media (min-width: 600px)`, `840px`, `1200px`, `1600px`. 1dp ≈ 1px at standard density.

### 5.2 Layout Anatomy

| Term | Definition |
|------|------------|
| Window | Visible app area |
| Pane | Container — fixed, flexible, floating, or semi-permanent |
| Column | Vertical content block within a pane |
| Margin | Space between screen edge and content |
| Gutter | Space between columns |
| Spacer | Space between panes in multi-pane layouts |

### 5.3 Canonical Layouts

Always start from one of three canonical layouts.

#### Feed — browsable collections (social, news, products)

| Class | Layout |
|-------|--------|
| Compact | 1 column |
| Medium | 2 columns |
| Expanded | 3 columns |
| Large | 4 columns + optional side panel |

#### List-Detail — list items with detail (email, files, contacts)

| Class | Layout |
|-------|--------|
| Compact | List OR detail (navigate between) |
| Medium | Side-by-side: list ~360dp + detail |
| Expanded | Wider detail pane (~400dp list) |

Resizable panes: drag handle with `role="separator"`, `aria-orientation="vertical"`, 4px width, `cursor: col-resize`.

#### Supporting Pane — primary + supplementary (document + properties, video + comments)

| Class | Layout |
|-------|--------|
| Compact | Stacked or bottom sheet |
| Medium+ | Side-by-side: primary flex 2, supporting flex 1 |

### 5.4 Adaptive Component Behavior

| Component | Compact | Medium | Expanded+ |
|-----------|---------|--------|-----------|
| Navigation | Bottom bar | Side rail | Side drawer |
| App bar | Small 64dp | Small 64dp | Small or Medium 112dp |
| Dialog | Full-screen | Centered max ~560dp | Centered max ~560dp |
| Bottom sheet | Full height | Partial height | Side sheet |
| Search | Full-screen view | Persistent bar | Persistent bar |
| Cards | Single column | Multi-column grid | Grid max ~4 cols |
| Input | Touch | Touch + stylus | Touch + mouse + keyboard |

### 5.5 Multi-Pane Strategy

| Class | Recommended |
|-------|-------------|
| Compact | Single pane; full-screen view navigation |
| Medium | Optional second pane; list-detail; rail nav |
| Expanded | Two panes; list-detail or supporting pane; drawer |
| Large | Two–three panes; feed + side panel |
| Extra-large | Three panes or constrained two-pane with generous margins |

**Large screen:** Constrain body content to **840–1040dp**, center it. Don't stretch beyond ~80 char line length.

### 5.6 Container Queries

```css
.card-container { container-type: inline-size; container-name: card; }
@container card (min-width: 400px) { .card { flex-direction: row; } }
@container card (max-width: 399px) { .card { flex-direction: column; } }
```

### 5.7 Foldables

**Postures:**

| Posture | Layout |
|---------|--------|
| Flat (unfolded) | Medium/Expanded by width |
| Tabletop (horizontal fold) | Visual content top, controls bottom |
| Book (vertical fold) | List left, detail right |
| Folded (cover screen) | Compact — essential content only |

**Rule:** Never place interactive or critical content across the hinge.

**Compose:** `WindowInfoTracker` + `FoldingFeature` — HALF_OPENED + HORIZONTAL → tabletop; VERTICAL → book.

**Foldable + canonical layouts:**

| Layout | Foldable behavior |
|--------|------------------|
| Feed | Unfolded grid; tabletop: grid top + preview bottom |
| List-detail | Book: list left, detail right; tabletop: list top, detail bottom |
| Supporting pane | Book: primary left, supporting right; tabletop: primary top, controls bottom |

### 5.8 Pointer / Hover

```css
@media (hover: hover) {
  .md3-card:hover {
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, var(--md-sys-color-surface));
  }
}
@media (pointer: fine) {
  .md3-drag-handle { cursor: col-resize; }
}
```

---

## 6. Navigation Patterns

### 6.1 Compose Stack

`NavigationBar`, `NavigationRail`, `NavigationDrawerItem`, `ModalNavigationDrawer`, `DismissibleNavigationDrawer`, `PermanentNavigationDrawer`, top app bars, `Scaffold` (`bottomBar`, `floatingActionButton`, `snackbarHost`).

Wire with **Navigation Compose** (`NavHost`, `rememberNavController`). Adaptive: `calculateWindowSizeClass`, `NavigableListDetailPaneScaffold`.

```kotlin
Scaffold(
    bottomBar = {
        NavigationBar {
            destinations.forEach { dest ->
                NavigationBarItem(
                    selected = currentRoute == dest.route,
                    onClick = { navController.navigate(dest.route) },
                    icon = { Icon(dest.icon, contentDescription = dest.label) },
                    label = { Text(dest.label) }
                )
            }
        }
    }
) { innerPadding ->
    NavHost(navController, startDestination = "home", Modifier.padding(innerPadding)) { /* routes */ }
}
```

### 6.2 Component Selection

```
Destinations?
├── 2 → Primary Tabs
├── 3–5
│   ├── Compact (<600dp) → Navigation Bar (bottom)
│   ├── Medium (600–839dp) → Navigation Rail (side)
│   └── Expanded+ (840dp+) → Navigation Drawer or Rail
├── 6+ → Navigation Drawer (modal on compact, standard on expanded+)
└── Hierarchical → Drawer with sections
```

| Component | Destinations | Screen | Position | Elevation |
|-----------|-------------|--------|----------|-----------|
| Navigation Bar | 3–5 | Compact | Bottom, persistent | Level 2 |
| Navigation Rail | 3–7 | Medium | Side start, persistent | Level 0 |
| Navigation Drawer | Unlimited | Expanded+ | Side start, standard/modal | Level 0/1 |
| Tabs | 2+ related views | Any | Top below app bar | — |
| Bottom App Bar | Contextual actions | Compact | Bottom | — |

### 6.3 Navigation Bar (Compact)

- 3–5 destinations, icon + label always visible
- Filled icon active, outlined inactive; indicator pill on active
- Height 80dp; `--md-navigation-bar-container-color: var(--md-sys-color-surface-container)`
- Don't use for <3 or >5 destinations
- Element: `md-navigation-bar` + `md-navigation-tab`

### 6.4 Navigation Rail (Medium)

- Width 80dp; optional FAB at top
- Active: `secondary-container` indicator pill
- Labels recommended; elevation 0
- Custom CSS (no `@material/web` element)

### 6.5 Navigation Drawer (Expanded+)

- **Standard:** persistent, 360dp wide, `surface-container` background, `large` shape on end corners
- **Modal:** overlay + scrim, elevation 1
- Group with dividers; active item uses `secondary-container`
- Element: `md-navigation-drawer` (`opened`, `type="standard"|"modal"`)

### 6.6 Top App Bar

| Variant | Height | Title | Scroll |
|---------|--------|-------|--------|
| Center-aligned | 64dp | Center | Elevate to level 2 |
| Small | 64dp | Start | Elevate to level 2 |
| Medium | 112dp | Start, bottom | Collapse to 64dp |
| Large | 152dp | Start, bottom | Collapse to 64dp |

Compose: `TopAppBar`, `CenterAlignedTopAppBar`, `MediumTopAppBar`, `LargeTopAppBar`; expressive variants may need `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`.

Scrolled state: background → `surface-container`.

### 6.7 Tabs

- **Primary:** top-level content switching (`md-primary-tab`)
- **Secondary:** sub-sections (`md-secondary-tab`)
- Connect to panels via `aria-controls`; built-in tablist role

### 6.8 Responsive Navigation Transform

```
Compact (<600dp):   Navigation Bar (bottom)
Medium (600–839dp): Navigation Rail (side)
Expanded (840dp+):  Navigation Drawer (standard)
```

```css
@media (max-width: 599px)  { .nav-bar { display: flex; } .nav-rail, .nav-drawer { display: none; } }
@media (min-width: 600px) and (max-width: 839px) { .nav-rail { display: flex; } }
@media (min-width: 840px) { .nav-drawer { display: flex; } }
```

---

## 7. Component Catalog

> **Emphasis order for buttons:** Filled > Filled Tonal > Elevated > Outlined > Text  
> **Web elements** from `@material/web`; items marked *custom* have no Material Web element.  
> **A11y baseline:** 48×48dp touch targets; `aria-label` on icon-only controls.

### 7.1 Actions

| Component | Element | Use |
|-----------|---------|-----|
| Filled Button | `md-filled-button` | Primary action, highest emphasis |
| Filled Tonal | `md-filled-tonal-button` | Medium emphasis, secondary alongside filled |
| Elevated | `md-elevated-button` | Medium + shadow; colored backgrounds |
| Outlined | `md-outlined-button` | Medium, neutral secondary |
| Text | `md-text-button` | Lowest emphasis; dialogs, inline |
| Button Group | `md-button-group` | Related connected actions |
| FAB | `md-fab` | Single most important screen action |
| Extended FAB | `md-extended-fab` | Primary action with label |
| Icon Button | `md-icon-button` / filled / tonal / outlined variants | Icon actions; toggle support |
| Segmented Buttons | *custom* | Mutually exclusive view options |

**Button sizes (Expressive):** XS 32 / S 40 (default) / M 48 / L 56 / XL 64 — via `--md-*-button-container-height`.

**Shared button attrs:** `disabled`, `href`, `target`, `trailing-icon`, `type` (button/submit/reset).

**FAB attrs:** `size` (small/medium/large), `variant` (surface/primary/secondary/tertiary), `label` (extended).

### 7.2 Communication

| Component | Element | Notes |
|-----------|---------|-------|
| Badge | *custom* | Small dot (6dp) or large (16dp min); `error` + `on-error` |
| Linear/Circular Progress | `md-linear-progress`, `md-circular-progress` | `value` 0–1, `indeterminate`, `four-color` |
| Snackbar | *custom* | `inverse-surface`; max 560dp; action + dismiss; `role="status"` |
| Tooltip | *custom* | Plain (short) or Rich (multi-line + actions) |

### 7.3 Containment

| Component | Element | Variants |
|-----------|---------|----------|
| Card | *custom* | Filled (`surface-container-highest`), Outlined (`outline-variant` border), Elevated (level 1 shadow) |
| Dialog | `md-dialog` | `open`, `type="alert"`; slots: headline, content, actions; traps focus |
| Bottom Sheet | *custom* | Standard (persistent) or Modal (scrim) |
| Side Sheet | *custom* | Standard (docked) or Modal (overlay) |
| Divider | `md-divider` | `inset`, `inset-start`, `inset-end` |
| Carousel | *custom* | Multi-browse, Uncontained, Hero |

### 7.4 Input

| Component | Element | Key attrs |
|-----------|---------|-----------|
| Checkbox | `md-checkbox` | `checked`, `indeterminate`, `disabled`, `required` |
| Chips | `md-chip-set` + variants | Assist, Filter, Input, Suggestion |
| Menu | `md-menu`, `md-menu-item`, `md-sub-menu` | `anchor`, `open`, `positioning`; I/O 2026 expressive guidance |
| Radio | `md-radio` | Group with `role="radiogroup"` |
| Slider | `md-slider` | `value`, `min`, `max`, `step`, `labeled`, `range` |
| Switch | `md-switch` | `selected`, `icons`, `disabled` |
| Text Field | `md-filled-text-field`, `md-outlined-text-field` | Outlined recommended; `label`, `error`, `supporting-text`, `type=textarea` |
| Date Picker | *custom* | Docked, Modal, Range |
| Time Picker | *custom* | Docked, Modal |

**Compose TextField:** prefer state-based APIs (`TextFieldState`, `rememberTextFieldState()`).

```kotlin
val state = rememberTextFieldState("")
OutlinedTextField(state = state, label = { Text("Email") }, isError = isError,
    supportingText = { if (isError) Text("Invalid email") }, modifier = Modifier.fillMaxWidth())
```

### 7.5 Navigation Components

(See Section 6 for selection logic and responsive patterns.)

| Component | Element | Key details |
|-----------|---------|-------------|
| Top App Bar | *custom* | 4 variants; see 6.6 |
| Navigation Bar | `md-navigation-bar` | 3–5 tabs with active/inactive icon slots |
| Navigation Drawer | `md-navigation-drawer` | `opened`, `type` |
| Navigation Rail | *custom* | 80dp width; see 6.4 |
| Search | *custom* | Search bar (persistent) or Search view (full-screen overlay) |
| Tabs | `md-tabs`, `md-primary-tab`, `md-secondary-tab` | Primary vs secondary hierarchy |
| Toolbar | *custom* | Contextual actions below app bar |

### 7.6 Data Display

| Component | Element | Notes |
|-----------|---------|-------|
| List | `md-list`, `md-list-item` | I/O 2026 expressive lists; slots: start, end, headline, supporting-text, trailing-supporting-text, overline |
| List item types | — | `text`, `button`, `link`; 1/2/3-line layouts |

**List item attrs:** `type`, `href`, `disabled`.

---

## 8. Audit Checklists

### 8.1 Layout & Responsive

- [ ] Window size class determined (not hard-coded phone/tablet only)
- [ ] Single → multi-pane switch at 600dp
- [ ] Navigation transforms: bottom bar → rail → drawer
- [ ] Content max-width on large screens (840–1040dp)
- [ ] No critical content across fold/hinge
- [ ] Foldable postures handled (tabletop, book) if targeting foldables
- [ ] Hover states for pointer devices
- [ ] Touch targets ≥ 48dp on all form factors
- [ ] Dialogs centered (not full-screen) on medium+
- [ ] Bottom sheets → side sheets on expanded+

### 8.2 Theming & Color

- [ ] All colors use semantic roles, not hard-coded hex in components
- [ ] Color pairs respected (container + on-container)
- [ ] `outline` vs `outline-variant` used correctly
- [ ] Dark theme from same seed (or dynamic color on Android 12+)
- [ ] High contrast option available if accessibility required
- [ ] Fixed accent colors used sparingly

### 8.3 Components & A11y

- [ ] Button emphasis hierarchy correct for action importance
- [ ] Icon-only buttons have `aria-label`
- [ ] Form controls wrapped in labels or have `aria-label`
- [ ] Radio groups use `role="radiogroup"`
- [ ] Dialogs have accessible headline
- [ ] Progress indicators have context label
- [ ] Typography uses type scale tokens, not arbitrary sizes

### 8.4 Testing

| Platform | Test at |
|----------|---------|
| Web | 600, 840, 1200, 1600px; pointer coarse + fine |
| Compose | Pixel Fold emulator; flat → half-opened → folded |
| Flutter | DevicePreview; displayFeatures overrides; tablet/Chromebook emulators |

---

## Quick Reference — CSS Shape Tokens

```css
:root {
  --md-sys-shape-corner-none: 0px;
  --md-sys-shape-corner-extra-small: 4px;
  --md-sys-shape-corner-small: 8px;
  --md-sys-shape-corner-medium: 12px;
  --md-sys-shape-corner-large: 16px;
  --md-sys-shape-corner-large-increased: 20px;
  --md-sys-shape-corner-extra-large: 28px;
  --md-sys-shape-corner-extra-large-increased: 32px;
  --md-sys-shape-corner-extra-extra-large: 48px;
  --md-sys-shape-corner-full: 9999px;
}
```

## Quick Reference — Motion CSS Variables

```css
:root {
  --md-sys-motion-easing-emphasized: cubic-bezier(0.2, 0, 0, 1);
  --md-sys-motion-easing-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);
  --md-sys-motion-easing-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
  --md-sys-motion-duration-medium4: 400ms;
  --md-sys-motion-duration-short4: 200ms;
  --md-sys-motion-duration-long2: 500ms;
}
```

---

*Document version: consolidated from 6 MD3 spec files. Primary implementation path: Jetpack Compose. Web: `@material/web` + CSS tokens (maintenance-only, no Expressive parity).*
