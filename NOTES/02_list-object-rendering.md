# React Notes: Rendering Objects and Lists

This note covers:

- Object key-values
- Nested objects
- Lists (strings, numbers)
- List of objects
- List inside object
- Nested list inside each object

---

## 1) Render a simple object (key-values)

React cannot render a full object directly (`{person}` gives an error).  
Render individual properties instead.

```jsx
const person = { name: "Ram", age: 20 };

return (
  <>
    <h1>{person.name}</h1>
    <p>{person.age}</p>
  </>
);
```

Rule:

- Use `object.key` (or destructuring) in JSX.
- Do not place the entire object directly inside `{}`.

---

## 2) Render a nested object

Access nested values using dot notation.

```jsx
const person = {
  name: "Ram",
  address: {
    city: "Siddipet",
    village: "Veerannapet",
    pinCode: 506224
  }
};

return (
  <>
    <p>Name: {person.name}</p>
    <p>City: {person.address.city}</p>
    <p>Village: {person.address.village}</p>
    <p>Pin Code: {person.address.pinCode}</p>
  </>
);
```

Tip:

- Keep property names consistent (`pinCode` vs `pincode`).

---

## 2.1) Safe property access (optional chaining)

Sometimes object data may be missing (for example, API response not loaded yet).  
Direct access like `person.address.city` can crash if `address` is undefined.

Use optional chaining to safely read values:

- `object?.key`
- `object?.key1?.key2`

### A) Safe single-level access: `object?.key`

```jsx
const user = { name: "Sreeja" };

return (
  <>
    <p>Name: {user?.name}</p>
    <p>Age: {user?.age}</p>
  </>
);
```

Here `user?.age` safely returns `undefined` instead of throwing an error.

### B) Safe nested access: `object?.key1?.key2`

```jsx
const person = {
  name: "Ram",
  address: {
    city: "Siddipet"
  }
};

return (
  <>
    <p>Name: {person?.name}</p>
    <p>City: {person?.address?.city}</p>
    <p>Village: {person?.address?.village}</p>
  </>
);
```

If `address` is missing, `person?.address?.city` will not crash.

### C) Safe access with fallback: `object?.key1?.key2 || "No value"`

```jsx
const employee = {
  id: 101,
  profile: {
    department: "Engineering"
  }
};

return (
  <>
    <p>Department: {employee?.profile?.department || "No value"}</p>
    <p>Manager: {employee?.profile?.manager?.name || "No value"}</p>
    <p>Location: {employee?.profile?.location || "No value"}</p>
  </>
);
```

Useful pattern:

- `user?.contact?.email || "No value"`
- `product?.details?.brand || "No value"`

---

## 3) Render a list of strings

Use `.map()` and return JSX for each item.

```jsx
const fruits = ["Apple", "Banana", "Orange"];

return (
  <div>
    {fruits.map((fruit, index) => (
      <p key={index}>{fruit}</p>
    ))}
  </div>
);
```

Rule:

- Add a `key` to each rendered item.

---

## 4) Render a list of numbers

Same pattern as strings.

```jsx
const marks = [95, 88, 76, 100];

return (
  <ul>
    {marks.map((mark, index) => (
      <li key={index}>{mark}</li>
    ))}
  </ul>
);
```

---

## 5) Render a list of objects

Use each object field in JSX and prefer a stable unique key (like `id`).

```jsx
const products = [
  { id: 1, name: "Apple", price: 100 },
  { id: 2, name: "Banana", price: 200 }
];

return (
  <ul>
    {products.map((item) => (
      <li key={item.id}>
        {item.name} - {item.price}
      </li>
    ))}
  </ul>
);
```

Best practice:

- Put `key` on the top-level element returned by `map()`.

Helpful alternative (object destructuring):

- You can destructure inside `map()` to avoid writing `item.property` repeatedly.

```jsx
const products = [
  { id: 1, name: "Apple", price: 100 },
  { id: 2, name: "Banana", price: 200 }
];

return (
  <ul>
    {products.map((item) => {
      const { id, name, price } = item; // ✅

      return (
        <li key={id}>
          {name} - {price}
        </li>
      );
    })}
  </ul>
);
```

Both are valid:

- Regular: `item.name`, `item.price`
- Destructuring: `const { name, price } = item`

---

## 6) Render list inside an object

When an object has an array field, map that array.

```jsx
const person = {
  name: "Ram",
  hobbies: ["Playing cricket", "Reading books", "Watching movies"]
};

return (
  <>
    <h2>{person.name}</h2>
    {person.hobbies.map((hobby, index) => (
      <p key={index}>{hobby}</p>
    ))}
  </>
);
```

---

## 7) Render nested list inside each object

Example: each product has its own `packages` array.

```jsx
const arr = [
  { id: 1, name: "apple", price: 100, packages: ["1kg", "2kg", "3kg"] },
  { id: 2, name: "banana", price: 200, packages: ["1kg", "2kg", "3kg"] }
];

return (
  <ul>
    {arr.map((item) => (
      <li key={item.id}>
        <h3>{item.name} - {item.price}</h3>
        {item.packages.map((pack, idx) => (
          <p key={idx}>{pack}</p>
        ))}
      </li>
    ))}
  </ul>
);
```

---

## Common mistakes and fixes

1. Rendering object directly

- Wrong: `<h1>{person}</h1>`
- Right: `<h1>{person.name}</h1>`

1. Forgetting to call a function

- Wrong: `<h1>{greet}</h1>`
- Right: `<h1>{greet()}</h1>`

1. Missing `key` in lists

- Add `key` to the first element returned in `map()`.

1. Wrong place for `key`

- Put `key` on `<li>`/`<div>` returned by `map`, not on child elements inside it.

---

## Quick checklist while rendering

- Is this value a string/number/JSX? (renderable)
- If it is an object, am I using a specific property?
- If it is an array, am I using `map()`?
- Does every mapped item have a `key`?
- For object arrays, am I using a stable key like `id`?

