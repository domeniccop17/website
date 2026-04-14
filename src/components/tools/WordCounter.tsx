"use client";

import { useState, useMemo } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const charCount = text.length;
    const charNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim() === "" ? [] : text.trim().split(/\s+/);
    const wordCount = words.length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const sentenceCount = text.trim() === "" ? 0 : sentences.length;
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
    const paragraphCount = text.trim() === "" ? 0 : paragraphs.length;
    const avgWordLength = wordCount > 0 ? (words.reduce((sum, w) => sum + w.length, 0) / wordCount) : 0;
    const readingTime = wordCount / 200;
    const speakingTime = wordCount / 130;

    // Top 5 most used words
    const freq: Record<string, number> = {};
    words.forEach((w) => {
      const lower = w.toLowerCase().replace(/[^a-zA-Z0-9\u00C0-\u024F]/g, "");
      if (lower.length > 0) {
        freq[lower] = (freq[lower] || 0) + 1;
      }
    });
    const topWords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return { charCount, charNoSpaces, wordCount, sentenceCount, paragraphCount, avgWordLength, readingTime, speakingTime, topWords };
  }, [text]);

  function formatTime(minutes: number): string {
    if (minutes < 1) {
      const sec = Math.ceil(minutes * 60);
      return `${sec} sec`;
    }
    const m = Math.floor(minutes);
    const s = Math.round((minutes - m) * 60);
    return s > 0 ? `${m} min ${s} sec` : `${m} min`;
  }

  const reset = () => setText("");

  const copyResult = () => {
    const r = `Words: ${stats.wordCount} | Characters: ${stats.charCount} | Sentences: ${stats.sentenceCount} | Paragraphs: ${stats.paragraphCount} | Reading time: ${formatTime(stats.readingTime)}`;
    navigator.clipboard.writeText(r);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <label htmlFor="wc-text" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Enter or paste your text
        </label>
        <textarea
          id="wc-text"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        />

        {/* Stats Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Words", value: stats.wordCount },
            { label: "Characters", value: stats.charCount },
            { label: "Characters (no spaces)", value: stats.charNoSpaces },
            { label: "Sentences", value: stats.sentenceCount },
            { label: "Paragraphs", value: stats.paragraphCount },
            { label: "Avg Word Length", value: stats.avgWordLength.toFixed(1) },
            { label: "Reading Time (200 WPM)", value: formatTime(stats.readingTime) },
            { label: "Speaking Time (130 WPM)", value: formatTime(stats.speakingTime) },
          ].map((item) => (
            <div key={item.label} className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Top Words */}
        {stats.topWords.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Top 5 Most Used Words</h3>
            <div className="flex flex-wrap gap-2">
              {stats.topWords.map(([word, count]) => (
                <span key={word} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                  {word} <span className="text-xs opacity-70">({count})</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-2">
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
            <li>Type or paste your text into the large text area above.</li>
            <li>All statistics update instantly as you type — no button needed.</li>
            <li>View word count, character count, sentences, paragraphs, and more in the stats grid.</li>
            <li>Check the top 5 most frequently used words displayed below the stats.</li>
            <li>Click Copy Result to copy a summary to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Word Counter provides real-time text analysis as you type. It uses standard linguistic rules: words are separated by whitespace, sentences end with periods, exclamation marks, or question marks, and paragraphs are separated by blank lines. The reading time estimate uses 200 words per minute, which is the average adult silent reading speed according to research published in the Journal of Memory and Language. Speaking time uses 130 WPM, the average pace for presentations recommended by speech coaches.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "How are words counted?", a: "Words are defined as sequences of non-whitespace characters separated by spaces, tabs, or newlines. This matches how most word processors count words." },
            { q: "How is reading time calculated?", a: "Reading time is based on 200 words per minute, which is the widely accepted average for adult readers. Actual speed varies by complexity and familiarity with the topic." },
            { q: "What counts as a sentence?", a: "A sentence is detected by splitting text on periods (.), exclamation marks (!), and question marks (?). Abbreviations like 'Dr.' may slightly inflate the count." },
            { q: "How are paragraphs detected?", a: "Paragraphs are separated by one or more blank lines (double newline). A single line break does not start a new paragraph." },
            { q: "Does it count HTML tags or markdown?", a: "Yes, HTML tags and markdown syntax are counted as part of the text. For a clean count, paste plain text without formatting." },
            { q: "Is my text sent to a server?", a: "No. Everything runs locally in your browser. Your text never leaves your device." },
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
