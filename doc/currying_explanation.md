# Currying in TypeScript

This document explains the concept of currying and breaks down a specific implementation of a `curry` utility.

## What is Currying?
Currying is a functional programming technique where a function that takes multiple arguments is transformed into a sequence of functions, each taking a single argument. 

Instead of calling a function like this:
`multiply(2, 5)`

A curried version allows you to call it like this:
`multiply(2)(5)`

This is useful for **partial application**, where you want to "pre-fill" some arguments of a function and reuse the resulting specialized function later.

## Code Breakdown
```typescript
function curry<T1, T2, R>(fn: (a: T1, b: T2) => R): (a: T1) => (b: T2) => R {
    return (a: T1) => (b: T2) => fn(a, b);
}
```

### 1. Generics
- `<T1, T2, R>`: These are generic type parameters.
    - `T1`: The type of the first argument.
    - `T2`: The type of the second argument.
    - `R`: The type of the result returned by the original function.
- This ensures that the curried function maintains the exact same type safety as the original function.

### 2. Function Signature
- `fn: (a: T1, b: T2) => R`: This tells TypeScript that the input must be a function taking two arguments and returning a value of type `R`.
- `(a: T1) => (b: T2) => R`: This defines the return type. It is a function that returns *another* function.

### 3. The Implementation
- `return (a: T1) => (b: T2) => fn(a, b);`:
    - The first arrow `(a: T1) => ...` captures the first argument.
    - The second arrow `(b: T2) => ...` captures the second argument.
    - Finally, `fn(a, b)` executes the original logic using both captured arguments.

## Practical Example
```typescript
const multiply = (a: number, b: number) => a * b;
const curriedMultiply = curry(multiply);

// Create a specialized function that doubles any number
const double = curriedMultiply(2); 

console.log(double(5)); // Output: 10
console.log(double(10)); // Output: 20
```

## Benefits
- **Reusability**: Create specific versions of general functions (e.g., a `double` function from a `multiply` function).
- **Readability**: Can make complex logic more modular by breaking it into smaller, single-responsibility steps.
- **Functional Composition**: Fits perfectly into pipelines where data flows through a series of single-input/single-output transformations.
