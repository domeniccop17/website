"use client";

import { useState, useMemo } from "react";

const ROMAN_VALUES: [string, number][] = [
  ["M", 1000], ["CM", 900], ["D", 500], ["CD", 400],
  ["C", 100], ["XC", 90], ["L", 50], ["XL", 40],
  ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1],
];

const REFERENCE_TABLE = [
  { symbol: "I", value: 1 }, { symbol: "IV", value: 4 }, { symbol: "V", value: 5 },
  { symbol: "IX", value: 9 }, { symbol: "X", value: 10 }, { symbol: "XL", value: 40 },
  { symbol: "L", value: 50 }, { symbol: "XC", value: 90 }, { symbol: "C", value: 100 },
  { symbol: "CD", value: 400 }, { symbol: "D", value: 500 }, { symbol: "CM", value: 900 },
  { symbol: "M", value: 1000 },
];

function toRoman(num: number): string | null {
  if (num < 1 || num > 3999 || !Number.isInteger(num)) return null;
  let result = "";
  let remaining = num;
  for (const [symbol, val] of ROMAN_VALUES) {
    while (remaining >= val) {
      result += symbol;
      remaining -= val;
    }
  }
  return result;
}

function fromRoman(str: string): number | null {
  const s = str.toUpperCase().trim();
  if (!/^[MDCLXVI]+$/.test(s)) return null;

  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const current = map[s[i]];
    const next = i + 1 < s.length ? map[s[i + 1]] : 0;
    if (current < next) {
      total -= current;
    } else {
      total += current;
    }
  }

  // Validate by converting back
  if (total < 1 || total > 3999) return null;
  const roundTrip = toRoman(total);
  if (roundTrip !== s) return null;

  return total;
}

export default function RomanNumeralConverter() {
  const [mode, setMode] = useState<"toRoman" | "fromRoman">("toRoman");
  const [numberInput, setNumberInput] = useState("");
  const [romanInput, setRomanInput] = useState("");

  const result = useMemo(() => {
    if (mode === "toRoman") {
      const num = parseInt(numberInput);
      if (isNaN(num)) return null;
      const roman = toRoman(num);
      if (!roman) return { error: "Please enter a whole number between 1 and 3999." };
      return { value: roman, label: `${num} in Roman numerals` };
    }
    if (!romanInput.trim()) return null;
    const num = fromRoman(romanInput);
    if (num === null) return { error: "Invalid Roman numeral. Please use valid symbols (I, V, X, L, C, D, M) in correct order." };
    return { value: String(num), label: `${romanInput.toUpperCase()} as a number` };
  }, [mode, numberInput, romanInput]);

  const reset = () => {
    setNumberInput("");
    setRomanInput("");
  };

  const copyResult = () => {
    if (!result || "error" in result) return;
    navigator.clipboard.writeText(result.value);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button
            onClick={() => { setMode("toRoman"); reset(); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "toRoman" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Number &rarr; Roman
          </button>
          <button
            onClick={() => { setMode("fromRoman"); reset(); }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "fromRoman" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Roman &rarr; Number
          </button>
        </div>

        {mode === "toRoman" ? (
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number (1&ndash;3999)</label>
            <input type="number" min="1" max="3999" step="1" value={numberInput} onChange={(e) => setNumberInput(e.target.value)} placeholder="2024" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Roman Numeral</label>
            <input type="text" value={romanInput} onChange={(e) => setRomanInput(e.target.value.toUpperCase())} placeholder="MMXXIV" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
        </div>
      </div>

      {/* Result */}
      {result && "error" in result && (
        <div className="mb-8 rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
          <p className="text-red-600 dark:text-red-400">{result.error}</p>
        </div>
      )}

      {result && !("error" in result) && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">{result.label}</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.value}</p>
        </div>
      )}

      {/* Reference Table */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Roman Numeral Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Symbol</th>
                <th className="text-left py-2 px-3 bg-gray-50 dark:bg-gray-800 font-medium text-gray-700 dark:text-gray-300">Value</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE_TABLE.map((row) => (
                <tr key={row.symbol}>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 font-mono text-lg">{row.symbol}</td>
                  <td className="py-2 px-3 border-t border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">{row.value.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Choose the conversion direction: Number to Roman or Roman to Number.</li>
            <li>Enter a number (1&ndash;3999) or a valid Roman numeral string.</li>
            <li>The conversion happens automatically as you type.</li>
            <li>Use the reference table below to understand Roman numeral values.</li>
            <li>Click &ldquo;Copy Result&rdquo; to copy the converted value.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2">
          <p>Roman numerals originated in ancient Rome and were the standard numbering system throughout Europe for nearly two millennia. They use seven symbols: I (1), V (5), X (10), L (50), C (100), D (500), and M (1000).</p>
          <p>Subtractive notation places a smaller value before a larger one to indicate subtraction: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900. This keeps numerals concise; without it, 9 would be written as VIIII.</p>
          <p>The standard Roman numeral system cannot represent numbers above 3999 (MMMCMXCIX) or zero. Extensions using vinculum notation (overlines) exist for larger numbers but are not part of the classical system.</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is the maximum 3999?</h3>
            <p className="text-gray-700 dark:text-gray-300">In standard Roman numerals, the largest symbol is M (1000). Three Ms give 3000, and 999 (CMXCIX) is the largest value expressible with subtractive notation, totaling 3999 (MMMCMXCIX).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do Romans represent zero?</h3>
            <p className="text-gray-700 dark:text-gray-300">The Roman numeral system has no symbol for zero. The concept of zero as a number was introduced to Europe through Arabic numerals, which were adopted from Indian mathematics around the 12th century.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is IIII a valid Roman numeral for 4?</h3>
            <p className="text-gray-700 dark:text-gray-300">While clock faces often use IIII for 4, the standard (subtractive) notation is IV. This converter uses strict standard notation and will not accept IIII.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Where are Roman numerals still used today?</h3>
            <p className="text-gray-700 dark:text-gray-300">Roman numerals appear on clock faces, in Super Bowl numbering, for monarchs and popes (e.g., Queen Elizabeth II), in movie copyright dates, book chapters, and outline numbering.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the subtractive rule?</h3>
            <p className="text-gray-700 dark:text-gray-300">When a smaller value appears before a larger value, it is subtracted. Only I, X, and C can be used subtractively, and only before specific values: I before V/X, X before L/C, C before D/M.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
