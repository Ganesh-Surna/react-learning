# React Notes: JSX (What, Why, Rules)

JSX is one of the most important React concepts.  
It lets you write HTML-like UI inside JavaScript.

---

## 1) What is JSX?

JSX stands for **JavaScript XML**.

It is a syntax extension for JavaScript used in React to describe UI.

Example:

```jsx
const element = <h1>Hello JSX</h1>;
```

This looks like HTML, but it is written inside JavaScript.

---

## 2) Why JSX?

1. UI is easier to read

JSX is much cleaner than writing `React.createElement(...)` everywhere.

1. JavaScript + UI in one place

You can use variables, expressions, conditions, and loops directly in UI code.

1. Better developer experience

Code is more maintainable and easier to debug in component-based apps.

1. Powerful with components

You can compose custom components like HTML tags:

```jsx
<Header />
<ProfileCard />
<Footer />
```

---

## 3) JSX is not HTML (important)

JSX looks like HTML, but under the hood it is converted to JavaScript.

For example (conceptually):

```jsx
<h1>Hello</h1>
```

becomes:

```js
React.createElement("h1", null, "Hello");
```

Build tools (Vite/Babel) do this conversion.

---

## 4) Core JSX rules

### Rule 1: Return a single parent element

Wrong:

```jsx
return (
  <h1>Hello</h1>
  <p>Welcome</p>
);
```

Right:

```jsx
return (
  <div>
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
);
```

Or use Fragment:

```jsx
return (
  <>
    <h1>Hello</h1>
    <p>Welcome</p>
  </>
);
```

---

### Rule 2: Close all tags

JSX requires proper closing.

```jsx
<img src="photo.png" alt="Profile" />
<input type="text" />
<br />
```

---

### Rule 3: Use `className` instead of `class`

`class` is reserved in JavaScript, so React uses `className`.

```jsx
<h1 className="title">Hello</h1>
```

---

### Rule 4: Use camelCase for most attributes

Examples:

- `onClick` (not `onclick`)
- `tabIndex` (not `tabindex`)
- `htmlFor` (not `for`)

```jsx
<label htmlFor="email">Email</label>
<input id="email" tabIndex={1} />
```

---

### Rule 5: JavaScript expressions go inside `{}`

```jsx
const name = "Sreeja";
const age = 22;

return <h2>{name} - {age}</h2>;
```

You can place:

- Variables
- Function calls
- Math expressions
- Ternary expressions

---

### Rule 6: Statements are not allowed directly in JSX

You cannot write `if`, `for`, `switch` directly inside JSX braces.

Wrong:

```jsx
<div>{if (isLoggedIn) "Welcome"}</div>
```

Right:

- Use ternary: `{isLoggedIn ? "Welcome" : "Please login"}`
- Or use `if` before `return`

---

### Rule 7: Inline styles are objects

```jsx
<h2 style={{ color: "blue", fontSize: "24px" }}>Hello</h2>
```

Notes:

- Style keys are camelCase (`fontSize`)
- Values are usually strings (or numbers for some properties)

---

## 5) Embedding expressions in JSX

```jsx
const firstName = "Ram";
const lastName = "Kumar";
const marks = [90, 95, 88];

return (
  <div>
    <h2>{firstName + " " + lastName}</h2>
    <p>Total: {marks[0] + marks[1] + marks[2]}</p>
    <p>{marks.length > 2 ? "Good performance" : "Needs improvement"}</p>
  </div>
);
```

---

## 6) JSX with objects and arrays

You cannot render a whole object directly.

Wrong:

```jsx
const user = { name: "Sreeja", age: 22 };
return <h1>{user}</h1>;
```

Right:

```jsx
const user = { name: "Sreeja", age: 22 };
return <h1>{user.name}</h1>;
```

Arrays are usually rendered with `map()`:

```jsx
const fruits = ["Apple", "Banana", "Orange"];

return (
  <ul>
    {fruits.map((fruit, index) => (
      <li key={index}>{fruit}</li>
    ))}
  </ul>
);
```

---

## 7) Common mistakes and fixes

1. Returning multiple sibling elements without wrapper

- Fix: wrap with `<div>` or `<>...</>`

1. Using `class` instead of `className`

- Fix: always use `className`

1. Using invalid attribute naming

- Fix: use camelCase (`onClick`, `htmlFor`)

1. Trying to render full object directly

- Fix: render specific properties like `user.name`

1. Forgetting closing tags

- Fix: close all JSX tags, including self-closing tags

---

## 8) Quick checklist

- Single parent element returned?
- All tags properly closed?
- `className` used (not `class`)?
- JS expressions wrapped in `{}`?
- Avoided statements directly inside JSX?
- Object/array rendering handled correctly?

---

## Mini summary

JSX is a React syntax that lets you write HTML-like UI in JavaScript.  
It improves readability and makes component-based development easier.  
Follow JSX rules (single parent, closed tags, `className`, camelCase attrs, `{}` for expressions) to avoid common errors.