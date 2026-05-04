# React Error Log

Use this file to keep track of runtime/build errors while learning React.
Keep every entry self-contained in markdown (no file path references), so notes stay valid even if component code changes.

---

## 2026-04-27 - Objects are not valid as a React child

### Error message

`Uncaught Error: Objects are not valid as a React child (found: object with keys {name, age, city}). If you meant to render a collection of children, use an array instead.`

### Related code

```jsx
const person = {
  name: "John",
  age: 20,
  city: "New York"
};

<h2>{person}</h2>
```

### Why it happened

React cannot directly render a plain JavaScript object in JSX.  
`{person}` is an object, and JSX expects renderable values like string, number, React element, or arrays of elements.

### Fix options

- Render a single property: `<h2>{person.name}</h2>`
- Render multiple properties as text:
  - `<h2>{person.name} - {person.age} - {person.city}</h2>`
- Convert object to string for debugging:
  - `<pre>{JSON.stringify(person, null, 2)}</pre>`

### Notes

Use this checklist whenever a similar error appears:
- Check what is inside `{...}` in JSX.
- If it is an object, render a property or map/format it first.

---

## 2026-04-27 - Functions are not valid as a React child

### Error message

`Functions are not valid as a React child. This may happen if you return greet instead of <greet /> from render. Or maybe you meant to call this function rather than return it.`

### Related code

```jsx
function App() {
  function greet() {
    return "Hello React";
  }

  return (
    <>
      <h1>{greet}</h1>
    </>
  );
}
```

### Why it happened

In JSX, `{greet}` passes the function itself, not the result of the function.  
React cannot render a function object directly as UI content.

### Fix

Call the function in JSX so React receives a string/value:

```jsx
<h1>{greet()}</h1>
```

### Extra valid alternatives

- Direct text without function:
  - `<h1>Hello React</h1>`
- Store the value first:
  - `const message = greet();` then `<h1>{message}</h1>`

### Notes

When using `{...}` in JSX:
- `{greet}` -> function reference (not renderable as text)
- `{greet()}` -> function output (renderable if it returns string/number/element)

