"use client";

import { useState, useMemo } from "react";

export default function ReadingTimeEstimator() {
  const [text, setText] = useState("");

  const analysis = useMemo(() => {
    if (text.trim() === "") {
      return null;
    }

    const words = text.trim().split(/\s+/);
    const wordCount = words.length;
    const totalChars = words.reduce((sum, w) => sum + w.replace(/[^a-zA-Z0-9\u00C0-\u024F]/g, "").length, 0);
    const avgWordLength = wordCount > 0 ? totalChars / wordCount : 0;

    let difficulty: string;
    let difficultyColor: string;
    if (avgWordLength < 5) {
      difficulty = "Easy";
      difficultyColor = "text-green-600 dark:text-green-400";
    } else if (avgWordLength <= 7) {
      difficulty = "Moderate";
      difficultyColor = "text-yellow-600 dark:text-yellow-400";
    } else {
      difficulty = "Advanced";
      difficultyColor = "text-red-600 dark:text-red-400";
    }

    const slow = wordCount / 200;
    const medium = wordCount / 250;
    const fast = wordCount / 300;
    const speaking = wordCount / 130;

    return { wordCount, avgWordLength, difficulty, difficultyColor, slow, medium, fast, speaking };
  }, [text]);

  function formatTime(minutes: number): string {
    if (minutes < 1) {
      const sec = Math.max(1, Math.ceil(minutes * 60));
      return `${sec} sec`;
    }
    const m = Math.floor(minutes);
    const s = Math.round((minutes - m) * 60);
    return s > 0 ? `${m} min ${s} sec` : `${m} min`;
  }

  const reset = () => setText("");

  const copyResult = () => {
    if (!analysis) return;
    const r = `Word count: ${analysis.wordCount}\nReading time (200 WPM): ${formatTime(analysis.slow)}\nReading time (250 WPM): ${formatTime(analysis.medium)}\nReading time (300 WPM): ${formatTime(analysis.fast)}\nSpeaking time (130 WPM): ${formatTime(analysis.speaking)}\nDifficulty: ${analysis.difficulty}\nAvg word length: ${analysis.avgWordLength.toFixed(1)} chars`;
    navigator.clipboard.writeText(r);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <label htmlFor="rt-text" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Paste your text
        </label>
        <textarea
          id="rt-text"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste an article, essay, or any text to estimate reading time..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        />

        {analysis && (
          <div className="mt-6 space-y-6">
            {/* Word Count & Difficulty */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400">Word Count</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{analysis.wordCount.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400">Avg Word Length</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{analysis.avgWordLength.toFixed(1)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">characters</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400">Difficulty Level</p>
                <p className={`text-3xl font-bold ${analysis.difficultyColor}`}>{analysis.difficulty}</p>
              </div>
            </div>

            {/* Reading Times */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">Estimated Reading Time</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-gray-200 bg-white p-4 text-center dark:border-gray-700 dark:bg-gray-800">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Slow (200 WPM)</p>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{formatTime(analysis.slow)}</p>
                </div>
                <div className="rounded-lg border border-primary-300 bg-primary-50 p-4 text-center dark:border-primary-700 dark:bg-primary-900/20">
                  <p className="text-xs text-primary-600 dark:text-primary-400">Average (250 WPM)</p>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{formatTime(analysis.medium)}</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-4 text-center dark:border-gray-700 dark:bg-gray-800">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Fast (300 WPM)</p>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{formatTime(analysis.fast)}</p>
                </div>
              </div>
            </div>

            {/* Speaking Time */}
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400">Speaking Time (130 WPM)</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{formatTime(analysis.speaking)}</p>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {analysis && (
            <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Paste your article, blog post, essay, or any text into the text area above.</li>
            <li>The tool instantly calculates the word count and estimated reading time at three different speeds.</li>
            <li>Review the difficulty level, which is based on average word length.</li>
            <li>Use the speaking time estimate to plan presentations or speeches.</li>
            <li>Click Copy Result to save the full analysis to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Reading Time Estimator calculates how long it takes to read any piece of text at three different speeds. The average adult reads at about 200-300 words per minute, according to research by Marc Brysbaert published in 2019. The tool also measures text difficulty using average word length — shorter words correlate with simpler, more accessible writing, while longer words typically indicate more technical or academic content. Speaking time is calculated at 130 words per minute, which is the recommended pace for clear public speaking.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "Why three different reading speeds?", a: "People read at different speeds. 200 WPM is typical for careful reading, 250 WPM is the average, and 300 WPM represents fast readers. Most online content is consumed at roughly 250 WPM." },
            { q: "How is difficulty calculated?", a: "Difficulty is based on average word length. Words averaging under 5 characters are rated Easy, 5-7 characters are Moderate, and over 7 characters are Advanced. This correlates well with readability indices like the Flesch-Kincaid scale." },
            { q: "Is speaking time accurate for presentations?", a: "The 130 WPM estimate is a good baseline. Professional speakers typically range from 120-150 WPM. Adjust based on your personal pace and whether you plan pauses for emphasis." },
            { q: "Does formatting affect the count?", a: "The tool counts all whitespace-separated tokens as words. Markdown syntax, HTML tags, and URLs are counted as words. Paste plain text for the most accurate results." },
            { q: "Can I use this for languages other than English?", a: "The word count works for any language that uses spaces between words. However, reading speed and difficulty estimates are calibrated for English text." },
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
