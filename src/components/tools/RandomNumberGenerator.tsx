"use client";

import { useState, useCallback } from "react";

interface Generation {
  id: number;
  numbers: number[];
  min: number;
  max: number;
  timestamp: string;
}

export default function RandomNumberGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [quantity, setQuantity] = useState("1");
  const [allowDuplicates, setAllowDuplicates] = useState(true);
  const [sortResults, setSortResults] = useState(false);
  const [results, setResults] = useState<number[]>([]);
  const [history, setHistory] = useState<Generation[]>([]);
  const [error, setError] = useState("");
  const [idCounter, setIdCounter] = useState(0);

  const generate = useCallback(() => {
    const minVal = parseInt(min);
    const maxVal = parseInt(max);
    const qty = parseInt(quantity);

    if (isNaN(minVal) || isNaN(maxVal) || isNaN(qty)) {
      setError("Please enter valid numbers.");
      return;
    }
    if (minVal > maxVal) {
      setError("Min must be less than or equal to Max.");
      return;
    }
    if (qty < 1 || qty > 100) {
      setError("Quantity must be between 1 and 100.");
      return;
    }
    if (!allowDuplicates && qty > maxVal - minVal + 1) {
      setError(`Cannot generate ${qty} unique numbers in range ${minVal}-${maxVal}. Range only has ${maxVal - minVal + 1} values.`);
      return;
    }

    setError("");

    let numbers: number[] = [];
    if (allowDuplicates) {
      const array = new Uint32Array(qty);
      crypto.getRandomValues(array);
      numbers = Array.from(array).map((val) => minVal + (val % (maxVal - minVal + 1)));
    } else {
      const pool: number[] = [];
      for (let i = minVal; i <= maxVal; i++) pool.push(i);
      // Fisher-Yates shuffle with crypto random
      const randArray = new Uint32Array(pool.length);
      crypto.getRandomValues(randArray);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = randArray[i] % (i + 1);
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      numbers = pool.slice(0, qty);
    }

    if (sortResults) {
      numbers.sort((a, b) => a - b);
    }

    setResults(numbers);

    const newGen: Generation = {
      id: idCounter,
      numbers: [...numbers],
      min: minVal,
      max: maxVal,
      timestamp: new Date().toLocaleTimeString(),
    };
    setIdCounter((prev) => prev + 1);
    setHistory((prev) => [newGen, ...prev].slice(0, 10));
  }, [min, max, quantity, allowDuplicates, sortResults, idCounter]);

  const reset = () => {
    setMin("1");
    setMax("100");
    setQuantity("1");
    setAllowDuplicates(true);
    setSortResults(false);
    setResults([]);
    setError("");
  };

  const copyResult = () => {
    if (results.length === 0) return;
    navigator.clipboard.writeText(results.join(", "));
  };

  return (
    <div>
      {/* Generator Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="rng-min" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Minimum</label>
            <input
              id="rng-min"
              type="number"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="rng-max" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Maximum</label>
            <input
              id="rng-max"
              type="number"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="rng-qty" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Quantity (1-100)</label>
            <input
              id="rng-qty"
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Options */}
        <div className="mt-4 flex flex-wrap gap-4">
          <label htmlFor="rng-dup" className="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input id="rng-dup" type="checkbox" checked={allowDuplicates} onChange={(e) => setAllowDuplicates(e.target.checked)} className="h-4 w-4 rounded border-gray-300 accent-primary-600" />
            Allow Duplicates
          </label>
          <label htmlFor="rng-sort" className="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <input id="rng-sort" type="checkbox" checked={sortResults} onChange={(e) => setSortResults(e.target.checked)} className="h-4 w-4 rounded border-gray-300 accent-primary-600" />
            Sort Results
          </label>
        </div>

        {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}

        <div className="mt-4 flex gap-2">
          <button onClick={generate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Generate</button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results.length > 0 && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Results</h2>
          <div className="flex flex-wrap gap-2">
            {results.map((num, idx) => (
              <span
                key={idx}
                className="inline-flex min-w-[3rem] items-center justify-center rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-lg font-bold text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300"
              >
                {num}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">History (Last 10)</h2>
          <div className="space-y-2">
            {history.map((gen) => (
              <div key={gen.id} className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-2 text-sm dark:border-gray-800 dark:bg-gray-800/50">
                <span className="font-mono text-gray-900 dark:text-gray-100">{gen.numbers.join(", ")}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  [{gen.min}-{gen.max}] {gen.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the minimum and maximum values for your desired range.</li>
            <li>Set how many random numbers to generate (1 to 100).</li>
            <li>Choose whether to allow duplicate numbers and whether to sort the results.</li>
            <li>Click &quot;Generate&quot; to create your random numbers.</li>
            <li>Previous generations are saved in the history section for reference.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This random number generator uses the Web Crypto API (crypto.getRandomValues) for high-quality randomness, unlike Math.random() which uses a pseudo-random algorithm that is not cryptographically secure. When generating unique (no duplicates) numbers, it uses a Fisher-Yates shuffle algorithm, which guarantees uniform distribution across all possible permutations. The tool supports generating up to 100 numbers at once and maintains a history of your last 10 generations. All processing happens locally in your browser.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the numbers truly random?</h3>
              <p className="text-gray-700 dark:text-gray-300">The numbers are generated using your browser&apos;s cryptographically secure random number generator (crypto.getRandomValues), which is suitable for security-sensitive applications and provides high-quality randomness.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What happens when I disable duplicates?</h3>
              <p className="text-gray-700 dark:text-gray-300">Each number in the result set will be unique. The quantity cannot exceed the range size (max - min + 1) when duplicates are disabled. A Fisher-Yates shuffle ensures fair selection.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I generate negative numbers?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. Simply enter negative values for the minimum and/or maximum fields. For example, set min to -50 and max to 50 to generate numbers in that range.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the history saved when I leave the page?</h3>
              <p className="text-gray-700 dark:text-gray-300">No, the history is stored only in memory for the current session. Refreshing or navigating away will clear it. You can use the Copy Result button to save important results.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
