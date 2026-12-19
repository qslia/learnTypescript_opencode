/**
 * QuickConvert - Logic for unit conversions.
 * Implemented in TypeScript to practice types and logic.
 */

interface Converter {
    convert(value: number, from: string, to: string): number;
}

class UnitConverter implements Converter {
    /**
     * Conversion rates relative to a base unit.
     * Lengths are based on Meters.
     * Weights are based on Kilograms.
     */
    private rates: Record<string, number> = {
        // Length
        'm': 1,
        'km': 1000,
        'cm': 0.01,
        // Weight
        'kg': 1,
        'lb': 0.453592,
        'g': 0.001
    };

    /**
     * Converts a value from one unit to another.
     * @param value - The numeric value to convert.
     * @param from - The source unit key.
     * @param to - The target unit key.
     * @returns The converted value.
     */
    public convert(value: number, from: string, to: string): number {
        if (!this.rates[from] || !this.rates[to]) {
            return 0;
        }

        // Convert to base unit first, then to target unit
        const baseValue = value * this.rates[from];
        const result = baseValue / this.rates[to];
        
        return Number(result.toFixed(4)); // Keep it clean
    }
}

const converter = new UnitConverter();

const inputElement = document.getElementById('inputValue') as HTMLInputElement;
const fromUnitSelect = document.getElementById('fromUnit') as HTMLSelectElement;
const toUnitSelect = document.getElementById('toUnit') as HTMLSelectElement;
const convertBtn = document.getElementById('convertBtn') as HTMLButtonElement;
const resultValue = document.getElementById('resultValue') as HTMLElement;
const resultUnit = document.getElementById('resultUnit') as HTMLElement;

convertBtn.addEventListener('click', () => {
    const val = parseFloat(inputElement.value);
    if (isNaN(val)) {
        alert("Please enter a valid number");
        return;
    }

    const from = fromUnitSelect.value;
    const to = toUnitSelect.value;

    const result = converter.convert(val, from, to);

    resultValue.innerText = result.toString();
    resultUnit.innerText = to;
});
