# React Notes: Component Split, Import/Export, and Function Props Flow

This note is based on your `project2/src/App.jsx`, `FruitsList.jsx`, and `FlowersList.jsx`.

Use this as a step-by-step revision guide for:

- Building UI in components
- Splitting code into files
- `export` and `import`
- Passing attributes (props)
- Passing functions as props
- Calling parent functions from child components

---

## 1) Big Picture: What this code is doing

`App.jsx` is the parent component.

It keeps two arrays:

- `fruits`
- `flowers`

It also defines action functions:

- delete fruit
- update fruit count
- delete flower
- update flower count

Then it renders two child components:

- `FruitsList`
- `FlowersList`

And sends data + functions to each child through props.

---

## 2) Step-by-step learning path (how to write this from scratch)

Follow this exact order while practicing.

### Step 1: Start with one parent component (`App`)

Create `App.jsx` and write:

- a basic component function
- two arrays (`fruits`, `flowers`)
- simple JSX return

Goal: Understand parent owns the data.

### Step 2: Create child components in separate files

Create:

- `src/components/FruitsList.jsx`
- `src/components/FlowersList.jsx`

Each child should:

- receive props
- loop using `map`
- render each item

Goal: Learn component splitting for readability and reuse.

### Step 3: Export child components

At bottom of each child file:

```jsx
export default FruitsList;
```

and

```jsx
export default FlowersList;
```

Goal: Make component available to other files.

### Step 4: Import child components into parent

At top of `App.jsx`:

```jsx
import FruitsList from "./components/FruitsList";
import FlowersList from "./components/FlowersList";
```

Goal: Connect split files back into one screen.

### Step 5: Pass data as attributes (props)

In parent return:

```jsx
<FruitsList arr={fruits} ... />
<FlowersList arr={flowers} ... />
```

In child function params:

```jsx
function FruitsList({ arr = [] }) { ... }
```

Goal: Parent -> Child data flow.

### Step 6: Write action functions in parent

In `App.jsx`, create functions like:

- `deleteFruitItem(fruit)`
- `updateFruitItem(fruit)`

and same for flowers.

Goal: Keep business logic in parent.

### Step 7: Pass parent functions to child as props

Parent sends:

```jsx
<FruitsList
  arr={fruits}
  onDeleteItem={deleteFruitItem}
  onUpdateItem={updateFruitItem}
/>
```

Child receives:

```jsx
function FruitsList({ arr = [], onDeleteItem = () => {}, onUpdateItem = () => {} }) { ... }
```

Goal: Learn "function as prop" pattern.

### Step 8: Call parent functions from child button click

Inside child map:

```jsx
<button onClick={(e) => onDeleteItem(fruit)}>Delete</button>
<button onClick={(e) => onUpdateItem(fruit)}>Update</button>
```

Goal: Child triggers, parent handles.

This is child-to-parent communication in React.

---

## 3) Why this architecture is important

### Parent (`App`)

- Owns state/data source (currently arrays)
- Owns logic (delete/update handlers)
- Sends data and handlers down

### Child (`FruitsList` / `FlowersList`)

- Focuses on display UI
- Triggers events
- Does not own main logic

This gives cleaner, scalable code.

---

## 4) Flow of one click (Delete example)

1. User clicks Delete button in child
2. Child runs `onDeleteItem(fruit)`
3. That function is actually parent's `deleteFruitItem`
4. Parent filters array and creates new result
5. Result is logged now (`console.log`)

Important note:
In your current code, arrays are plain constants, not React state.
So UI does not re-render after delete/update yet.
You only see changed arrays in console.

---

## 5) Current code behavior and next improvement

### Current behavior

- Logic works and prints transformed arrays
- UI remains same after click

### Why

- `fruits` and `flowers` are not in `useState`

### Next level (what to study next)

Convert to state:

- `const [fruits, setFruits] = useState([...])`
- `const [flowers, setFlowers] = useState([...])`

Then in handlers:

- `setFruits(updatedArray)`
- `setFlowers(updatedArray)`

Then clicks will update UI visually.

---

## 6) Return new array vs update original array (very important)

Your `App.jsx` comments are exactly pointing to an important concept:

- Sometimes we create and return a **new array**
- Sometimes we **mutate/update the original array**

Both are valid in JavaScript, but usage depends on context.

### A) Return new array (immutable style) -> preferred in React state updates

Use methods like:

- `filter` for delete
- `map` for update

Examples from your code idea:

- Delete: `const deletedFruits = fruits.filter(...)`
- Update: `const updatedFruits = fruits.map(...)`

Why this is preferred (especially for React):

- React state should be treated as immutable
- New reference helps React detect change and re-render
- Safer and easier to reason about

Use this pattern when:

- you use `useState`
- you need predictable UI updates
- you want clean, bug-resistant React code

### B) Update original array directly (mutable style) -> mostly non-React or special cases

Possible methods (as in your comments):

- assign back with `let` variable (`fruits = deletedFruits`)
- mutate with `splice`
- mutate objects with `forEach`

Examples:

- delete with `findIndex + splice`
- update count inside `forEach`

When this can be acceptable:

- plain JavaScript scripts
- algorithm practice
- situations where mutation is intentionally controlled

Why to avoid this for React state updates:

- direct mutation can prevent proper re-render behavior
- debugging becomes harder
- side effects are easier to introduce

### Practical rule for your learning path

- **For React state updates:** mostly use `map` and `filter` (new array approach)
- **For JS concept understanding:** also learn `splice`, `forEach`, reassignment to know alternatives

So your current code comments are excellent:

- they show both methods
- they indicate that `map`/`filter` are the main React-friendly pattern
- they prepare you for the next topic (`useState`)

---

## 7) Props and attributes quick revision

In JSX, these are attributes:

- `arr={fruits}`
- `onDeleteItem={deleteFruitItem}`
- `onUpdateItem={updateFruitItem}`

In React we call them props in child component.

Props can carry:

- values (array, string, number, boolean)
- functions

Function props are the key for event communication.

---

## 8) Import/Export quick revision

### Default export

Each child uses default export:

```jsx
export default FlowersList;
```

### Default import

Parent imports without braces:

```jsx
import FlowersList from "./components/FlowersList";
```

Rule:

- `export default X` -> `import X from "..."`

---

## 9) Common mistakes to avoid

1. Calling function immediately in JSX

- Wrong: `onClick={onDeleteItem(fruit)}`
- Right: `onClick={() => onDeleteItem(fruit)}`

1. Forgetting to pass prop from parent

- Child gets `undefined`, click can break

1. Doing all UI and logic in one giant file

- Hard to maintain; split components early

1. Not giving fallback defaults in child props

- Your pattern `onDeleteItem=()=>{}` is safe for learning/demo

---

## 10) Practice checklist (repeat until natural)

- Create parent + child files
- `export default` in child
- `import` in parent
- Pass array prop
- Render list with `map`
- Pass function props
- Call function prop on button click
- Trace click flow parent-child-parent
- Convert arrays to `useState` and re-test

---

## Mini summary

Your code is a strong foundation for React component architecture.
`App` is the controller (data + logic), children are presenters (UI + triggers).
By splitting files, using import/export, passing props, and calling function props from child events, you are following core React patterns correctly.