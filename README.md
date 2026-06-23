# Res Grid Studio

Visual Responsive Layout Builder & CSS Code Generator.

This project is not only a CSS grid file. It includes a browser-based layout builder where users can select a layout, adjust spacing, widths, colors and responsive columns, then copy generated HTML, CSS, React or Tailwind code.

## Main Features

- Visual layout builder
- Admin, CRM, blog, docs, SaaS, ecommerce, portfolio, magazine and knowledgebase presets
- Left sidebar, right sidebar, topbar and footer combinations
- Boxed and full-width layouts
- CSS variable theme generator
- Responsive column generator
- Copy HTML/CSS/React/Tailwind snippets
- Download generated code as HTML
- Component library: cards, alerts, badges, tables, stats, timeline, pricing blocks and buttons
- Utility classes for grids, spacing, flex, visibility and responsive behavior
- No framework dependency

## Files

```txt
index.html                  Main visual builder demo
css/res-grid-studio.css     Core layout system and utilities
css/components.css          Component styles
css/studio.css              Builder interface styles
js/layouts.js               Layout preset data
js/studio.js                Builder logic and code generator
docs/USAGE.md               Full usage guide
examples/                   Ready examples
exports/                    Placeholder for generated exports
```

## Quick Start

Open `index.html` in your browser.

For production use, copy these files into your project:

```html
<link rel="stylesheet" href="css/res-grid-studio.css">
<link rel="stylesheet" href="css/components.css">
```

Then use generated code from the builder.

## Example

```html
<div class="rgs-app rgs-app-left-sidebar rgs-has-topbar rgs-has-footer">
  <header class="rgs-topbar">Topbar</header>
  <aside class="rgs-sidebar">Sidebar</aside>
  <main class="rgs-content">Content</main>
  <footer class="rgs-footer">Footer</footer>
</div>
```

## Customization

```css
:root{
  --rgs-primary:#2563eb;
  --rgs-accent:#7c3aed;
  --rgs-container:1280px;
  --rgs-sidebar-width:260px;
  --rgs-gap:20px;
  --rgs-padding:24px;
  --rgs-radius:16px;
}
```
