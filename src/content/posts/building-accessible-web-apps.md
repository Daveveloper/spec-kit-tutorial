---
title: "Building Accessible Web Apps"
date: "2026-06-28"
summary: "Key principles and practical tips for making your web applications accessible to everyone."
coverImage: "/images/accessibility.jpg"
tags: ["accessibility", "web", "html"]
---

# Building Accessible Web Apps

Accessibility ensures your app works for everyone, including users with disabilities.

## Semantic HTML

Use the right elements for the job:

```html
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

## ARIA Labels

When semantic HTML isn't enough:

```html
<button aria-label="Close dialog">
  <svg><!-- close icon --></svg>
</button>
```

## Keyboard Navigation

Ensure all interactive elements are focusable and operable with keyboard alone:

- Use `tabindex="0"` for custom interactive elements
- Provide skip links for main content
- Manage focus in modals

## Testing

- Use screen readers (VoiceOver, NVDA)
- Navigate with keyboard only
- Run axe-core audits

Accessibility is not optional — it's a requirement.
