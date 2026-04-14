"use client";

import { useState, useCallback } from "react";

export default function CoinFlip() {
  const [result, setResult] = useState<"heads" | "tails" | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [totalFlips, setTotalFlips] = useState(0);
  const [headsCount, setHeadsCount] = useState(0);
  const [tailsCount, setTailsCount] = useState(0);
  const [flipKey, setFlipKey] = useState(0);

  const flip = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    setFlipKey((prev) => prev + 1);

    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const outcome: "heads" | "tails" = array[0] % 2 === 0 ? "heads" : "tails";

    setTimeout(() => {
      setResult(outcome);
      setTotalFlips((prev) => prev + 1);
      if (outcome === "heads") {
        setHeadsCount((prev) => prev + 1);
      } else {
        setTailsCount((prev) => prev + 1);
      }
      setIsFlipping(false);
    }, 600);
  }, [isFlipping]);

  const resetStats = () => {
    setResult(null);
    setTotalFlips(0);
    setHeadsCount(0);
    setTailsCount(0);
    setIsFlipping(false);
  };

  const headsPercent = totalFlips > 0 ? ((headsCount / totalFlips) * 100).toFixed(1) : "0.0";
  const tailsPercent = totalFlips > 0 ? ((tailsCount / totalFlips) * 100).toFixed(1) : "0.0";

  return (
    <div>
      {/* Coin Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Coin Display */}
        <div className="mb-6 flex justify-center">
          <div className="relative" style={{ perspective: "600px" }}>
            <div
              key={flipKey}
              className={`flex h-40 w-40 items-center justify-center rounded-full border-4 text-5xl font-bold shadow-lg transition-colors ${
                result === "heads"
                  ? "border-yellow-400 bg-yellow-100 text-yellow-700 dark:border-yellow-500 dark:bg-yellow-900/40 dark:text-yellow-300"
                  : result === "tails"
                  ? "border-gray-400 bg-gray-100 text-gray-700 dark:border-gray-500 dark:bg-gray-700 dark:text-gray-200"
                  : "border-gray-300 bg-gray-50 text-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-500"
              }`}
              style={{
                animation: isFlipping ? "coinFlip 0.6s ease-in-out" : "none",
              }}
            >
              {result === "heads" ? "H" : result === "tails" ? "T" : "?"}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes coinFlip {
            0% {
              transform: rotateY(0deg) scale(1);
            }
            25% {
              transform: rotateY(450deg) scale(1.1);
            }
            50% {
              transform: rotateY(900deg) scale(1.05);
            }
            75% {
              transform: rotateY(1260deg) scale(1);
            }
            100% {
              transform: rotateY(1440deg) scale(1);
            }
          }
        `}</style>

        {result && !isFlipping && (
          <p className="mb-4 text-center text-3xl font-bold text-primary-600 dark:text-primary-400">
            {result === "heads" ? "Heads!" : "Tails!"}
          </p>
        )}

        <div className="flex justify-center gap-2">
          <button
            onClick={flip}
            disabled={isFlipping}
            className="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
          >
            {isFlipping ? "Flipping..." : "Flip Coin"}
          </button>
          <button onClick={resetStats} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset Stats</button>
        </div>
      </div>

      {/* Statistics */}
      {totalFlips > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Statistics</h2>
          <div className="grid gap-3 sm:grid-cols-5">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Flips</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalFlips}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Heads</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{headsCount}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Tails</p>
              <p className="text-2xl font-bold text-gray-700 dark:text-gray-300">{tailsCount}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Heads %</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{headsPercent}%</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Tails %</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{tailsPercent}%</p>
            </div>
          </div>

          {/* Visual bar */}
          <div className="mt-4">
            <div className="flex h-4 w-full overflow-hidden rounded-full">
              <div
                className="bg-yellow-400 transition-all dark:bg-yellow-500"
                style={{ width: `${headsPercent}%` }}
              />
              <div
                className="bg-gray-400 transition-all dark:bg-gray-500"
                style={{ width: `${tailsPercent}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Heads {headsPercent}%</span>
              <span>Tails {tailsPercent}%</span>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Click the &quot;Flip Coin&quot; button to flip the virtual coin.</li>
            <li>Watch the coin animation and see whether it lands on Heads (H) or Tails (T).</li>
            <li>Track your results in the statistics panel showing counts and percentages.</li>
            <li>Click &quot;Reset Stats&quot; to clear all statistics and start over.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This virtual coin flipper uses the Web Crypto API for an unbiased 50/50 random outcome, making it more reliable than a physical coin which can have slight biases due to weight distribution. The law of large numbers, a theorem proven by Jacob Bernoulli in 1713, predicts that the heads/tails percentages will converge toward 50% as the number of flips increases. The CSS rotation animation simulates a real coin flip with a 0.6-second 3D rotation effect. Statistics are tracked throughout your session so you can observe probability convergence firsthand.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the coin flip truly 50/50?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. The result is determined by a cryptographically secure random bit (even = heads, odd = tails), giving an exact 50% probability for each outcome, unlike real coins which can have very slight physical biases.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does my percentage not show exactly 50%?</h3>
              <p className="text-gray-700 dark:text-gray-300">This is normal statistical variance. With a small number of flips, deviations from 50% are expected. As you increase the number of flips, the percentages will tend to converge toward 50%, as predicted by the law of large numbers.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the statistics saved between sessions?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. Statistics are stored in memory only for the current page session. Refreshing the page or navigating away will reset all counts to zero.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I flip multiple coins at once?</h3>
              <p className="text-gray-700 dark:text-gray-300">This tool flips one coin at a time. For multiple simultaneous random binary outcomes, consider using the Random Number Generator with a range of 0-1.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
