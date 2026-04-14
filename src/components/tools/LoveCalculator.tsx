"use client";

import { useState, useCallback } from "react";

function calculateLoveScore(name1: string, name2: string): number {
  const combined = (name1 + name2).toUpperCase().replace(/[^A-Z]/g, "");
  const target = "LOVESTRUE";
  const counts: number[] = [];

  for (const ch of target) {
    let count = 0;
    for (const c of combined) {
      if (c === ch) count++;
    }
    counts.push(count);
  }

  let digits = counts;
  while (digits.length > 2) {
    const next: number[] = [];
    for (let i = 0; i < digits.length - 1; i++) {
      next.push(digits[i] + digits[i + 1]);
    }
    digits = next;
  }

  // Reduce to ensure 0-99 range
  while (digits.length > 2) {
    const next: number[] = [];
    for (let i = 0; i < digits.length - 1; i++) {
      next.push(digits[i] + digits[i + 1]);
    }
    digits = next;
  }

  if (digits.length === 2) {
    let score = digits[0] * 10 + digits[1];
    if (score > 99) score = score % 100;
    return score;
  }
  if (digits.length === 1) {
    return digits[0] % 100;
  }
  return 0;
}

function getMessage(score: number): string {
  if (score <= 10) return "Not much spark here, but you never know!";
  if (score <= 30) return "Keep looking! There might be someone better suited for you.";
  if (score <= 50) return "There is some potential here. Give it time!";
  if (score <= 60) return "A promising connection! Worth exploring further.";
  if (score <= 70) return "Great chemistry! You two could really work well together.";
  if (score <= 80) return "Excellent match! The stars seem to be aligned.";
  if (score <= 90) return "Amazing compatibility! You are practically made for each other.";
  return "Soulmates! This is a once-in-a-lifetime connection!";
}

function getHeartColor(score: number): string {
  if (score <= 30) return "text-gray-400";
  if (score <= 60) return "text-pink-400";
  if (score <= 80) return "text-red-400";
  return "text-red-600";
}

export default function LoveCalculator() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState<{ score: number; message: string } | null>(null);
  const [animating, setAnimating] = useState(false);

  const calculate = useCallback(() => {
    if (!name1.trim() || !name2.trim()) return;
    setAnimating(true);
    setResult(null);

    setTimeout(() => {
      const score = calculateLoveScore(name1, name2);
      setResult({ score, message: getMessage(score) });
      setAnimating(false);
    }, 1000);
  }, [name1, name2]);

  const reset = () => {
    setName1("");
    setName2("");
    setResult(null);
    setAnimating(false);
  };

  return (
    <div>
      <div className="mb-4 rounded-lg border border-pink-300 bg-pink-50 p-4 text-pink-800 dark:border-pink-700 dark:bg-pink-900/30 dark:text-pink-300">
        <strong>Disclaimer:</strong> This is a fun, novelty tool for entertainment purposes only. Results are not based on any real compatibility science.
      </div>

      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Name 1</label>
            <input
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="Enter first name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Name 2</label>
            <input
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="Enter second name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={calculate} disabled={animating} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">
            {animating ? "Calculating..." : "Calculate Love"}
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {animating && (
        <div className="mb-8 text-center">
          <p className="animate-pulse text-6xl">&#10084;&#65039;</p>
        </div>
      )}

      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className={`mb-2 text-6xl ${getHeartColor(result.score)}`}>&#10084;&#65039;</p>
          <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
            {name1} &amp; {name2}
          </p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.score}%</p>
          <div className="mx-auto mt-3 h-4 w-64 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 to-red-500 transition-all duration-1000"
              style={{ width: `${result.score}%` }}
            />
          </div>
          <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">{result.message}</p>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the first name in the &ldquo;Name 1&rdquo; field.</li>
          <li>Enter the second name in the &ldquo;Name 2&rdquo; field.</li>
          <li>Click &ldquo;Calculate Love&rdquo; to see the compatibility score.</li>
          <li>View the percentage result and compatibility message.</li>
          <li>Click &ldquo;Reset&rdquo; to try different names.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Love Calculator is a fun novelty tool that generates a compatibility score from two names. It works by
          counting letter occurrences of the letters in &ldquo;LOVES TRUE&rdquo; from the combined names and reducing adjacent digits
          until a two-digit score remains. This is a classic playground-style love calculator meant purely for entertainment.
          Real compatibility depends on communication, shared values, and mutual respect.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the score calculated?</h3>
            <p className="text-gray-700 dark:text-gray-300">The combined names are checked for occurrences of each letter in &ldquo;LOVES TRUE&rdquo;. The resulting counts are reduced by summing adjacent pairs until only two digits remain.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is this scientifically accurate?</h3>
            <p className="text-gray-700 dark:text-gray-300">Not at all! This is purely for fun and entertainment. No real compatibility science is involved.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do I get different scores with different name spellings?</h3>
            <p className="text-gray-700 dark:text-gray-300">Since the algorithm counts letter occurrences, different spellings will produce different letter counts and therefore different scores.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use nicknames?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, you can enter any name or nickname. Try different variations to see how the score changes!</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does a score of 0 mean?</h3>
            <p className="text-gray-700 dark:text-gray-300">A low score just means the letter patterns did not match well. It says nothing about real-life compatibility!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
