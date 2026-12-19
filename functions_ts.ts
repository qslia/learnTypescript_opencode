// Functions in TypeScript

// Function with explicit types
function add(a: number, b: number): number {
	return a + b;
}

// Function with optional parameters
function greet(name: string, message?: string): string {
	return `Hello, ${name}! ${message ? message : 'Welcome to TypeScript.'}`;
}

// Arrow function with types
const multiply = (x: number, y: number): number => x * y;

// Function with rest parameters
function sumAll(...numbers: number[]): number {
	return numbers.reduce((acc, val) => acc + val, 0);
}

console.log(add(5, 10));
console.log(greet("Alice"));
console.log(multiply(4, 3));
console.log(sumAll(1, 2, 3, 4, 5));
