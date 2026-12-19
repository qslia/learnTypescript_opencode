/**
 * A collection of utility functions for handling common data operations.
 */
export class DataUtils {
    /**
     * Validates if a string is a valid email format.
     * @param email - The string to validate.
     * @returns True if valid, false otherwise.
     */
    static isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Calculates the average of an array of numbers.
     * @param numbers - An array of numbers.
     * @returns The average, or 0 if the array is empty.
     */
    static calculateAverage(numbers: number[]): number {
        if (numbers.length === 0) {
            return 0;
        }
        const sum = numbers.reduce((acc, curr) => acc + curr, 0);
        return sum / numbers.length;
    }

    /**
     * Formats a date into a human-readable string.
     * @param date - The Date object.
     * @returns A formatted string.
     */
    static formatDate(date: Date): string {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }
}

// Example usage:
const email = "user@example.com";
console.log(`Is email valid? ${DataUtils.isValidEmail(email)}`);

const scores = [85, 90, 78, 92];
console.log(`Average score: ${DataUtils.calculateAverage(scores)}`);

const today = new Date();
console.log(`Today's date: ${DataUtils.formatDate(today)}`);
