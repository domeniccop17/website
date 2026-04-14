"use client";

import { useState, useCallback } from "react";

type Preset = "powerball" | "megamillions" | "euromillions" | "custom";

interface GeneratedSet {
  main: number[];
  bonus: number[];
  preset: string;
}

const presets: Record<Exclude<Preset, "custom">, { label: string; mainCount: number; mainMax: number; bonusCount: number; bonusMax: number }> = {
  powerball: { label: "Powerball", mainCount: 5, mainMax: 69, bonusCount: 1, bonusMax: 26 },
  megamillions: { label: "Mega Millions", mainCount: 5, mainMax: 70, bonusCount: 1, bonusMax: 25 },
  euromillions: { label: "EuroMillions", mainCount: 5, mainMax: 50, bonusCount: 2, bonusMax: 12 },
};

function generateNumbers(count: number, max: number, min: number = 1): number[] {
  const numbers: number[] = [];
  while (numbers.length < count) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    const num = (arr[0] % (max - min + 1)) + min;
    if (!numbers.includes(num)) {
      numbers.push(num);
    }
  }
  return numbers.sort((a, b) => a - b);
}

export default function LuckyNumberGenerator() {
  const [preset, setPreset] = useState<Preset>("powerball");
  const [customMin, setCustomMin] = useState("1");
  const [customMax, setCustomMax] = useState("49");
  const [customCount, setCustomCount] = useState("6");
  const [customBonusCount, setCustomBonusCount] = useState("0");
  const [customBonusMax, setCustomBonusMax] = useState("10");
  const [currentSet, setCurrentSet] = useState<GeneratedSet | null>(null);
  const [history, setHistory] = useState<GeneratedSet[]>([]);

  const generate = useCallback(() => {
    let main: number[];
    let bonus: number[];
    let label: string;

    if (preset === "custom") {
      const min = parseInt(customMin, 10) || 1;
      const max = parseInt(customMax, 10) || 49;
      const count = Math.min(parseInt(customCount, 10) || 6, max - min + 1);
      const bCount = parseInt(customBonusCount, 10) || 0;
      const bMax = parseInt(customBonusMax, 10) || 10;
      main = generateNumbers(count, max, min);
      bonus = bCount > 0 ? generateNumbers(Math.min(bCount, bMax), bMax) : [];
      label = "Custom";
    } else {
      const p = presets[preset];
      main = generateNumbers(p.mainCount, p.mainMax);
      bonus = generateNumbers(p.bonusCount, p.bonusMax);
      label = p.label;
    }

    const newSet: GeneratedSet = { main, bonus, preset: label };
    setCurrentSet(newSet);
    setHistory((prev) => [newSet, ...prev].slice(0, 5));
  }, [preset, customMin, customMax, customCount, customBonusCount, customBonusMax]);

  const reset = () => {
    setCurrentSet(null);
    setHistory([]);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Lottery Preset</label>
          <div className="flex flex-wrap gap-2">
            {(["powerball", "megamillions", "euromillions", "custom"] as Preset[]).map((p) => (
              <button
                key={p}
                onClick={() => setPreset(p)}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${preset === p ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                {p === "custom" ? "Custom" : presets[p].label}
              </button>
            ))}
          </div>
        </div>

        {preset === "custom" && (
          <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Min</label>
              <input type="number" value={customMin} onChange={(e) => setCustomMin(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Max</label>
              <input type="number" value={customMax} onChange={(e) => setCustomMax(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Count</label>
              <input type="number" value={customCount} onChange={(e) => setCustomCount(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Bonus #</label>
              <input type="number" value={customBonusCount} onChange={(e) => setCustomBonusCount(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Bonus Max</label>
              <input type="number" value={customBonusMax} onChange={(e) => setCustomBonusMax(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <button onClick={generate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Generate Numbers
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {currentSet && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Your Lucky Numbers ({currentSet.preset})</h2>
          <div className="flex flex-wrap items-center gap-3">
            {currentSet.main.map((num, i) => (
              <div key={`main-${i}`} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow-md">
                {num}
              </div>
            ))}
            {currentSet.bonus.length > 0 && (
              <>
                <span className="text-2xl text-gray-400">+</span>
                {currentSet.bonus.map((num, i) => (
                  <div key={`bonus-${i}`} className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 text-lg font-bold text-white shadow-md">
                    {num}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {history.length > 1 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">History (Last 5)</h2>
          <div className="space-y-3">
            {history.slice(1).map((set, idx) => (
              <div key={idx} className="flex flex-wrap items-center gap-2 rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
                <span className="mr-2 text-xs text-gray-500 dark:text-gray-400">{set.preset}</span>
                {set.main.map((num, i) => (
                  <div key={`h-main-${i}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500/20 text-sm font-semibold text-primary-700 dark:text-primary-300">
                    {num}
                  </div>
                ))}
                {set.bonus.length > 0 && (
                  <>
                    <span className="text-gray-400">+</span>
                    {set.bonus.map((num, i) => (
                      <div key={`h-bonus-${i}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-500/20 text-sm font-semibold text-yellow-700 dark:text-yellow-300">
                        {num}
                      </div>
                    ))}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Select a lottery preset (Powerball, Mega Millions, EuroMillions) or choose Custom.</li>
          <li>For Custom mode, configure the min, max, count, and bonus settings.</li>
          <li>Click &ldquo;Generate Numbers&rdquo; to get your lucky numbers.</li>
          <li>View your numbers displayed as colored balls.</li>
          <li>Generate again to add to your history (last 5 generations saved).</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Lucky Number Generator creates random lottery-style numbers using cryptographically secure randomness.
          It supports popular lottery formats including Powerball, Mega Millions, and EuroMillions, or you can define
          your own custom range and count. The tool uses the Web Crypto API for true randomness and keeps a history
          of your last 5 generations for easy comparison.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the numbers truly random?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, the generator uses the Web Crypto API (crypto.getRandomValues) which provides cryptographically secure random numbers.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can the same number appear twice?</h3>
            <p className="text-gray-700 dark:text-gray-300">No, main numbers and bonus numbers are each drawn without replacement, just like real lottery draws.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between main and bonus numbers?</h3>
            <p className="text-gray-700 dark:text-gray-300">Main numbers (blue balls) are drawn from the main pool, while bonus numbers (yellow balls) come from a separate, smaller pool, matching real lottery formats.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Will these numbers help me win the lottery?</h3>
            <p className="text-gray-700 dark:text-gray-300">Every set of numbers has an equal chance of winning. This tool does not increase your odds. Please gamble responsibly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
