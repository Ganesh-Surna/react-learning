# React Notes: Function as Prop

This note covers:

- What "function as prop" means
- Why parent passes function to child
- `onClick={onAdd}` vs `onClick={(e) => onAdd(e)}`
- Passing custom data to parent function
- Passing both custom data and event object
- Common mistakes and best practices

---

## 1) What is function as prop?

A parent component can pass a function to a child component through props.

Child can call that function (usually on button click, input change, submit, etc.).

Think:

- Parent owns logic
- Child triggers logic

---

## 2) Why pass function as prop?

1. Child-to-parent communication

Child can "notify" parent when user interacts.

1. Reusability

Same child component can call different parent functions in different places.

1. Better separation

UI stays in child, business logic stays in parent.

---

## 3) Basic pattern

### Parent (`App.jsx`)

```jsx
function App() {
  function add() {
    console.log("Add called from child");
  }

  return <Welcome onAdd={add} />;
}
```

### Child (`Welcome.jsx`)

```jsx
function Welcome({ onAdd }) {
  return <button onClick={onAdd}>Click me</button>;
}
```

When button is clicked, child calls the function received from parent.

---

## 4) Why this works: direct handler vs arrow handler

In your code:

```jsx
<button onClick={onAdd}>Click me</button>
```

works like:

```jsx
<button
  onClick={(e) => {
    onAdd(e);
  }}
>
  Click me
</button>
```

Reason:

- React automatically passes click event object to `onClick` handler.
- If you give `onAdd` directly, React internally calls it with event when click happens.

So both forms are equivalent when you only need event.

---

## 5) Pass custom data to function prop

If you need to pass your own values (like `6`, `2`), use arrow function.

### Child (`Welcome.jsx`)

```jsx
<button
  onClick={(e) => {
    onAdd(6, 2);
  }}
>
  Click me
</button>
```

### Parent (`App.jsx`)

```jsx
function add(a, b) {
  console.log(a + b);
}
```

Why arrow function is needed:

- `onClick={onAdd(6, 2)}` is wrong (it runs immediately during render).
- `onClick={() => onAdd(6, 2)}` is correct (runs only on click).

---

## 6) Pass custom data + event together

If you need both values and event object:

### Child (`Welcome.jsx`)

```jsx
<button
  onClick={(e) => {
    onAdd(6, 2, e);
  }}
>
  Click me
</button>
```

### Parent (`App.jsx`)

```jsx
function add(a, b, e) {
  console.log(a + b);
  console.log("e:", e);
}
```

This gives full control:

- Your custom parameters (`a`, `b`)
- React event object (`e`)

---

## 7) Practical examples

### A) Delete item by id

```jsx
function Parent() {
  function handleDelete(id) {
    console.log("Delete id:", id);
  }

  return <Child onDelete={handleDelete} />;
}

function Child({ onDelete }) {
  return <button onClick={() => onDelete(101)}>Delete</button>;
}
```

### B) Submit with event + data

```jsx
function Child({ onSave }) {
  return (
    <button
      onClick={(e) => {
        onSave({ title: "React" }, e);
      }}
    >
      Save
    </button>
  );
}
```

---

## 8) Common mistakes and fixes

1. Calling function immediately in JSX

- Wrong: `onClick={onAdd(6, 2)}`
- Right: `onClick={() => onAdd(6, 2)}`

1. Forgetting to pass event when needed

- If parent expects event, send it from child: `(e) => onAdd(6, 2, e)`

1. Not passing function prop from parent

- Child gets `undefined`, click throws error.

1. Naming confusion

- Use clear names like `onAdd`, `onDelete`, `onSave`, `onGreet`.

---

## 9) Quick checklist

- Is parent passing a function prop?
- Is child receiving it correctly (`{ onAdd }`)?
- If only event needed, direct handler is fine (`onClick={onAdd}`)?
- If custom args needed, using arrow function?
- If both args and event needed, forwarding `e` explicitly?

---

## Mini summary

Function as prop is the standard React pattern for letting child components trigger parent logic.  
`onClick={onAdd}` and `onClick={(e) => onAdd(e)}` are equivalent for event forwarding.  
Use arrow handlers when you need to pass custom data, and include `e` too when both event and custom values are required.