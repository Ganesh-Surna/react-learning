# React Notes: Props

This note covers:

- Attributes and values in component usage
- How props become an object
- `props.property` access
- Object destructuring
- Direct destructuring in component parameters
- Default props

---

## 1) What are props?

Props (properties) are inputs passed from a parent component to a child component.

Think:

- Parent sends data
- Child receives data through `props`

Props are read-only in the child component.

---

## 2) Attributes and values (when calling a component)

When you use a component tag, you pass data like HTML attributes.

```jsx
<Welcome name="Sreeja" city="Hyderabad" age={22} />
```

Here:

- Attributes: `name`, `city`, `age`
- Values: `"Sreeja"`, `"Hyderabad"`, `22`

Rule:

- Strings can be in quotes.
- JS values use `{}`.

---

## 3) Props object (keys are attributes)

All passed attributes are collected into one object in child component.

```jsx
function Welcome(props) {
  console.log(props);
  return <h1>Hello</h1>;
}
```

For this usage:

```jsx
<Welcome name="Sreeja" city="Hyderabad" age={22} />
```

`props` becomes:

```js
{
  name: "Sreeja",
  city: "Hyderabad",
  age: 22
}
```

Important:

- Attribute names become object keys.

---

## 4) Access with `props.property`

Use dot notation to read each prop.

```jsx
function Welcome(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>City: {props.city}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}
```

This is the basic and clear approach.

---

## 5) Object destructuring inside component body

Instead of repeating `props.`, destructure once.

```jsx
function Welcome(props) {
  const { name, city, age } = props;

  return (
    <div>
      <h2>Name: {name}</h2>
      <p>City: {city}</p>
      <p>Age: {age}</p>
    </div>
  );
}
```

Benefit:

- Cleaner JSX, less repetition.

---

## 6) Direct destructuring in component parameters

You can destructure directly in function parameters.

```jsx
function Welcome({ name, city, age }) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <p>City: {city}</p>
      <p>Age: {age}</p>
    </div>
  );
}
```

This is a very common React pattern.

---

## 7) Default props

Default props are fallback values used when parent does not pass a prop.

### A) Default values in parameter destructuring (modern and recommended)

```jsx
function Welcome({ name = "Guest", city = "Unknown", age = 0 }) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <p>City: {city}</p>
      <p>Age: {age}</p>
    </div>
  );
}
```

### B) Using `defaultProps` (older pattern, still seen in codebases)

```jsx
function Welcome(props) {
  return <h2>Hello, {props.name}</h2>;
}

Welcome.defaultProps = {
  name: "Guest"
};
```

---

## 8) Different prop value types

```jsx
<Profile
  name="Sreeja" // name={"Sreeja"}
  age={22}
  isStudent={true}
  marks={[90, 85, 95]}
  address={{ city: "Hyderabad", pin: 500001 }}
/>
```

Props can be:

- String
- Number
- Boolean
- Array
- Object
- Function

---

## 9) Passing function as prop

Parent can pass a function to child (common for button click handlers).

```jsx
function Parent() {
  function greet() {
    alert("Hello from parent");
  }

  return <Child onGreet={greet} />;
}

function Child({ onGreet }) {
  return <button onClick={onGreet}>Greet</button>;
}
```

---

## 9.1) Spread object into props (`...object`)

Instead of passing each object key one by one as attributes, you can spread the whole object.

### A) Without spread (manual attributes)

```jsx
const user = {
  name: "Sreeja",
  city: "Hyderabad",
  age: 22
};

return <Welcome name={user.name} city={user.city} age={user.age} />;
```

### B) With spread (recommended when keys match)

```jsx
const user = {
  name: "Sreeja",
  city: "Hyderabad",
  age: 22
};

return <Welcome {...user} />;
```

How React treats this:

- `name` key becomes `name` prop attribute
- `city` key becomes `city` prop attribute
- `age` key becomes `age` prop attribute

So `<Welcome {...user} />` is equivalent to:

```jsx
<Welcome name="Sreeja" city="Hyderabad" age={22} />
```

### C) Merge spread props with extra props

```jsx
const user = { name: "Sreeja", city: "Hyderabad" };

return <Welcome {...user} age={22} />;
```

If same prop is repeated, the later/last one wins:

```jsx
<Welcome {...user} city="Warangal" />
```

Here `city` becomes `"Warangal"`.

Use this pattern when:

- You already have data as object
- Child prop names match object keys
- You want cleaner JSX and less repetition

---

## 10) Common mistakes and fixes

1. Wrong prop name

- Passed `fullName`, read `name` -> value becomes `undefined`.

1. Forgetting `{}` for JS values

- Wrong: `age="22"` (string)
- Right: `age={22}` (number)

1. Trying to modify props in child

- Props are read-only. Do not reassign them.

1. Destructuring wrong key

- If key doesn’t exist, value is `undefined`.

---

## 11) Quick checklist

- Did I pass props as attributes?
- Do attribute names match child keys exactly?
- Am I reading with `props.key` or destructuring correctly?
- Did I set fallback/default values where needed?
- Am I keeping props read-only in child?

---

## Mini summary

Props are how parent components pass data to child components.  
Attributes in JSX become keys in the `props` object.  
You can read props using `props.property`, destructure from `props`, or directly destructure in function parameters.  
Use default values/default props to handle missing data safely.