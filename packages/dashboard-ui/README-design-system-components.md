# Dashboard UI Design System -- Component Development Guide

This document is the source of truth for creating new reusable
components in `@vnuiraguru/dashboard-ui`. Follow these conventions
whenever adding a component.

## 1. Project goals

Build reusable, accessible, typed UI components that can be consumed by
React and Next.js applications.

-   Package: `@vnuiraguru/dashboard-ui`
-   Framework: React
-   Consumer compatibility: React + Next.js
-   Styling: Tailwind CSS v4
-   Theme support: light and dark mode
-   Icons: `lucide-react`
-   Language: TypeScript
-   Export style: named exports
-   Keep components composable and avoid app-specific business logic.

## 2. Standard folder structure

Use lowercase folder names and PascalCase component filenames.

``` text
packages/dashboard-ui/src/
├── components/
│   ├── alert/
│   │   ├── Alert.tsx
│   │   ├── Alert.types.ts
│   │   ├── Alert.styles.ts
│   │   └── index.ts
│   ├── button/
│   │   ├── Button.tsx
│   │   ├── Button.types.ts
│   │   ├── Button.styles.ts
│   │   └── index.ts
│   └── badge/
│       ├── Badge.tsx
│       ├── Badge.types.ts
│       ├── Badge.styles.ts
│       └── index.ts
└── index.ts
```

For a simple component, files may be combined if that makes the
implementation clearer. Keep the public export convention consistent.

## 3. Component API conventions

Each component should:

-   Have a clear, descriptive name, e.g. `Alert`, `Button`, `Badge`.
-   Define public props in a `*.types.ts` file when the API is
    substantial or reused.
-   Use TypeScript types for variants, sizes, states, and callbacks.
-   Accept `className` so consumers can extend styling.
-   Use sensible defaults.
-   Support `children` when the component contains content.
-   Avoid unnecessary dependencies and app-specific assumptions.
-   Expose only the public API from its `index.ts`.

Prefer APIs such as:

``` tsx
<Alert variant="success" title="Saved">
  Your changes have been saved.
</Alert>

<Button variant="primary" size="md">
  Save
</Button>

<Badge variant="warning">Pending</Badge>
```

Use consistent variant names where appropriate:

-   `default`
-   `primary`
-   `secondary`
-   `success`
-   `warning`
-   `error`
-   `info`
-   `outline`
-   `ghost`
-   `destructive`

Do not add every variant to every component. Choose variants that make
sense for the component.

## 4. Styling and theme rules

Use Tailwind CSS v4 utility classes and the design-system CSS
variables/tokens.

Preferred semantic utilities include:

``` tsx
className="bg-background text-foreground border-border"
```

For interactive elements, use semantic tokens for hover, focus, and
disabled states where the project's token system provides them.

Rules:

1.  Prefer semantic tokens such as `bg-primary`,
    `text-primary-foreground`, `bg-background`, `text-foreground`,
    `border-border`, and `ring-ring`.
2.  Avoid hardcoding hex colors in component code.
3.  Avoid scattering raw color utilities such as `bg-blue-50` or
    `text-red-800` across components. If semantic status colors are not
    yet defined, add or agree on shared status tokens rather than
    inventing one-off colors.
4.  Verify both light and dark themes.
5.  Do not add a component-specific global theme provider. The consuming
    app owns theme setup.
6.  Avoid broad global CSS selectors that can affect the host
    application.
7.  Keep class names statically discoverable by Tailwind. Do not build
    utility names dynamically, for example `bg-${color}-500`.

Example:

``` tsx
const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  outline: "border border-border bg-background text-foreground",
};
```

Confirm that each token exists in the package/app theme configuration
before using it. If `border-primary` or another utility does not work,
inspect the Tailwind v4 theme token definition and generated CSS rather
than assuming the component code is the cause.

## 5. TypeScript and React rules

-   Use `import type` for type-only imports.
-   Import `ReactNode` from React instead of relying on the global
    `React` namespace.
-   Use `"use client"` only when the component needs client-side
    features such as state, effects, event handlers, or browser APIs.
-   Do not add `"use client"` to purely presentational components
    unnecessarily.
-   Use accessible native HTML elements wherever possible.
-   Add appropriate `aria-label`, `aria-expanded`, `aria-controls`, and
    roles when needed.
-   Buttons inside forms should set `type="button"` unless they
    intentionally submit.
-   Ensure callbacks have clear types.
-   Avoid `any`; use generics or precise types where possible.

Example:

``` tsx
import type { ReactNode } from "react";

export interface ExampleProps {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
}
```

## 6. Component implementation pattern

A component with variants can use a styles file:

``` tsx
// Example.types.ts
import type { ReactNode } from "react";

export type ExampleVariant = "default" | "success" | "warning" | "error";

export interface ExampleProps {
  variant?: ExampleVariant;
  title?: string;
  children?: ReactNode;
  className?: string;
}
```

``` tsx
// Example.styles.ts
import type { ExampleVariant } from "./Example.types";

export const exampleVariants: Record<ExampleVariant, string> = {
  default: "border-border bg-background text-foreground",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  error: "border-destructive/30 bg-destructive/10 text-destructive",
};
```

``` tsx
// Example.tsx
import type { ExampleProps } from "./Example.types";
import { exampleVariants } from "./Example.styles";

export function Example({
  variant = "default",
  title,
  children,
  className = "",
}: ExampleProps) {
  return (
    <div className={`rounded-lg border p-4 ${exampleVariants[variant]} ${className}`}>
      {title && <h3 className="mb-1 text-sm font-semibold">{title}</h3>}
      {children && <div className="text-sm">{children}</div>}
    </div>
  );
}
```

The status token names in this example (`success`, `warning`) are
illustrative. Use them only if they are defined in the project's theme.
Otherwise map the component to the existing approved tokens.

## 7. Public exports: use named exports

Use named exports consistently. Do not write a default re-export unless
the component itself actually has a default export.

``` tsx
// components/example/index.ts
export { Example } from "./Example";
export type { ExampleProps, ExampleVariant } from "./Example.types";
```

Then expose it from the package entry point:

``` tsx
// src/index.ts
export { Example } from "./components/example";
export type { ExampleProps, ExampleVariant } from "./components/example";
```

Or, if the component folder's `index.ts` already exports both:

``` tsx
export * from "./components/example";
```

### Important: casing and export mismatch

Use the exact folder and file casing:

-   Folder: `components/alert`
-   Component: `Alert.tsx`
-   Folder barrel: `components/alert/index.ts`

Correct:

``` tsx
export { Alert } from "./components/alert";
```

Incorrect if the folder is lowercase or the component has only a named
export:

``` tsx
export { default as Alert } from "./components/Alert/index";
```

Windows may hide some casing mistakes that later fail in Linux/CI. Keep
import casing identical to the real paths.

## 8. Accessibility checklist

Before considering a component complete, check:

-   Keyboard navigation works.
-   Focus is visible.
-   Interactive controls have accessible names.
-   Correct semantic HTML is used.
-   Disabled states are communicated correctly.
-   Color is not the only way meaning is conveyed.
-   Dismissible alerts have an accessible close button.
-   Status announcements use suitable ARIA semantics without overusing
    live regions.

## 9. Next.js and package compatibility

-   Keep the package independent of the consuming application's route
    structure.
-   Do not create a `ThemeProvider` inside individual components.
-   Do not assume the app uses a particular router.
-   Avoid bundling React or React DOM into the library; they should
    remain external/ peer dependencies according to the package
    configuration.
-   Be careful when importing Next.js-only modules such as `next/link`
    into a general-purpose UI package. Prefer accepting an
    `asChild`/render strategy or a normal element/link from the consumer
    if framework independence is required.
-   Ensure package build output and declaration files include the
    component.
-   Ensure required CSS is included and documented for consumers.

## 10. Build and verification checklist

For every new component:

1.  Create the component files using the standard structure.
2.  Add the component to its folder `index.ts`.
3.  Export it from `src/index.ts`.
4.  Run the package TypeScript check/build.
5.  Confirm declaration files are generated.
6.  Test importing it from the consuming Next.js application.
7.  Test light and dark themes.
8.  Test all variants, sizes, disabled/loading states, and interactions.
9.  Check keyboard and screen-reader accessibility.
10. Verify the component's Tailwind classes are present in the consumer
    build.

Example consumer import:

``` tsx
import { Alert, Button } from "@vnuiraguru/dashboard-ui";
import type { AlertProps, ButtonProps } from "@vnuiraguru/dashboard-ui";
```

## 11. Prompt template for generating the next component

Copy this prompt when asking an AI assistant to create another
component:

> Create a production-ready reusable `[ComponentName]` component for my
> `@vnuiraguru/dashboard-ui` package.
>
> Follow `README.md` (Dashboard UI Design System -- Component
> Development Guide) exactly. Use React, TypeScript, and Tailwind CSS
> v4. Use the existing design tokens for light/dark theme support. Do
> not introduce hardcoded color values or a component-level theme
> provider.
>
> Create the appropriate files under
> `packages/dashboard-ui/src/components/[lowercase-component-name]/`:
> `ComponentName.tsx`, `ComponentName.types.ts`,
> `ComponentName.styles.ts`, and `index.ts` where appropriate.
>
> Use named exports, accessible HTML/ARIA, typed props, sensible
> defaults, and `className` support. Add the public export to
> `packages/dashboard-ui/src/index.ts`. Keep React and React DOM
> external to the library bundle.
>
> Before finishing, check the existing project conventions and theme
> tokens rather than guessing. Do not overwrite or refactor unrelated
> components. Show the files changed, explain how to use the component,
> and list the build/test checks to run.

## 12. Definition of done

A component is ready when:

-   Its API is typed and documented.
-   It follows the folder and named-export conventions.
-   It uses existing theme tokens and works in light/dark mode.
-   It is accessible and keyboard-friendly.
-   It builds successfully with declarations.
-   It imports successfully from `@vnuiraguru/dashboard-ui`.
-   It does not introduce app-specific dependencies or break existing
    components.
