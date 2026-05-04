# React Notes: Why State?

This note explains:

- Normal variable counter with button click
- Why console value updates but UI does not update
- What state is
- Why state is needed in React
- How `useState` works with clear examples

---

## 1) First try: normal variable counter

Suppose we write this in a component:

```jsx
function Counter() {
  let count = 0;

  function increaseCount() {
    count = count + 1;
    console.log("Updated count:", count);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={(e)=>{
         increaseCount()
       }}>
        Increase
       </button>
    </>
  );
}
```

### What we expect

When button is clicked:

- `count` should become `1`, `2`, `3`...
- UI should show new value

### What actually happens

- Console logs updated values
- But UI often stays same (or behaves unexpectedly)

---

## 2) Why UI does not show updated value (important)

In React, changing a normal variable does **not** automatically tell React to re-render.

React updates UI when it knows something important changed.
For component data, React tracks that through **state**.

So with a normal variable:

- value can change in JavaScript memory
- but React is not notified properly for UI update

That is why:

- console can show updated value
- UI can still look old

---

## 3) Then what is State?

State is component data managed by React, where:

- value is stored by React
- when value changes via setter, React re-renders component
- UI gets fresh value automatically

Simple definition:

State = data that can change over time and should update the UI.

---

## 4) Why we need State

Use state when UI depends on changing data:

- counters
- form input values
- list add/delete/update
- API loaded data
- show/hide sections

Without state:

- data changes may not reflect in UI
- behavior becomes confusing

With state:

- React knows when to re-render
- UI and data stay in sync

---

## 5) Correct counter using `useState`

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  return (
    <>
      <h2>Count: {count}</h2>
      {/* <button onClick={increaseCount}>Increase</button> */}
       <button onClick={(e)=>{
         increaseCount()
       }}>
        Increase
       </button>
    </>
  );
}
```

Now button click updates both:

- value in React state
- value in UI

---

## 6) How `useState` works

`const [count, setCount] = useState(0);`

Breakdown:

- `count` -> current state value
- `setCount` -> function to update that value
- `0` -> initial value

When `setCount(newValue)` is called:

1. React stores new state value
2. React schedules re-render
3. Component runs again
4. JSX displays latest `count`

---

## 7) Real mental model

Think:

- Normal variable = notebook in your hand (React does not track changes)
- State variable = value saved in React system (React tracks and refreshes UI)

So for anything visible in UI and changeable by user action, prefer state.

---

## 8) One more good practice

When next value depends on previous value, use functional update:

```jsx
setCount((prevCount) => prevCount + 1);
```

This is safer for multiple quick updates.

---

## 9) Connection to your current list example

In your `App.jsx`, you currently create updated arrays with `map` and `filter` and log them.
That is good logic.

Next step is:

- keep `fruits` and `flowers` in state
- call `setFruits(...)` / `setFlowers(...)`

Then delete/update button clicks will visually update the UI too.

---

## Mini summary

Normal variables can change and print in console, but React may not re-render UI from that alone.
State is React-managed changing data.
Using `useState` + setter function is the standard way to keep UI synced with data changes.