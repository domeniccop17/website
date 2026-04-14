"use client";

import { useState, useCallback, useMemo } from "react";

const DICE_SIDES = [4, 6, 8, 10, 12, 20, 100];

interface RollEntry {
  id: number;
  dice: number[];
  sides: number;
  total: number;
  timestamp: string;
}

export default function DiceRoller() {
  const [numDice, setNumDice] = useState("1");
  const [sides, setSides] = useState("6");
  const [results, setResults] = useState<number[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [history, setHistory] = useState<RollEntry[]>([]);
  const [rollKey, setRollKey] = useState(0);
  const [idCounter, setIdCounter] = useState(0);

  const roll = useCallback(() => {
    const count = Math.min(10, Math.max(1, parseInt(numDice) || 1));
    const s = parseInt(sides) || 6;

    setIsRolling(true);
    setRollKey((prev) => prev + 1);

    setTimeout(() => {
      const array = new Uint32Array(count);
      crypto.getRandomValues(array);
      const diceResults = Array.from(array).map((val) => (val % s) + 1);
      setResults(diceResults);

      const total = diceResults.reduce((sum, v) => sum + v, 0);
      const entry: RollEntry = {
        id: idCounter,
        dice: [...diceResults],
        sides: s,
        total,
        timestamp: new Date().toLocaleTimeString(),
      };
      setIdCounter((prev) => prev + 1);
      setHistory((prev) => [entry, ...prev].slice(0, 10));
      setIsRolling(false);
    }, 400);
  }, [numDice, sides, idCounter]);

  const stats = useMemo(() => {
    if (history.length === 0) return null;
    const allTotals = history.map((h) => h.total);
    const avg = allTotals.reduce((a, b) => a + b, 0) / allTotals.length;
    const min = Math.min(...allTotals);
    const max = Math.max(...allTotals);
    return { avg: avg.toFixed(1), min, max };
  }, [history]);

  const total = results.reduce((sum, v) => sum + v, 0);

  const reset = () => {
    setNumDice("1");
    setSides("6");
    setResults([]);
    setHistory([]);
    setIsRolling(false);
  };

  const copyResult = () => {
    if (results.length === 0) return;
    const text = `Dice: ${results.join(", ")} | Total: ${total}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Roller Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dr-num" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Dice (1-10)</label>
            <input
              id="dr-num"
              type="number"
              min={1}
              max={10}
              value={numDice}
              onChange={(e) => setNumDice(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="dr-sides" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Sides per Die</label>
            <select
              id="dr-sides"
              value={sides}
              onChange={(e) => setSides(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {DICE_SIDES.map((s) => (
                <option key={s} value={s}>d{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={roll} disabled={isRolling} className="rounded-lg bg-primary-600 px-6 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">
            {isRolling ? "Rolling..." : "Roll"}
          </button>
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

          <style jsx>{`
            @keyframes diceShake {
              0%, 100% { transform: translate(0, 0) rotate(0deg); }
              15% { transform: translate(-3px, -3px) rotate(-5deg); }
              30% { transform: translate(3px, -1px) rotate(3deg); }
              45% { transform: translate(-2px, 2px) rotate(-3deg); }
              60% { transform: translate(2px, 1px) rotate(5deg); }
              75% { transform: translate(-1px, -2px) rotate(-2deg); }
              90% { transform: translate(1px, 2px) rotate(1deg); }
            }
          `}</style>

          <div className="mb-4 flex flex-wrap justify-center gap-3">
            {results.map((val, idx) => (
              <div
                key={`${rollKey}-${idx}`}
                className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-primary-300 bg-white text-2xl font-bold text-primary-700 shadow-md dark:border-primary-600 dark:bg-gray-800 dark:text-primary-300"
                style={{
                  animation: "diceShake 0.4s ease-in-out",
                }}
              >
                {val}
              </div>
            ))}
          </div>

          <div className="text-center">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">Total: {total}</span>
          </div>
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Roll Statistics</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Average Total</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.avg}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Min Total</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.min}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Max Total</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.max}</p>
            </div>
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Roll History (Last 10)</h2>
          <div className="space-y-2">
            {history.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-4 py-2 text-sm dark:border-gray-800 dark:bg-gray-800/50">
                <span className="font-mono text-gray-900 dark:text-gray-100">
                  {entry.dice.join(" + ")} = <span className="font-bold">{entry.total}</span>
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {entry.dice.length}d{entry.sides} {entry.timestamp}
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
            <li>Choose how many dice to roll (1 to 10).</li>
            <li>Select the type of die: d4, d6, d8, d10, d12, d20, or d100.</li>
            <li>Click &quot;Roll&quot; to roll the dice and see each individual result plus the total.</li>
            <li>View your roll history and statistics (average, min, max) below.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This dice roller supports the standard polyhedral dice used in tabletop role-playing games like Dungeons &amp; Dragons, first published by TSR in 1974. The d20 (twenty-sided die, an icosahedron) is the most iconic RPG die, used for attack rolls, saving throws, and ability checks. The d100 (percentile die) is traditionally rolled using two d10s but is simulated here directly. All random values are generated using the Web Crypto API for uniform distribution. The tool tracks your last 10 rolls with running statistics.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the dice rolls fair?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. Each face of the die has an equal probability of appearing. The randomness comes from the browser&apos;s crypto.getRandomValues() function, which provides uniform distribution.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What dice types are available?</h3>
              <p className="text-gray-700 dark:text-gray-300">The tool supports d4, d6, d8, d10, d12, d20, and d100 -- the standard set of polyhedral dice used in tabletop RPGs. The d6 is the common six-sided die found in most board games.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I roll different types of dice at once?</h3>
              <p className="text-gray-700 dark:text-gray-300">Currently, all dice in a single roll must have the same number of sides. To roll mixed dice types, perform separate rolls and add the totals manually.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What do the statistics show?</h3>
              <p className="text-gray-700 dark:text-gray-300">The statistics section shows the average total, minimum total, and maximum total from your last 10 rolls. This helps you see your rolling trends over the session.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the history preserved when I refresh the page?</h3>
              <p className="text-gray-700 dark:text-gray-300">No, the roll history exists only in your current browser session. Refreshing the page will clear all rolls and statistics.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
