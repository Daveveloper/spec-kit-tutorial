<!--
  Sync Impact Report
  Version change: N/A → 1.0.0
  Modified principles: N/A (initial constitution)
  Added sections:
    - I. Code Quality Standards
    - II. Testing Standards
    - III. User Experience Consistency
    - IV. Performance Requirements
    - Additional Constraints
    - Development Workflow
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ (Constitution Check section generic - compatible)
    - .specify/templates/spec-template.md ✅ (Requirements format compatible)
    - .specify/templates/tasks-template.md ✅ (Task categories compatible)
  Follow-up TODOs: None
-->

# Spec Kit Tutorial Constitution

## Core Principles

### I. Code Quality Standards

All code MUST meet the following non-negotiable standards:

- **Type Safety**: TypeScript strict mode MUST be enabled. All function signatures, return types, and public API surfaces MUST have explicit type annotations. `any` type usage MUST be justified in code review comments.
- **Linting & Formatting**: ESLint and Prettier MUST be configured and enforced via pre-commit hooks. Lint errors MUST block merge. Formatting MUST be consistent across all source files.
- **Component Structure**: React components MUST use functional components with hooks. Components MUST NOT exceed 200 lines; larger components MUST be decomposed. Each component file MUST export a single component.
- **Naming Conventions**: Files MUST use kebab-case. Components MUST use PascalCase. Utility functions MUST use camelCase. Constants MUST use UPPER_SNAKE_CASE. Types and interfaces MUST use PascalCase with descriptive names.
- **Dead Code Removal**: Unused imports, variables, functions, and dead code paths MUST be removed before merge. The linter MUST report zero warnings in committed code.

### II. Testing Standards

Testing is mandatory at multiple levels to ensure correctness and prevent regressions:

- **Unit Tests**: All utility functions, hooks, and non-trivial logic MUST have unit tests. Aim for >80% code coverage on business logic. Tests MUST be colocated with source files using the `*.test.ts` or `*.test.tsx` naming convention.
- **Component Tests**: All interactive components MUST have rendering and interaction tests using React Testing Library. Tests MUST query by accessible roles, labels, or test IDs—NOT by CSS classes or DOM structure.
- **Integration Tests**: Critical user flows MUST have integration tests covering happy paths and error states. Integration tests MUST run against mocked APIs, NOT live backends.
- **Test Isolation**: Each test MUST be independent and idempotent. Tests MUST NOT depend on execution order or shared mutable state. Mocks and stubs MUST be reset between tests.
- **Regression Prevention**: When a bug is found, a test MUST be written that reproduces it before the fix is applied. This test MUST pass against the broken code and fail against the fixed code.

### III. User Experience Consistency

All user-facing interfaces MUST maintain a consistent, accessible experience:

- **Design System**: Reusable UI primitives (Button, Input, Card, Modal, etc.) MUST be created before page-level components. All interactive elements MUST use these primitives. Custom element creation MUST be justified.
- **Responsive Design**: All pages MUST be tested at mobile (375px), tablet (768px), and desktop (1280px) breakpoints. Layout MUST NOT break or overflow at any supported width. Touch targets MUST be at least 44x44px on mobile.
- **Loading & Error States**: Every data-fetching operation MUST display a loading indicator. Every error MUST show a user-friendly message with a retry action where applicable. Empty states MUST include helpful guidance.
- **Accessibility**: All interactive elements MUST be keyboard navigable. Images MUST have alt text. Color contrast MUST meet WCAG 2.1 AA (4.5:1 for text). Focus indicators MUST be visible. Form inputs MUST have associated labels.
- **Consistent Navigation**: Navigation patterns MUST be consistent across all routes. Active states MUST be clearly indicated. Breadcrumbs or back-navigation MUST be available on pages deeper than one level.

### IV. Performance Requirements

Performance targets are non-negotiable and MUST be validated before shipping:

- **Core Web Vitals**: Largest Contentful Paint (LCP) MUST be <2.5s. First Input Delay (FID) MUST be <100ms. Cumulative Layout Shift (CLS) MUST be <0.1. These thresholds MUST be tested on representative devices and networks.
- **Bundle Size**: JavaScript bundle size for initial page load MUST NOT exceed 200KB compressed. New dependencies MUST justify their size impact in code review. Dead code MUST be tree-shaken automatically.
- **Rendering Performance**: Pages MUST render within 100ms on mid-range hardware for static content. Dynamic pages MUST show meaningful content within 200ms. Long-running computations MUST be offloaded to Web Workers or server-side processing.
- **Image Optimization**: All images MUST use Next.js Image component with appropriate sizing, formats (WebP/AVIF), and lazy loading. Hero images MUST use priority loading. Placeholder blur MUST be applied to all images.
- **Caching Strategy**: Static assets MUST leverage browser caching with appropriate cache headers. API responses MUST include cache directives. Server-side rendered pages SHOULD use ISR where data freshness allows.

## Additional Constraints

- **Framework**: This project MUST use Next.js with the App Router. Pages Router MUST NOT be used for new routes.
- **Styling**: Tailwind CSS MUST be used for all styling. Inline styles and CSS modules SHOULD be avoided unless Tailwind utilities are insufficient for the specific case.
- **State Management**: Client-side state MUST use React hooks and Context API. External state libraries MUST NOT be added without explicit justification.
- **Data Fetching**: Server Components SHOULD be preferred for data fetching. Client-side fetching MUST use SWR or React Query with proper error and loading state handling.

## Development Workflow

- **Branch Strategy**: Features MUST branch from `main`. Each branch MUST be named with the pattern `feature/short-description`. Direct commits to `main` are prohibited.
- **Commit Messages**: All commits MUST follow Conventional Commits format (`type(scope): description`). Types MUST be one of: feat, fix, docs, style, refactor, test, chore, perf, ci, build.
- **Pull Requests**: All PRs MUST include a description of changes and link to the relevant spec. PRs MUST be reviewed by at least one other contributor before merge. CI checks MUST pass before merge is permitted.
- **Code Review Checklist**: Reviewers MUST verify: type safety, test coverage, accessibility, responsive design, error handling, and performance implications.
- **Documentation**: All public APIs and components MUST have JSDoc/TSDoc comments. Architecture decisions MUST be recorded in `docs/adr/` using the MADR format.

## Governance

This constitution defines the foundational standards for the project. All code, designs, and processes MUST comply with the principles above.

- **Compliance**: Every pull request MUST be verified against these principles. Non-compliance MUST be documented with justification and approved by a maintainer.
- **Amendments**: Changes to this constitution require: (1) a written proposal describing the change and rationale, (2) approval from at least one maintainer, (3) a version bump following semantic versioning, and (4) a migration plan for existing code if principles are added or tightened.
- **Versioning**: MAJOR for principle removals or incompatible redefinitions. MINOR for new principles or material expansions. PATCH for clarifications, wording, or typo fixes.
- **Runtime Guidance**: For day-to-day development guidance, refer to the project README and `docs/` directory.

**Version**: 1.0.0 | **Ratified**: 2026-06-30 | **Last Amended**: 2026-06-30
