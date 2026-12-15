# React Learning Notes

# Topic 01: Props in React

## 1. What are Props?

- Props stands for Properties.
- Props are used to pass data from one component to another component.
- Props allow us to reuse the same component with different data.
- Props are passed from a parent component to a child component.

**Example:** We can create one Product component and use it to display different products like Laptop, Mobile, and Chair.

## 2. How do Props Work?

Props work in two steps:

1. The parent component sends data to the child component.
2. The child component receives and uses that data.

**Example:**

Parent component (`App.tsx`):

```tsx
<Product name='Laptop' price={50000} />
```

Child component (`Product.tsx`):

```tsx
export default function Product(props) {
  return (
    <>
      <h2>{props.name}</h2>
      <p>Price: {props.price}</p>
    </>
  );
}
```

**Explanation:**

- `App.tsx` is the parent component.
- `Product` is the child component.
- `name` and `price` are props.
- `props.name` accesses the product name.
- `props.price` accesses the product price.

## 3. Why Do We Use Props?

We use Props for the following reasons:

1. **Component Reusability:** Use one component multiple times with different data.
2. **Dynamic Data:** Display different information without changing the component code.
3. **Code Reusability:** Avoid writing the same JSX again and again.
4. **Communication:** Pass data from parent components to child components.

## 4. Important Concepts of Props

- Props are passed from parent to child.
- Props are read-only.
- A child component should not directly modify its props.
- Props can contain strings, numbers, booleans, arrays, objects, and other values.
- We access props using `props.propertyName`.
- Each component instance can receive different prop values.

## 5. Syntax of Props

**Parent Component:**

```tsx
<ChildComponent name='Piyush' age={25} />
```

**Child Component:**

```tsx
export default function ChildComponent(props) {
  return (
    <>
      <h2>{props.name}</h2>
      <p>{props.age}</p>
    </>
  );
}
```

**Remember:**

- Use quotes for string values.
- Use curly braces `{}` for JavaScript values such as numbers and booleans.

## 6. What I Practiced

### Exercise 1: Employee Component

I created an Employee component and passed these details from `App.tsx`:

- Name
- Age
- Position
- Department
- Salary

I reused the Employee component to display different employees.

### Exercise 2: Product Component

I created a Product component and passed these details from `App.tsx`:

- Name
- Price
- Category
- Availability

I reused the Product component three times to display:

1. Laptop
2. Mobile
3. Chair

## 7. Common Mistakes

1. Forgetting to pass a prop from the parent component.
2. Using the wrong prop name in the child component.
3. Forgetting to use `props.` when accessing a property.
4. Trying to modify props directly inside the child component.
5. Using curly braces incorrectly when passing values.

## 8. Interview Questions

**Q1. What are Props in React?**

Answer: Props are properties used to pass data from a parent component to a child component. They help us make components reusable.

**Q2. Why do we use Props?**

Answer: We use Props to pass data between components and reuse components with different data.

**Q3. Are Props mutable or immutable?**

Answer: Props are read-only. A child component should not modify the props received from its parent.

**Q4. Can we pass numbers and strings through Props?**

Answer: Yes. We can pass strings, numbers, booleans, arrays, objects, and other JavaScript values through Props.

**Q5. What is a Parent Component?**

Answer: A parent component is a component that renders another component and can pass data to it through Props.

**Q6. What is a Child Component?**

Answer: A child component is a component that receives props from its parent component.

## 9. What I Understood

Write these answers in your own words:

1. What are Props?
2. Why do we use Props?
3. How does data travel from parent to child?
4. Why are Props read-only?
5. How did I use Props in my Employee and Product components?

## 10. Final Summary

- Props means Properties.
- Props pass data from parent to child components.
- Props make components reusable.
- Props help display dynamic data.
- Props are read-only.
- We access props using `props.propertyName`.
