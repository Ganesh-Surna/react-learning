# React Notes: Components Inside Components

This note covers:
- How to call one component inside another
- Why component names start with a capital letter
- Difference between normal HTML tags and React component tags

---

## 1) What is "components inside components"?

In React, a component can render another component.

Example idea:
- `App` (parent component)
- `Header`, `ProfileCard`, `Footer` (child components)

`App` combines them to build the page UI.

---

## 2) Basic example

```jsx
function Header() {
  return <h1>Welcome</h1>;
}

function Footer() {
  return <p>Copyright 2026</p>;
}

function App() {
  return (
    <>
      <Header />
      <p>Main content here...</p>
      <Footer />
    </>
  );
}
```

What happens:
- React renders `App`
- Inside `App`, it sees `<Header />` and `<Footer />`
- Then it renders those child components

---

## 3) Why component names start with a capital letter?

React uses naming to decide what a tag means:

- Lowercase tag (`div`, `p`, `h1`) -> HTML element
- Capitalized tag (`Header`, `UserCard`) -> React component

If you write:

```jsx
<header />
```

React treats it like an HTML tag, not your custom component.

So always use PascalCase (capital first letter) for component names:
- `Header`
- `UserProfile`
- `ListOfObjects`

---

## 4) HTML tag vs Component tag

### Normal HTML tag

```jsx
<div>Hello</div>
```

- Built-in browser element
- Must be lowercase
- No import needed

### Component tag

```jsx
<Greeting />
```

- Custom React function/component
- Must start with capital letter
- Usually imported from another file (or defined above in same file)

---

## 5) Calling components from another file

### `Greeting.jsx`

```jsx
function Greeting() {
  return <h2>Hello from Greeting component</h2>;
}

export default Greeting;
```

### `App.jsx`

```jsx
import Greeting from "./Greeting";

function App() {
  return (
    <div>
      <h1>App Component</h1>
      <Greeting />
    </div>
  );
}

export default App;
```

---

## 6) Reusing same component multiple times

You can call the same component many times:

```jsx
function Card() {
  return <div>Simple card</div>;
}

function App() {
  return (
    <>
      <Card />
      <Card />
      <Card />
    </>
  );
}
```

This is one major benefit of component-based UI: reuse.

---

## 7) Common mistakes and fixes

1. Using lowercase for custom component
- Wrong: `<greeting />`
- Right: `<Greeting />`

2. Forgetting export/import
- If component is in another file, export it and import correctly.

3. Calling function directly in JSX style
- Prefer component usage: `<Greeting />`
- Not typical for UI rendering: `{Greeting()}`

4. Confusing HTML tag with component
- `<section>` is HTML
- `<Section>` is component (if you created/imported it)

---

## 8) Quick checklist

- Is custom component name capitalized?
- Is it exported from its file?
- Is it imported where used?
- Am I using component as `<MyComponent />`?
- Did I use lowercase only for HTML tags?

---

## Mini summary

React UIs are built by combining small components inside bigger components.  
Use lowercase tags for HTML and Capitalized tags for custom components.  
If component is in another file: export it, import it, then render with `<ComponentName />`.
