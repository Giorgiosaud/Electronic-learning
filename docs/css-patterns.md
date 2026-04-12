# CSS Patterns

Practical CSS patterns extracted from notebook posts. Apply these in Tailwind globals,
component styles, or as reference when writing custom CSS in this project.

---

## 1. Content Grid — one class, three layout zones

A single `.content-grid` class creates three named zones without touching markup.
Inspired by Kevin Powell.

```css
@layer grid {
  .content-grid {
    --padding-inline: 1rem;
    --content-max-width: 1140px;
    --breakout-max-width: 1440px;
    --breakout-size: calc(
      (var(--breakout-max-width) - var(--content-max-width)) / 2
    );

    display: grid;
    grid-template-columns:
      [full-width-start] minmax(var(--padding-inline), 1fr)
      [breakout-start]   minmax(0, var(--breakout-size))
      [content-start]    min(100% - (var(--padding-inline) * 2), var(--content-max-width))
      [content-end]
                         minmax(0, var(--breakout-size)) [breakout-end]
      minmax(var(--padding-inline), 1fr) [full-width-end];
  }

  /* Default: content column */
  .content-grid > :not(.breakout, .full-width),
  .full-width > :not(.breakout, .full-width) {
    grid-column: content;
  }

  /* Wider than content, narrower than viewport */
  .content-grid > .breakout {
    grid-column: breakout;
  }

  /* Edge to edge — inherits grid for nested children */
  .content-grid > .full-width {
    grid-column: full-width;
    display: grid;
    grid-template-columns: inherit;
  }
}
```

Usage:
```html
<main class="content-grid">
  <section class="full-width"><!-- hero banner --></section>
  <section class="breakout"><!-- wide card --></section>
  <article><!-- normal content, centered --></article>
</main>
```

---

## 2. CSS Subgrid — aligned card rows

When cards in a grid need headers/content/footers to align across columns,
use `grid-template-rows: subgrid` on the child.

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  grid-template-rows: auto 1fr auto; /* header | body | footer */
  gap: 1rem;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid; /* inherit parent row tracks */
}

.card-header { /* aligns across all cards */ }
.card-body   { /* stretches to fill remaining space */ }
.card-footer { /* always at bottom */ }
```

---

## 3. @layer — cascade control without specificity wars

Define layer order once at the top. Later layers win regardless of specificity.

```css
@layer reset, base, grid, components, utilities;

@layer base {
  body { font-family: system-ui, sans-serif; }
}

@layer grid {
  /* grid system here — isolated, never bleeds into components */
}

@layer components {
  .btn { color: blue; } /* always wins over base/grid */
}

@layer utilities {
  .sr-only { /* always wins, no !important needed */ }
}
```

**Key rule:** unlayered styles (e.g. Tailwind utilities without a layer wrapper) beat
all layered styles. Wrap third-party CSS in a low-priority layer to prevent it from
overriding your components:

```css
@layer tailwind-base {
  @import 'tailwindcss/base';
}
```

---

## 4. CSS Custom Properties — pseudo-private + @property

### Pattern A: pseudo-private variables (no global registration needed)

For component-scoped defaults that consumers can override:

```css
.button {
  /* Internal var = public override OR default */
  --_bg: var(--button-bg, #3b82f6);

  background: var(--_bg);
  border: 1px solid var(--_bg);
}

/* Consumer overrides just the public var */
.button--danger { --button-bg: #ef4444; }
```

The `--_` prefix is a convention for "private" — not enforced by the browser but
signals intent. Acts like a constructor default for the component.

### Pattern B: @property (type-safe, animatable)

Use when you need animation or strict type enforcement:

```css
@property --button-bg {
  syntax: '<color>';
  initial-value: #3b82f6;
  inherits: true;
}

.button {
  background: var(--button-bg); /* no fallback needed — initial-value is the default */
  transition: --button-bg 0.3s; /* animatable because type is known */
}
```

**When to use which:**
- `--_` pattern → local/scoped components, no global namespace pollution
- `@property` → design system tokens, anything that needs transitions

---

## 5. Scroll-driven animations — no JavaScript needed

### Scroll timeline (progress bar, parallax)

Animation progress tied to page scroll position:

```css
.progress-bar {
  animation: grow linear;
  animation-timeline: scroll();
}

@keyframes grow {
  from { width: 0%; }
  to   { width: 100%; }
}
```

### View timeline (fade-in on enter)

Animation triggers when element enters/exits viewport:

```css
.fade-in {
  animation: fadeIn linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(50px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

`animation-range` breakdown:
- `entry 0%`  — start when element begins entering viewport
- `cover 40%` — finish when element covers 40% of the viewport

Browser support (2026): Chrome 115+, Edge 115+, Firefox 126+, Safari 18+ (~90%).
Add `@supports` guard or progressive enhancement for older browsers.

---

## 6. Container queries — component-responsive layouts

Components respond to their container width, not the viewport.

```css
/* 1. Name the container */
.card-wrapper {
  container: card / inline-size;
}

/* 2. Query it */
@container card (width > 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

### Style queries (query a CSS variable value)

```css
.theme-wrapper {
  container-name: theme;
  --theme: dark;
}

@container theme style(--theme: dark) {
  .card { background: #1a1a1a; color: white; }
}
```

Use container queries instead of media queries for any component that can appear
in sidebars, modals, or grids — anywhere its container width differs from the viewport.

---

## Summary — when to reach for each pattern

| Need | Pattern |
|---|---|
| Full-bleed sections inside a max-width layout | Content Grid |
| Cards with aligned headers/footers across columns | Subgrid |
| Organise CSS without specificity fights | @layer |
| Component defaults overridable by consumers | `--_` pseudo-private vars |
| Animated or type-safe design tokens | `@property` |
| Scroll-triggered effects without JS | Scroll / View timeline |
| Components that adapt to their container | Container queries |
