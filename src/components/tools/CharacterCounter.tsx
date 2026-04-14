"use client";

import { useState, useMemo } from "react";

interface PlatformLimit {
  name: string;
  limit: number;
}

const PLATFORMS: PlatformLimit[] = [
  { name: "Twitter / X", limit: 280 },
  { name: "SMS", limit: 160 },
  { name: "YouTube Title", limit: 100 },
  { name: "Instagram Bio", limit: 150 },
  { name: "Instagram Caption", limit: 2200 },
  { name: "TikTok Caption", limit: 2200 },
  { name: "LinkedIn Post", limit: 3000 },
  { name: "Meta / Facebook Post", limit: 63206 },
];

function getBarColor(pct: number): string {
  if (pct > 100) return "bg-red-500";
  if (pct >= 80) return "bg-yellow-500";
  return "bg-green-500";
}

function getTextColor(pct: number): string {
  if (pct > 100) return "text-red-600 dark:text-red-400";
  if (pct >= 80) return "text-yellow-600 dark:text-yellow-400";
  return "text-green-600 dark:text-green-400";
}

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const charCount = useMemo(() => text.length, [text]);

  const reset = () => setText("");

  const copyResult = () => {
    const lines = PLATFORMS.map((p) => {
      const pct = ((charCount / p.limit) * 100).toFixed(1);
      const status = charCount > p.limit ? "OVER" : "OK";
      return `${p.name}: ${charCount}/${p.limit} (${pct}%) ${status}`;
    });
    navigator.clipboard.writeText(`Characters: ${charCount}\n${lines.join("\n")}`);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <label htmlFor="cc-text" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Enter your text
        </label>
        <textarea
          id="cc-text"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        />

        <div className="mt-2 text-right">
          <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{charCount}</span>
          <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">characters</span>
        </div>

        {/* Platform Limits */}
        <div className="mt-6 space-y-4">
          {PLATFORMS.map((platform) => {
            const pct = charCount === 0 ? 0 : (charCount / platform.limit) * 100;
            const barWidth = Math.min(pct, 100);
            return (
              <div key={platform.name}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{platform.name}</span>
                  <span className={`text-sm font-medium ${getTextColor(pct)}`}>
                    {charCount} / {platform.limit.toLocaleString()}
                    {pct > 100 && <span className="ml-1 text-xs">(over by {charCount - platform.limit})</span>}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className={`h-2.5 rounded-full transition-all ${getBarColor(pct)}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Copy Result
          </button>
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Type or paste your text into the text area above.</li>
            <li>Watch the character count update in real time as you type.</li>
            <li>Review the color-coded progress bars for each social media platform.</li>
            <li>Green means under 80% of the limit, yellow means 80-100%, and red means over the limit.</li>
            <li>Click Copy Result to copy the full breakdown to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Character Counter helps you stay within platform-specific character limits when writing social media posts, bios, and captions. Twitter/X enforces a strict 280-character limit since they doubled it from 140 in 2017. Instagram allows up to 2,200 characters for captions but only displays the first two lines before truncating. LinkedIn expanded its post limit to 3,000 characters in 2023. All counting happens in your browser with nothing stored or transmitted.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "Do emojis count as one character?", a: "Emojis may count as 2 or more characters in JavaScript's string length because many emojis use multiple Unicode code points. Twitter counts most emojis as 2 characters." },
            { q: "Are the character limits always accurate?", a: "The limits shown reflect publicly documented maximums as of 2024. Platforms occasionally change their limits, so check the platform's official guidelines for the latest numbers." },
            { q: "Does this count spaces?", a: "Yes. The character count includes all characters including spaces, punctuation, and line breaks, which is how most platforms count characters." },
            { q: "Why is the Facebook limit so high?", a: "Meta/Facebook allows up to 63,206 characters per post, which is much higher than most other platforms. However, only the first few lines are shown before a 'See more' link." },
            { q: "What do the bar colors mean?", a: "Green means your text is under 80% of the platform's limit. Yellow means you are between 80% and 100%. Red means you have exceeded the character limit." },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">{item.q}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
