# React Notes: Conditional Rendering

This note covers:

- Why conditional rendering is needed
- `if (...) return ...`
- `if / else`
- `if (loading)`, `if (error)` early returns
- Ternary operator
- Logical AND (`&&`)
- Multiple conditions
- Conditional class/text
- Common mistakes

---

## 1) What is conditional rendering?

Conditional rendering means showing different UI based on a condition.

Example situations:

- User logged in vs logged out
- Data loading vs loaded
- API success vs error
- Empty list vs list with items

---

## 2) Basic `if` with early return

Use a normal JavaScript `if` before `return` to render different JSX.

```jsx
function WelcomeMessage({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h2>Welcome back!</h2>;
  }

  return <h2>Please login.</h2>;
}
```

---

## 3) `if / else` style

Same idea, written with explicit `else`.

```jsx
function UserStatus({ isOnline }) {
  if (isOnline) {
    return <p>User is online</p>;
  } else {
    return <p>User is offline</p>;
  }
}
```

---

## 4) `if (loading)` and `if (error)` pattern (very common)

This is common in API/data fetching components.

```jsx
function UserProfile({ loading, error, user }) {
  if (loading) return <p>Loading user...</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  if (!user) return <p>No user data found.</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
```

Why this is good:

- Handles edge states first
- Main success UI stays clean at bottom

---

## 5) Ternary operator (`condition ? A : B`)

Best for simple two-way UI decisions inside JSX.

```jsx
function ThemeText({ darkMode }) {
  return <h3>{darkMode ? "Dark Mode On" : "Light Mode On"}</h3>;
}
```

Button label example:

```jsx
function SubmitButton({ saving }) {
  return <button>{saving ? "Saving..." : "Save"}</button>;
}
```

---

## 6) Logical AND (`&&`) for show/hide

Render something only when condition is true.

```jsx
function CartInfo({ itemCount }) {
  return (
    <div>
      <h2>My Cart</h2>
      {itemCount > 0 && <p>You have {itemCount} items.</p>}
    </div>
  );
}
```

If condition is false, React renders nothing for that part.

---

## 7) Multiple conditions

You can combine conditions with `&&`, `||`, and parentheses.

```jsx
function Dashboard({ isLoggedIn, isAdmin }) {
  if (!isLoggedIn) return <p>Please login.</p>;

  return (
    <div>
      <h2>Dashboard</h2>
      {isAdmin ? <p>Admin controls enabled.</p> : <p>User view enabled.</p>}
    </div>
  );
}
```

---

## 8) Empty list vs list data

Very common while rendering arrays.

```jsx
function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <ul>
      {products.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

---

## 9) Conditional className/text

Conditions can control style and labels too.

```jsx
function StatusBadge({ active }) {
  return (
    <span className={active ? "badge-active" : "badge-inactive"}>
      {active ? "Active" : "Inactive"}
    </span>
  );
}
```

---

## 10) Store JSX in variable (optional pattern)

Useful when JSX blocks are bigger.

```jsx
function AuthPanel({ isLoggedIn }) {
  let content;

  if (isLoggedIn) {
    content = <button>Logout</button>;
  } else {
    content = <button>Login</button>;
  }

  return <div>{content}</div>;
}
```

---

## 11) Nested ternary (use carefully)

Possible, but can reduce readability when overused.

```jsx
function ResultMessage({ loading, error, data }) {
  return loading ? (
    <p>Loading...</p>
  ) : error ? (
    <p>Error: {error}</p>
  ) : data ? (
    <p>Data loaded successfully.</p>
  ) : (
    <p>No data.</p>
  );
}
```

Tip:

- Prefer `if (loading) return ...` style when logic becomes complex.

---

## 12) Full practical example (loading, error, success)

```jsx
function Orders({ loading, error, orders }) {
  if (loading) return <p>Loading orders...</p>;
  if (error) return <p>Failed to load orders: {error}</p>;
  if (!orders || orders.length === 0) return <p>No orders found.</p>;

  return (
    <div>
      <h2>Orders</h2>
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            {order.item} - {order.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Common mistakes and fixes

1. Using `if` directly inside JSX

- Wrong:

```jsx
return (
  <div>
    {if (isLoggedIn) { <h1>Welcome</h1> }}
  </div>
);
```

- Right: use ternary/`&&` inside JSX, or use `if` before `return`.

1. Forgetting fallback UI for loading/error

- Always handle `loading`, `error`, and empty state when data is async.

1. Too many nested ternaries

- Hard to read. Move logic to `if` returns or helper variables.

1. Missing keys in conditional list rendering

- When rendering lists, still use stable `key`.

---

## Quick checklist

- Is condition simple? -> use ternary
- Show only when true? -> use `&&`
- Complex state flow (`loading/error/data`)? -> use early `if` returns
- Lists handled for empty and success states?
- Is code readable (not overly nested)?

---

## Mini summary

Conditional rendering in React is just JavaScript logic plus JSX.  
Use early `if` returns for complex states (`loading`, `error`, empty data), ternary for two-way choices, and `&&` for show/hide blocks.  
Choose the pattern that keeps your component clear and easy to maintain.