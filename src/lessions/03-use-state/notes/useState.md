# React useState Hook

# Part 1: Learning Notes

## 1. What is useState in React?

`useState` is a React Hook that allows us to store and manage data inside a functional component.

In simple words, `useState` helps us store a value and update it whenever we need it.

For example, imagine we have a counter application:

- Initially, the counter value is `0`.
- When we click the Increment button, the value becomes `1`.
- When we click again, the value becomes `2`.

React updates the UI when the state changes.

**Remember:** We use `useState` when we want React to remember a value and update the screen when that value changes.

---

## 2. What are React Hooks?

React Hooks are special functions that allow functional components to use React features.

Some commonly used React Hooks are:

| Hook          | Purpose                                         |
| ------------- | ----------------------------------------------- |
| `useState`    | Manage component state                          |
| `useEffect`   | Handle side effects                             |
| `useContext`  | Share data between components                   |
| `useRef`      | Reference DOM elements and store mutable values |
| `useMemo`     | Cache calculated values                         |
| `useCallback` | Cache function definitions                      |
| `useReducer`  | Manage state using a reducer function           |

---

## 3. useState Syntax

The basic syntax of `useState` is:

```tsx
const [state, setState] = useState(initialValue);
```

Let's understand each part:

- `useState`: React Hook used to manage state.
- `state`: Stores the current state value.
- `setState`: Function used to update the state.
- `initialValue`: Starting value of the state.

Example:

```tsx
const [count, setCount] = useState(0);
```

Here:

- `count` stores the current value.
- `setCount` updates the count.
- `0` is the initial value.

**Note:** We can choose meaningful names for state variables and their setter functions.

---

## 4. How to Import useState

Before using `useState`, we need to import it from React.

```tsx
import { useState } from 'react';
```

Example:

```tsx
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return <h1>{count}</h1>;
}

export default App;
```

---

## 5. Different Data Types in useState

We can store different types of JavaScript data using `useState`.

### A. String

Used to store text values.

```tsx
const [name, setName] = useState('John');
```

Updating:

```tsx
setName('David');
```

### B. Number

Used to store numerical values.

```tsx
const [age, setAge] = useState(25);
```

Updating:

```tsx
setAge(30);
```

### C. Boolean

Used to store either `true` or `false`.

```tsx
const [isLoggedIn, setIsLoggedIn] = useState(false);
```

Updating:

```tsx
setIsLoggedIn(true);
```

### D. Array

Used to store multiple values.

```tsx
const [fruits, setFruits] = useState(['Apple', 'Banana', 'Mango']);
```

Adding a new item:

```tsx
setFruits([...fruits, 'Orange']);
```

### E. Object

Used to store multiple related properties.

```tsx
const [user, setUser] = useState({
  name: 'John',
  age: 25,
});
```

Updating the age:

```tsx
setUser({
  ...user,
  age: 30,
});
```

**Remember:** We can store strings, numbers, booleans, arrays, objects, and other JavaScript values in state.

---

## 6. How Does useState Work?

Let's understand how `useState` works with a simple example.

```tsx
const [count, setCount] = useState(0);
```

The process:

1. React renders the component for the first time.
2. The initial count value is `0`.
3. The user clicks the Increment button.
4. The `setCount()` function schedules a state update.
5. React renders the component again with the updated state.
6. The updated count appears on the screen.

### What is Re-rendering?

Re-rendering means React runs the component function again to calculate what the UI should display.

**Remember:** When state changes, React schedules a re-render so the UI can display the latest value.

---

## 7. How to Update State

We use the setter function to update state.

Example:

```tsx
const [count, setCount] = useState(0);

setCount(10);
```

Now the new count value will be `10`.

We can also update the state using its previous value.

```tsx
setCount(count + 1);
```

### Functional State Update

React also provides another way to update state.

```tsx
setCount((previousValue) => previousValue + 1);
```

Here:

- `previousValue` represents the previous state value.
- We return the updated value.
- React uses that returned value as the new state.

**When should we use it?**

Use functional updates when the new state depends on the previous state.

---

## 8. Why Does State Not Update Immediately?

Consider this example:

```tsx
const [count, setCount] = useState(0);

function increment() {
  setCount(count + 1);

  console.log(count);
}
```

You might expect the console to print `1`, but it prints `0` during that function call.

**Why?**

Because React state is a snapshot of the current render.

Calling `setCount()` schedules an update, but it does not change the `count` variable inside the currently running function.

After React renders the component again, the component receives the updated value.

---

## 9. Updating State Multiple Times

Consider this example:

```tsx
function increment() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

You might expect the counter to increase by `3`, but it generally increases by only `1`.

**Why?**

All three updates use the same `count` value from the current render.

### Correct Approach

```tsx
function increment() {
  setCount((previousValue) => previousValue + 1);
  setCount((previousValue) => previousValue + 1);
  setCount((previousValue) => previousValue + 1);
}
```

Now the counter increases by `3`.

**Remember:** Use functional updates when multiple updates depend on the previous state.

---

## 10. What is State Batching?

State batching means React groups multiple state updates together to reduce unnecessary rendering work.

Example:

```tsx
function updateUser() {
  setName('David');
  setAge(30);
  setIsActive(true);
}
```

React can group these updates and process them together instead of rendering separately for every state setter.

React 18 and later also support automatic batching in more situations, including promises and timers when using the modern root API.

---

## 11. Important Rule: Never Modify State Directly

React state should be treated as immutable.

This means we should not directly change existing state values.

### Incorrect Approach

```tsx
user.age = 30;
```

### Correct Approach

```tsx
setUser({
  ...user,
  age: 30,
});
```

The spread operator (`...`) copies the existing object properties into a new object.

We can also use it with arrays.

Example:

```tsx
setFruits([...fruits, 'Orange']);
```

**Remember:** Always create a new array or object when updating array or object state.

---

## 12. How to Update Arrays and Objects

### Updating an Object

We use the spread operator to copy the existing properties and update the required property.

```tsx
const [user, setUser] = useState({
  name: 'John',
  age: 25,
});

function updateAge() {
  setUser({
    ...user,
    age: 30,
  });
}
```

### Adding an Array Item

```tsx
setFruits([...fruits, 'Orange']);
```

### Removing an Array Item

```tsx
setFruits(fruits.filter((fruit) => fruit !== 'Apple'));
```

### Updating an Existing Array Item

```tsx
setFruits(fruits.map((fruit) => (fruit === 'Apple' ? 'Green Apple' : fruit)));
```

**Remember:**

- `map()` is commonly used to update an item.
- `filter()` is commonly used to remove an item.
- The spread operator can be used to add or copy items.

---

## 13. useState with TypeScript

TypeScript allows us to define the type of data stored in state.

### String

```tsx
const [name, setName] = useState<string>('John');
```

### Number

```tsx
const [age, setAge] = useState<number>(25);
```

### Boolean

```tsx
const [isActive, setIsActive] = useState<boolean>(true);
```

### Array

```tsx
const [names, setNames] = useState<string[]>(['John', 'David']);
```

### Object

```tsx
interface User {
  name: string;
  age: number;
}

const [user, setUser] = useState<User>({
  name: 'John',
  age: 25,
});
```

**Note:** TypeScript can automatically identify the state type from the initial value, so we do not always need to write the type explicitly.

---

## 14. Rules of Hooks

There are some important rules we must follow when using React Hooks.

1. Always call Hooks at the top level of a React component or custom Hook.
2. Do not call Hooks inside conditions.
3. Do not call Hooks inside loops.
4. Do not call Hooks inside nested functions, such as event handlers.
5. Only call Hooks inside React function components or custom Hooks.
6. Never modify state directly. Always use the setter function.

These rules help React correctly identify and track Hooks between renders.

---

# Part 2: Basic Interview Questions

## 1. What is state in React?

**Answer:**

State is data that a component manages and remembers between renders.

For example, a counter value, username, login status, or shopping cart items can be stored in state.

When state changes, React can update the UI with the new value.

## 2. What is useState in React?

**Answer:**

`useState` is a React Hook that allows us to create and manage state inside functional components.

It helps us store a value and update that value whenever we need it.

Whenever the state changes, React schedules a re-render to update the UI.

Example:

```tsx
const [count, setCount] = useState(0);
```

## 3. Why do we use useState in React?

**Answer:**

We use `useState` when we want to store a value and update the UI whenever that value changes.

For example:

- Counter applications.
- Login and logout functionality.
- Show and hide password.
- Todo applications.
- Form input values.
- Shopping cart quantities.

## 4. What is the syntax of useState?

**Answer:**

The basic syntax is:

```tsx
const [state, setState] = useState(initialValue);
```

- `state`: Current state value.
- `setState`: Function used to update the state.
- `initialValue`: Starting value.

## 5. How do you import useState in React?

**Answer:**

We import `useState` from React using a named import.

```tsx
import { useState } from 'react';
```

## 6. What are React Hooks?

**Answer:**

React Hooks are special functions that allow functional components to use React features.

Some commonly used Hooks are:

- `useState`: Manage state.
- `useEffect`: Handle side effects.
- `useContext`: Share data between components.
- `useRef`: Reference DOM elements and store mutable values.
- `useMemo`: Cache calculated values.
- `useCallback`: Cache function definitions.
- `useReducer`: Manage state using a reducer function.

## 7. Can we use multiple useState Hooks in one component?

**Answer:**

Yes, we can use multiple `useState` Hooks inside one component.

Each `useState` manages its own state value.

Example:

```tsx
import { useState } from 'react';

function App() {
  const [name, setName] = useState('John');
  const [age, setAge] = useState(25);
  const [isActive, setIsActive] = useState(true);

  return (
    <>
      <h2>{name}</h2>
      <h2>{age}</h2>
      <h2>{isActive ? 'Active' : 'Inactive'}</h2>
    </>
  );
}

export default App;
```

## 8. What types of data can we store in useState?

**Answer:**

We can store almost any JavaScript value in state.

Common examples include:

- String
- Number
- Boolean
- Array
- Object
- Null
- Other JavaScript values

Example:

```tsx
const [name, setName] = useState('John');
const [age, setAge] = useState(25);
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [fruits, setFruits] = useState(['Apple', 'Mango']);

const [user, setUser] = useState({
  name: 'John',
  age: 25,
});
```

## 9. What is the difference between state and props?

**Answer:**

Both state and props are used to manage data in React, but they have different purposes.

| Props                                            | State                                                  |
| ------------------------------------------------ | ------------------------------------------------------ |
| Props are passed from parent to child.           | State is managed by a component.                       |
| Props are read-only for the receiving component. | State can be updated using its setter.                 |
| Used to pass data between components.            | Used to manage changing data.                          |
| Parent controls the passed value.                | The component managing the state controls its updates. |

Example of Props:

```tsx
function Welcome({ name }) {
  return <h1>Hello {name}</h1>;
}

function App() {
  return <Welcome name='John' />;
}
```

Example of State:

```tsx
const [count, setCount] = useState(0);
```

## 10. What is re-rendering in React?

**Answer:**

Re-rendering means React runs a component function again to calculate what the UI should display.

For example, when we update a counter from `0` to `1`, React renders the component again so that the updated count can appear on the screen.

---

# Part 3: Intermediate Interview Questions

## 11. What happens when state changes in React?

**Answer:**

When we update state using its setter function, React schedules an update.

React processes the update and renders the component again with the new state value.

The UI can then display the updated value.

## 12. Why does React state not update immediately?

**Answer:**

React state is a snapshot of the current render.

When we call a state setter, React schedules an update. It does not immediately change the state variable inside the currently running function.

Example:

```tsx
const [count, setCount] = useState(0);

function increment() {
  setCount(count + 1);

  console.log(count); // 0
}
```

The console prints `0` because the current function still uses the state value from its render.

The next render receives the updated value.

## 13. What is a functional state update?

**Answer:**

A functional state update is a way to update state using a function that receives the previous state value and returns the new value.

Example:

```tsx
setCount((previousValue) => previousValue + 1);
```

Here, `previousValue` represents the previous state.

This approach is useful when the new state depends on the previous state.

## 14. What is the difference between direct and functional state updates?

**Answer:**

Both approaches update state, but they work differently.

**Direct update:**

```tsx
setCount(count + 1);
```

Here, we calculate the new value using the state snapshot from the current render.

**Functional update:**

```tsx
setCount((previousValue) => previousValue + 1);
```

Here, React provides the previous state value when processing the update.

**Main difference:**

- Use direct updates when you already know the new value.
- Use functional updates when the new value depends on the previous state.

## 15. What happens when we update state multiple times in one function?

**Answer:**

React processes state updates together, and direct updates can use the same state snapshot.

Example:

```tsx
function increment() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

This generally increases the count by only `1`.

**Correct approach:**

```tsx
function increment() {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}
```

Now the count increases by `3`.

## 16. What is state batching in React?

**Answer:**

State batching means React groups multiple state updates together to reduce unnecessary rendering work.

Example:

```tsx
function updateUser() {
  setName('David');
  setAge(30);
  setIsActive(true);
}
```

React can batch these updates instead of rendering separately for every setter call.

## 17. Can we directly modify state in React?

**Answer:**

No. We should not directly modify state.

Instead, we should create a new value and update state using its setter function.

Incorrect:

```tsx
user.age = 30;
```

Correct:

```tsx
setUser({
  ...user,
  age: 30,
});
```

Direct mutation can cause React to miss an update and can lead to unexpected behavior.

## 18. How do you update an object in useState?

**Answer:**

We use the spread operator to copy the existing object and update the required property.

Example:

```tsx
const [user, setUser] = useState({
  name: 'John',
  age: 25,
});

function updateAge() {
  setUser({
    ...user,
    age: 30,
  });
}
```

## 19. How do you update an array in useState?

**Answer:**

We create a new array instead of modifying the existing array.

Common methods include:

- `map()`: Update an existing item.
- `filter()`: Remove an item.
- Spread operator: Add or copy items.

Add an item:

```tsx
setFruits([...fruits, 'Orange']);
```

Remove an item:

```tsx
setFruits(fruits.filter((fruit) => fruit !== 'Apple'));
```

Update an item:

```tsx
setFruits(fruits.map((fruit) => (fruit === 'Apple' ? 'Green Apple' : fruit)));
```

## 20. What happens when we set state to the same value?

**Answer:**

React compares the new state with the current state using `Object.is`.

If both values are identical, React can skip the update and avoid rendering the component's children.

Example:

```tsx
const [count, setCount] = useState(10);

setCount(10);
```

Since the value is already `10`, React can skip the update.

## 21. What are the Rules of Hooks?

**Answer:**

React Hooks follow some important rules.

1. Always call Hooks at the top level of a component or custom Hook.
2. Do not call Hooks inside conditions.
3. Do not call Hooks inside loops.
4. Do not call Hooks inside nested functions, such as event handlers.
5. Only call Hooks inside React function components or custom Hooks.

These rules help React correctly track Hooks between renders.

## 22. What is lazy initialization in useState?

**Answer:**

Lazy initialization means passing a function to `useState` to calculate the initial state.

It is useful when calculating the initial value is expensive.

Example:

```tsx
const [count, setCount] = useState(() => {
  return calculateInitialValue();
});
```

React calls this function to calculate the initial state during initialization.

In development Strict Mode, React may call the initializer twice to help identify accidental impurities.

---

# Part 4: Advanced Interview Questions

## 23. What is the difference between useState and useRef?

**Answer:**

Both are React Hooks, but they are used for different purposes.

| useState                                        | useRef                                                          |
| ----------------------------------------------- | --------------------------------------------------------------- |
| Stores component state.                         | Stores a mutable value or DOM reference.                        |
| Updating state schedules a re-render.           | Updating `ref.current` does not trigger a re-render.            |
| Used when updated data should appear in the UI. | Used when a value needs to persist without triggering a render. |
| Updated using a setter function.                | Updated using `ref.current`.                                    |

useState example:

```tsx
const [count, setCount] = useState(0);
```

useRef example:

```tsx
const countRef = useRef(0);

countRef.current = countRef.current + 1;
```

## 24. What is the difference between useState and useReducer?

**Answer:**

Both Hooks are used to manage state in React.

- `useState` is suitable for simple state management.
- `useReducer` is useful when state logic becomes more complex or involves multiple related actions.

useState example:

```tsx
const [count, setCount] = useState(0);
```

useReducer example:

```tsx
const [count, dispatch] = useReducer(reducer, 0);
```

## 25. What is the initial state in useState?

**Answer:**

The initial state is the starting value given to the `useState` Hook when the component initializes.

Example:

```tsx
const [count, setCount] = useState(0);
```

Here, `0` is the initial state.

React uses the initial value during initialization. It does not reset the state to that value on every re-render.

## 26. Does useState preserve its value between renders?

**Answer:**

Yes. React remembers the state value between renders.

When a component re-renders, React provides the latest state value instead of resetting it to the initial value.

## 27. Can we use useState outside a React component?

**Answer:**

No. We cannot directly call `useState` inside an ordinary JavaScript function.

Hooks must be called inside React function components or custom Hooks.

## 28. What happens if we call a state setter during rendering?

**Answer:**

Calling a state setter unconditionally during rendering can cause repeated renders and an infinite render loop.

We should normally update state in event handlers or other appropriate logic.

## 29. Can we store a function inside useState?

**Answer:**

Yes. We can store a function in state, but we need to pass a function that returns the function we want to store.

Example:

```tsx
function sayHello() {
  console.log('Hello');
}

const [myFunction, setMyFunction] = useState(() => sayHello);
```

To update the function:

```tsx
setMyFunction(() => anotherFunction);
```

React treats a function passed directly to the state setter as an updater function, so we use another function to return the function we want to store.

## 30. What is a stale state value?

**Answer:**

A stale state value means using an older state snapshot instead of the latest state value.

This can happen when a function or callback uses a value captured during an earlier render.

Functional state updates can help when the next state depends on the previous state.

Example:

```tsx
setCount((prev) => prev + 1);
```

## 31. What is the difference between state and normal JavaScript variables?

**Answer:**

A normal JavaScript variable does not automatically trigger a React re-render when its value changes.

State is managed by React, and updating it using its setter function schedules a re-render.

Normal variable:

```tsx
let count = 0;
```

React state:

```tsx
const [count, setCount] = useState(0);
```

## 32. What is derived state in React?

**Answer:**

Derived state means a value that can be calculated from existing props or state.

We do not always need another state variable for calculated values.

Example:

```tsx
const [price, setPrice] = useState(100);
const [quantity, setQuantity] = useState(2);

const total = price * quantity;
```

Here, `total` is derived from `price` and `quantity`.

We do not need a separate `useState` for `total` because it can be calculated directly.

## 33. How do you manage form input values using useState?

**Answer:**

We can use state to store input values and update them whenever the user types.

Example:

```tsx
import { useState } from 'react';

function Form() {
  const [name, setName] = useState('');

  return (
    <>
      <input
        type='text'
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <h2>{name}</h2>
    </>
  );
}

export default Form;
```

Here:

- `value` displays the current state value in the input.
- `onChange` detects changes in the input.
- `setName` updates the state.

This is an example of a controlled input.

---

# Part 5: Important Quick Revision Questions

| Question                            | Short Answer                                            |
| ----------------------------------- | ------------------------------------------------------- |
| What is useState?                   | A Hook used to manage component state.                  |
| What does useState return?          | Current state and a setter function.                    |
| What is initial state?              | The starting value of state.                            |
| What is a setter function?          | A function used to update state.                        |
| What is re-rendering?               | React runs the component again to calculate the UI.     |
| Does state update immediately?      | No, the setter schedules an update.                     |
| Can we use multiple useState Hooks? | Yes.                                                    |
| Can useState store arrays?          | Yes.                                                    |
| Can useState store objects?         | Yes.                                                    |
| What is functional updating?        | Updating state using its previous value.                |
| What is state batching?             | Grouping multiple state updates together.               |
| Can we mutate state directly?       | No.                                                     |
| What is lazy initialization?        | Using a function to calculate initial state.            |
| What is derived state?              | A value calculated from existing state or props.        |
| Does useRef trigger re-rendering?   | No.                                                     |
| What is a stale state value?        | An older state snapshot used by a function or callback. |
| What is a controlled input?         | An input whose value is controlled by React state.      |

---

# Part 6: Practical Coding Interview Questions

Practice these coding questions to improve your React skills.

## Beginner Level

1. Create a counter application with Increment, Decrement and Reset buttons.
2. Create a Show/Hide password functionality.
3. Create a Login/Logout button.
4. Change the background color when a button is clicked.
5. Create a toggle button using Boolean state.

## Intermediate Level

6. Create a Todo application with Add and Delete functionality.
7. Create a form using controlled inputs.
8. Create a user profile and update its information.
9. Create tabs using useState.
10. Create an accordion using useState.
11. Create a list of products and implement search functionality.
12. Create a shopping cart with quantity controls.

## Advanced Level

13. Create a multi-step registration form.
14. Create a shopping cart with dynamic total calculation.
15. Create a dynamic list with Add, Edit and Delete functionality.
16. Create a reusable toggle component.
17. Build a dashboard using multiple state variables.
18. Implement a complex form with validation and conditional fields.

---

# Interview Preparation Goal

After completing these questions and exercises, I should be able to:

- Explain state and useState clearly.
- Understand how React updates state.
- Explain re-rendering and state batching.
- Work with strings, numbers, booleans, arrays and objects.
- Understand direct and functional state updates.
- Update arrays and objects without directly mutating state.
- Understand React Hooks rules.
- Manage forms using controlled inputs.
- Understand useState, useRef and useReducer.
- Understand lazy initialization and derived values.
- Solve practical React coding interview questions.
