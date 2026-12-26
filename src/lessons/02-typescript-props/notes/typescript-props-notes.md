# Lesson 02: TypeScript Props in React

## 1. What are TypeScript Props?

- TypeScript Props are React component props with explicitly defined data types.
- They help ensure that components receive the expected data.
- They help catch incorrect values during development.

Example:

- `name` should be a string.
- `price` should be a number.

## 2. Why Do We Use TypeScript Props?

1. Type Safety: Helps ensure correct data types.
2. Error Detection: Helps find incorrect prop values.
3. Autocomplete: Provides suggestions in the code editor.
4. Code Readability: Makes component requirements clear.
5. Maintainability: Makes components easier to understand and update.

## 3. Basic TypeScript Data Types

| Type    | Meaning              | Example              |
| ------- | -------------------- | -------------------- |
| string  | Text                 | "Laptop"             |
| number  | Numeric value        | 50000                |
| boolean | True or false        | true                 |
| array   | Collection of values | ["React", "Next.js"] |
| object  | Group of properties  | { name: "Laptop" }   |

## 4. What is an Interface?

- An interface defines the structure of an object.
- It describes property names and their data types.
- We can use an interface to define the expected structure of React Props.

Example:

```tsx
interface ProductProps {
  name: string;
  price: number;
  category: string;
}
```

Explanation:

- `interface` creates an interface.
- `ProductProps` is the interface name.
- `name: string` means name must contain text.
- `price: number` means price must contain a number.
- `category: string` means category must contain text.

## 5. How to Use an Interface with React Props

Example:

```tsx
interface ProductProps {
  name: string;
  price: number;
  category: string;
}

export default function Product(props: ProductProps) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Price: {props.price}</p>
      <p>Category: {props.category}</p>
    </div>
  );
}
```

Important syntax:

`props: ProductProps`

This tells TypeScript that the props object must follow the structure defined inside the ProductProps interface.

## 6. Passing Props from Parent to Child

Parent component:

```tsx
<Product name='Laptop' price={50000} category='Electronics' />
```

Child component:

```tsx
export default function Product(props: ProductProps) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.price}</p>
      <p>{props.category}</p>
    </div>
  );
}
```

- Parent sends the data.
- Child receives the data.
- TypeScript checks the data types.

## 7. What Happens When We Pass the Wrong Data Type?

Incorrect:

```tsx
<Product name='Laptop' price='50000' />
```

Correct:

```tsx
<Product name='Laptop' price={50000} />
```

The price expects a number, not a string.

## 8. Required Props

Required props must be passed whenever we use a component.

Example:

```tsx
interface ProductProps {
  name: string;
  price: number;
}
```

Both name and price are required.

## 9. Optional Props

- Optional props do not have to be passed.
- We use `?` to define optional properties.

Example:

```tsx
interface ProductProps {
  name: string;
  price: number;
  discount?: number;
}
```

Both examples are valid:

```tsx
<Product name="Laptop" price={50000} discount={10} />

<Product name="Mobile" price={20000} />
```

## 10. Boolean Props

Boolean props accept true or false.

Example:

```tsx
interface ProductProps {
  name: string;
  isAvailable: boolean;
}
```

Usage:

```tsx
<Product name="Laptop" isAvailable={true} />

<Product name="Mobile" isAvailable={false} />
```

## 11. Union Types in Props

Union types allow a property to accept only specified values.

Example:

```tsx
interface ProductProps {
  name: string;
  status: 'Available' | 'Out of Stock' | 'Coming Soon';
}
```

Valid:

```tsx
<Product name='Laptop' status='Available' />
```

Invalid:

```tsx
<Product name='Laptop' status='Sold' />
```

## 12. Common Mistakes

1. Passing a string instead of a number.
2. Forgetting required props.
3. Using incorrect property names.
4. Forgetting `?` for optional props.
5. Passing unsupported values to union types.
6. Assuming TypeScript automatically validates external API data at runtime.

## 13. Interview Questions

**Q1. What are TypeScript Props in React?**

TypeScript Props are component properties with defined data types.

**Q2. What is an interface?**

An interface defines the structure of an object, including its property names and data types.

**Q3. Why do we use interfaces with React Props?**

To define the expected properties and data types of a component.

**Q4. What does props: ProductProps mean?**

It tells TypeScript that the props parameter must follow the ProductProps interface.

**Q5. What are optional Props?**

Optional props do not have to be passed. They use the `?` symbol.

**Q6. What is a union type?**

A union type allows a property to accept one of several specified types or values.

**Q7. Does TypeScript validate data at runtime?**

No. TypeScript performs static type checking. External data needs separate runtime validation when required.
