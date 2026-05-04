# React Notes: Fundamentals and App Setup

React is a JavaScript library for building user interfaces (UI), especially component-based web apps.

---

## What is React?

React helps you build UI using **components**.

A component is a reusable UI block, like:

- Navbar
- Button
- Product Card
- Form

Instead of writing one huge HTML page, you split UI into small reusable pieces.

---

## Why React?

1. Reusability

Write a component once and use it many times.

1. Declarative UI

You describe *what UI should look like* for a given state, React updates the DOM.

1. Better state management

React makes handling changing data easier than manual DOM updates.

1. Ecosystem and community

Huge ecosystem: routing, forms, state libraries, testing tools, etc.

1. Good developer experience

Fast refresh, component architecture, strong tooling support.

---

## SPA (Single Page Application)

A SPA loads one HTML page once, then updates content dynamically without full page reload for each route.

In traditional multi-page apps:

- Every navigation usually requests a new HTML page from server.

In SPA:

- Browser loads one main page.
- JavaScript handles route changes.
- UI updates happen inside the same page.

Benefits:

- Faster navigation feel
- App-like experience
- Better client-side interactivity

---

## DOM vs Virtual DOM

### DOM

DOM (Document Object Model) is the browser's tree representation of HTML.

Direct DOM updates are relatively expensive when frequent and large.

### Virtual DOM

Virtual DOM is a lightweight JavaScript object representation of the real DOM.

React creates and updates this Virtual DOM first, then updates only necessary parts in real DOM.

---

## How React works (high level)

1. You write JSX in components.
2. React creates Virtual DOM tree from components.
3. When state/props change, React creates a new Virtual DOM tree.
4. React compares old and new Virtual DOM trees (using diffing algorithm).
5. React updates only changed parts in real DOM.

This process keeps UI updates efficient.

---

## Reconciliation

Reconciliation is React's process of deciding what changed between renders.

When data changes:

- React re-renders affected component tree in memory.
- Compares previous and new Virtual DOM.
- Computes minimal required DOM operations.
- Applies updates to real DOM.

So reconciliation = "find differences and update efficiently".

---

## Diffing Algorithm (React heuristic rules)

A full tree comparison can be costly, so React uses fast heuristics:

1. Different element types -> replace subtree

If `<div>` becomes `<span>`, React rebuilds that subtree.

1. Same type element -> update changed attributes

If type is same, React reuses node and updates changed props/style/class.

1. List items need stable `key`

For arrays, React uses `key` to identify each item and avoid unnecessary re-renders.

Example:

```jsx
{users.map((user) => (
  <li key={user.id}>{user.name}</li>
))}
```

Without proper keys, React may update inefficiently or cause UI bugs in dynamic lists.

---

## React App Setup (Modern Way) using Vite

Vite is a modern frontend build tool with very fast dev server startup and hot module replacement.

### Create app

```bash
npm create vite@latest my-react-app
```

Choose:

- Framework: React
- Variant: JavaScript (or TypeScript)

Then:

```bash
cd my-react-app
npm install
npm run dev
```

Open browser URL shown in terminal (usually `http://localhost:5173`).

---

## Project structure (important files)

After Vite React setup, you typically see:

- `index.html`
- `src/main.jsx`
- `src/App.jsx`

Let's understand how these connect.

---

## How `index.html` works

`index.html` is the single HTML entry page for your SPA.

Typical content:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite + React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Key points:

- `<div id="root"></div>` is where React app is mounted.
- Script loads `main.jsx` as module entry.

---

## How `main.jsx` works

`main.jsx` is the React entry point.

Typical content:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

What it does:

- Finds the `root` element in `index.html`.
- Creates React root (`createRoot`).
- Renders `<App />` into that root.
- `StrictMode` helps detect potential issues in development.

---

## How `App.jsx` works

`App.jsx` is the main top-level UI component.

Typical content:

```jsx
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>My first React app with Vite.</p>
    </div>
  );
}

export default App;
```

`App.jsx` usually:

- Defines primary layout
- Renders child components
- Holds top-level state or routes (in bigger apps)

---

## Full flow: from load to UI

1. Browser loads `index.html`.
2. `index.html` loads `/src/main.jsx`.
3. `main.jsx` mounts React app in `#root`.
4. React renders `App.jsx`.
5. UI appears in browser.
6. On state updates, React runs reconciliation and updates only changed DOM parts.

---

## Mini summary

React is a component-based UI library that powers SPAs efficiently using Virtual DOM, reconciliation, and diffing heuristics.  
With Vite, setup is fast and clean: `index.html` provides mount point, `main.jsx` bootstraps React, and `App.jsx` defines your core UI.