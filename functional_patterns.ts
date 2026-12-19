/**
 * A collection of advanced TypeScript patterns, focusing on 
 * functional programming and generic type safety.
 */

/**
 * A generic 'Pipe' utility that allows for chaining functions.
 * @param value - The initial value.
 * @param ...fns - A list of functions to apply sequentially.
 * @returns The final transformed value.
 */
function pipe<T, R>(initialValue: T, ...fns: Array<(arg: any) => any>): R {
    return fns.reduce((acc, fn) => fn(acc), initialValue);
}

/**
 * A currying utility that converts a function that takes multiple 
 * arguments into a series of functions that each take a single argument.
 */
function curry<T1, T2, R>(fn: (a: T1, b: T2) => R): (a: T1) => (b: T2) => R {
    return (a: T1) => (b: T2) => fn(a, b);
}

/**
 * A generic 'memoize' function to cache results of expensive computations.
 * Uses a simple WeakMap for object keys.
 */
function memoize<T extends object, R>(fn: (arg: T) => R): (arg: T) => R {
    const cache = new WeakMap();
    return (arg: T) => {
        if (cache.has(arg)) {
            return cache.get(arg);
        }
        const result = fn(arg);
        cache.set(arg, result);
        return result;
    };
}

/**
 * A 'debounce' function to limit the frequency of execution 
 * for high-frequency events (like typing in a search bar).
 */
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
    let timeoutId: ReturnType<ReturnType<typeof setTimeout>> | null = null;
    return (...args: Parameters<T>) => {
        if (timeoutId !== null) {
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

// --- Examples ---

// 1. Pipe usage
const add5 = (n: number) => n + 5;
const multiplyBy2 = (n: number) => n * 2;
const result = pipe(10, add5, multiplyBy2);
console.log(`Pipe Result (10 + 5) * 2: ${result}`); // 30

// 2. Currying usage
const multiply = (a: number, b: number) => a * b;
const curriedMultiply = curry(multiply);
const double = curriedMultiply(2);
console.log(`Curried Result (double 5): ${double(5)}`); // 10

// 3. Memoization usage
interface User {
    id: string;
    name: string;
}
const user = { id: "1", name: "Alice" };
const getExpensiveData = memoize((u: User) => {
    console.log("Calculating expensive data for:", u.name);
    return `Data for ${u.name}`;
});

console.log(getExpensiveData(user)); // Logs "Calculating..."
console.log(getExpensiveData(user)); // Returns cached result (no "Calculating" log)

// 4. Debounce usage
const logMessage = (msg: string) => {
    console.log(`[${new Date().toISOString()}] ${msg}`);
};
const debouncedLog = debounce(logMessage, 500);

debouncedLog("First call");
debouncedLog("Second call (ignored)");
debouncedLog("Final call (kept)");
