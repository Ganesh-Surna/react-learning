# React Notes: CSS Modules

CSS Modules help you write component-level CSS without global class name conflicts.

---

## What is a CSS Module?

A CSS Module is a normal CSS file with `.module.css` extension.

Example:

- `Button.module.css`
- `Card.module.css`

When imported, class names are scoped locally to that component.

---

## Why use CSS Modules?

1. No class name clashes

Two components can both use `.title` safely.

1. Better maintainability

Styles stay close to component logic.

1. Predictable styling

No accidental global override from another file.

1. Good for medium/large apps

As components grow, style isolation helps a lot.

---

## How CSS Modules work

You write:

```css
.title {
  color: red;
}
```

Build tool converts to something like:

```css
.title_a1b2c3 {
  color: red;
}
```

So browser sees unique generated class names.

---

## Basic usage in React

### 1) Create module file

```css
/* Button.module.css */
.btn {
  background: #1d4ed8;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
}
```

### 2) Import and use in component

```jsx
import styles from "./Button.module.css";

function Button() {
  return <button className={styles["btn"]}>Click</button>;
}

export default Button;
```

Rule:

- Use `className={styles["className"]}` (not `"className"` string directly).

### Caution: Prefer bracket notation as default

Use bracket notation everywhere:

- `styles["title"]`
- `styles["list-container"]`

Why this is safer:

- Dot notation fails for hyphenated class names like `list-container`.
- One notation style everywhere avoids switching between dot and bracket styles.

Examples:

- Dot notation (works only for simple names): `styles.title`
- Bracket notation (works for all names): `styles["title"]`, `styles["list-container"]`

---

## CSS Modules in your project pattern

You can keep:

- `Sreeja.css` for global/shared styles (if needed)
- `Sreeja.module.css` for component-scoped styles

Example:

```jsx
import styles from "./Sreeja.module.css";

function ProfileCard() {
  return (
    <div className={styles["card"] }>
      <h2 className={styles["title"]}>Sreeja</h2>
    </div>
  );
}
```

---

## Multiple classes

```jsx
<div className={`${styles["card"]} ${styles["shadow"]}`}>Hello</div>
```

Conditional class:

```jsx
<button className={isActive ? styles["active"] : styles["inactive"]}>
  Save
</button>
```

---

## Import multiple CSS Modules in one component

Yes, you can import multiple module files in the same component.  
Use different variable names for each import object.

Example:

```jsx
import styles1 from "./Profile.module.css";
import styles2 from "./Theme.module.css";

function ProfileCard({ darkMode }) {
  return (
    <div className={styles1["card"]}>
      <h2 className={styles1["title"]}>Sreeja</h2>
      <p className={darkMode ? styles2["darkText"] : styles2["lightText"]}>
        Welcome
      </p>
    </div>
  );
}
```

Why this works:

- Each module import is a separate object.
- `styles1` maps classes from `Profile.module.css`.
- `styles2` maps classes from `Theme.module.css`.

Tip:

- Use clear names like `profileStyles`, `themeStyles` in real projects for readability.

---

## Module with pseudo classes

```css
.btn {
  background: #2563eb;
}

.btn:hover {
  background: #1d4ed8;
}
```

Works normally because selector is still local.

---

## Global styles with CSS Modules

Sometimes you need global selectors (rare).

```css
:global(body) {
  margin: 0;
  font-family: Arial, sans-serif;
}
```

Use `:global` carefully. Prefer local styles by default.

---

## Naming conventions (recommended)

- File: `ComponentName.module.css`
- Classes: meaningful names like `.container`, `.title`, `.buttonPrimary`
- Keep one module per component (common approach)

---

## When to use normal CSS vs CSS Modules

Use CSS Modules for:

- Component-specific UI styles
- Reusable components
- Team projects to avoid conflicts

Use normal/global CSS for:

- CSS reset
- Global typography
- Root layout/body/html styles
- Utility classes shared app-wide

---

## Common mistakes and fixes

1. Wrong import style

- Wrong: `import "./Button.module.css"`  
- Right: `import styles from "./Button.module.css"`

1. Wrong class usage

- Wrong: `className="btn"`  
- Right: `className={styles["btn"]}`

1. Wrong file extension

- Must be `.module.css`, not `.css` for module behavior.

1. Typo in class name

- `styles["titel"]` (wrong) vs `styles["title"]` (right)

1. Expecting module class globally

- Module classes are local; other components cannot use them unless imported there.

---

## Quick checklist

- Did I name file as `*.module.css`?
- Did I import as `styles` (or any object name)?
- Am I using `className={styles["someClass"]}`?
- Are component styles local and global styles minimal?
- Did I avoid unnecessary `:global(...)`?

---

## Mini summary

CSS Modules = scoped CSS for React components.  
Use them to avoid style collisions and keep styles maintainable.  
Pattern: create `Component.module.css`, import as object, apply via `styles["className"]`.