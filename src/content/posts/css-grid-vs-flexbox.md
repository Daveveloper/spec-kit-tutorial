---
title: "CSS Grid vs Flexbox"
date: "2026-06-27"
summary: "Understanding when to use CSS Grid and when to use Flexbox for layout."
coverImage: "/images/css-layout.jpg"
tags: ["css", "web", "tutorial"]
---

# CSS Grid vs Flexbox

Both are powerful layout tools, but they solve different problems.

## Flexbox: One-Dimensional

Flexbox handles layout in a single direction — row or column:

```css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

Best for:
- Navigation bars
- Card rows
- Centering content

## Grid: Two-Dimensional

Grid handles rows and columns simultaneously:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}
```

Best for:
- Page layouts
- Image galleries
- Dashboard panels

## The Rule of Thumb

Use **Flexbox** for items in a line. Use **Grid** for items in a plane.
