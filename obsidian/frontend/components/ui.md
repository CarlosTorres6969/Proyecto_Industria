---
tags: [frontend, components, stable]
updated: 2026-06-30
---

# Catalog - UI Components

Design-system primitives in `src/components/ui/`. These are stateless, named
exports only, and take content through props or children.

## `badge.tsx`

`<Badge>` displays compact status labels. Variants: `neutral`, `brand`,
`success`, `warning`, `danger`, `info`.

## `button.tsx`

`<Button>` and `<ButtonLink>` share the same visual treatment for commands and
navigation. Variants: `primary`, `secondary`, `ghost`.

## `card.tsx`

`<Card>` wraps repeated dashboard items with the project card radius, border,
surface, and shadow tokens. The `as` prop supports `article`, `section`, and
`div`.

## `data-table.tsx`

`<DataTable>` renders typed tabular data from `rows` and column render functions.
Rows must expose `id: string`; cells render `ReactNode`.

## Related

[[component-conventions]] · [[design-system]]
