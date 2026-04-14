"use client";

import { useState, useMemo, useCallback } from "react";

function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 2) return 1;

  let count = 0;
  const vowels = "aeiouy";
  let prevVowel = false;

  for (let i = 0; i < w.length; i++) {
    const isVowel = vowels.includes(w[i]);
    if (isVowel && !prevVowel) {
      count++;
    }
    prevVowel = isVowel;
  }

  // Silent e
  if (w.endsWith("e") && count > 1) {
    count--;
  }

  // Common suffixes that add syllables
  if (w.endsWith("le") && w.length > 2 && !vowels.includes(w[w.length - 3])) {
    count++;
  }

  return Math.max(1, count);
}

function splitSentences(text: string): string[] {
  return text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function splitWords(text: string): string[] {
  return text
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z'-]/g, ""))
    .filter((w) => w.length > 0);
}

interface ReadabilityResult {
  fleschEase: number;
  fleschGrade: number;
  gunningFog: number;
  avgSentenceLength: number;
  avgSyllablesPerWord: number;
  totalSentences: number;
  totalWords: number;
  totalSyllables: number;
  complexWords: number;
  interpretation: string;
}

function analyze(text: string): ReadabilityResult | null {
  const sentences = splitSentences(text);
  const words = splitWords(text);

  if (words.length === 0 || sentences.length === 0) return null;

  const totalWords = words.length;
  const totalSentences = sentences.length;
  const syllableCounts = words.map(countSyllables);
  const totalSyllables = syllableCounts.reduce((a, b) => a + b, 0);
  const complexWords = syllableCounts.filter((s) => s >= 3).length;

  const avgSentenceLength = totalWords / totalSentences;
  const avgSyllablesPerWord = totalSyllables / totalWords;

  const fleschEase = 206.835 - 1.015 * avgSentenceLength - 84.6 * avgSyllablesPerWord;
  const fleschGrade = 0.39 * avgSentenceLength + 11.8 * avgSyllablesPerWord - 15.59;
  const gunningFog = 0.4 * (avgSentenceLength + 100 * (complexWords / totalWords));

  let interpretation = "";
  const ease = Math.round(fleschEase);
  if (ease >= 90) interpretation = "Very Easy - Easily understood by an average 11-year-old";
  else if (ease >= 80) interpretation = "Easy - Conversational English for consumers";
  else if (ease >= 70) interpretation = "Fairly Easy - Suitable for 7th grade students";
  else if (ease >= 60) interpretation = "Standard - Easily understood by 13-15 year olds";
  else if (ease >= 50) interpretation = "Fairly Difficult - Suitable for high school students";
  else if (ease >= 30) interpretation = "Difficult - Best understood by college students";
  else interpretation = "Very Difficult - Best understood by university graduates";

  return {
    fleschEase: Math.max(0, Math.min(100, fleschEase)),
    fleschGrade: Math.max(0, fleschGrade),
    gunningFog: Math.max(0, gunningFog),
    avgSentenceLength,
    avgSyllablesPerWord,
    totalSentences,
    totalWords,
    totalSyllables,
    complexWords,
    interpretation,
  };
}

export default function ReadabilityScore() {
  const [text, setText] = useState("");
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => analyze(text), [text]);

  const handleAnalyze = useCallback(() => {
    if (text.trim()) setShowResult(true);
  }, [text]);

  const handleReset = () => {
    setText("");
    setShowResult(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const r = result;
    const out = `Readability Analysis\n\nFlesch Reading Ease: ${r.fleschEase.toFixed(1)}\nFlesch-Kincaid Grade: ${r.fleschGrade.toFixed(1)}\nGunning Fog Index: ${r.gunningFog.toFixed(1)}\nInterpretation: ${r.interpretation}\n\nTotal Words: ${r.totalWords}\nTotal Sentences: ${r.totalSentences}\nAvg Sentence Length: ${r.avgSentenceLength.toFixed(1)} words\nAvg Syllables/Word: ${r.avgSyllablesPerWord.toFixed(2)}\nComplex Words (3+ syllables): ${r.complexWords}`;
    navigator.clipboard.writeText(out);
  };

  const easeColor = result
    ? result.fleschEase >= 70
      ? "text-green-600 dark:text-green-400"
      : result.fleschEase >= 50
        ? "text-yellow-600 dark:text-yellow-400"
        : "text-red-600 dark:text-red-400"
    : "";

  const easeBg = result
    ? result.fleschEase >= 70
      ? "bg-green-500"
      : result.fleschEase >= 50
        ? "bg-yellow-500"
        : "bg-red-500"
    : "bg-gray-300";

  return (
    <div>
      {/* Input */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Paste Your Text</label>
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); setShowResult(false); }}
            rows={8}
            placeholder="Paste the text you want to analyze for readability..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex gap-3">
          <button onClick={handleAnalyze} disabled={!text.trim()} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Analyze Readability</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* Results */}
      {showResult && result && (
        <>
          {/* Main Score */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Flesch Reading Ease</h2>
              <button onClick={handleCopy} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
            </div>
            <div className="mb-2 text-center">
              <p className={`text-5xl font-bold ${easeColor}`}>{result.fleschEase.toFixed(1)}</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{result.interpretation}</p>
            </div>
            <div className="mx-auto mb-6 h-3 w-full max-w-md overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div className={`h-full rounded-full ${easeBg} transition-all`} style={{ width: `${Math.min(100, result.fleschEase)}%` }} />
            </div>

            {/* Score Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Flesch-Kincaid Grade</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.fleschGrade.toFixed(1)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Grade Level</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Gunning Fog Index</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.gunningFog.toFixed(1)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Years of Education</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">Avg Sentence Length</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.avgSentenceLength.toFixed(1)}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Words per Sentence</p>
              </div>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Detailed Statistics</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Words", value: result.totalWords },
                { label: "Total Sentences", value: result.totalSentences },
                { label: "Total Syllables", value: result.totalSyllables },
                { label: "Complex Words (3+ syl.)", value: result.complexWords },
                { label: "Avg Syllables/Word", value: result.avgSyllablesPerWord.toFixed(2) },
                { label: "Avg Sentence Length", value: result.avgSentenceLength.toFixed(1) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-gray-100 p-3 dark:border-gray-800">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Score Scale */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Flesch Reading Ease Scale</h2>
            <div className="space-y-1">
              {[
                { range: "90-100", label: "Very Easy", desc: "5th grade", color: "bg-green-500" },
                { range: "80-89", label: "Easy", desc: "6th grade", color: "bg-green-400" },
                { range: "70-79", label: "Fairly Easy", desc: "7th grade", color: "bg-lime-400" },
                { range: "60-69", label: "Standard", desc: "8th-9th grade", color: "bg-yellow-400" },
                { range: "50-59", label: "Fairly Difficult", desc: "10th-12th grade", color: "bg-orange-400" },
                { range: "30-49", label: "Difficult", desc: "College", color: "bg-orange-500" },
                { range: "0-29", label: "Very Difficult", desc: "Graduate", color: "bg-red-500" },
              ].map((row) => {
                const [lo, hi] = row.range.split("-").map(Number);
                const active = result.fleschEase >= lo && result.fleschEase <= hi;
                return (
                  <div key={row.range} className={`flex items-center gap-3 rounded px-3 py-2 ${active ? "bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500" : ""}`}>
                    <div className={`h-3 w-3 rounded-full ${row.color}`} />
                    <span className="w-16 text-sm font-medium text-gray-900 dark:text-gray-100">{row.range}</span>
                    <span className="w-32 text-sm text-gray-700 dark:text-gray-300">{row.label}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{row.desc}</span>
                    {active && <span className="ml-auto text-xs font-semibold text-primary-600 dark:text-primary-400">Your text</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Paste the text you want to analyze into the text area.</li>
            <li>Click &quot;Analyze Readability&quot; to calculate all scores.</li>
            <li>Review the Flesch Reading Ease score and its interpretation.</li>
            <li>Check the grade level and Gunning Fog Index for additional context.</li>
            <li>Use the &quot;Copy Result&quot; button to save the full analysis.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Flesch-Kincaid readability tests were developed by Rudolf Flesch and J. Peter Kincaid for the United States Navy in 1975 to assess the readability of technical manuals. The Flesch Reading Ease score ranges from 0 to 100, with higher scores indicating easier readability. The Gunning Fog Index, developed by Robert Gunning in 1952, estimates the years of formal education needed to understand a text on first reading. Most popular media content scores between 60-70 on the Flesch scale, equivalent to an 8th-9th grade reading level.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What Flesch score should I aim for?</h3>
              <p className="text-gray-700 dark:text-gray-300">For general web content, aim for 60-70. For marketing copy, 70-80 is better. Academic writing typically scores 30-50.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How are syllables counted?</h3>
              <p className="text-gray-700 dark:text-gray-300">The tool uses a vowel-group heuristic: it counts groups of consecutive vowels as one syllable, subtracts silent trailing &quot;e,&quot; and ensures a minimum of one syllable per word.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a &quot;complex word&quot; in the Gunning Fog Index?</h3>
              <p className="text-gray-700 dark:text-gray-300">A complex word is any word with three or more syllables. The more complex words in your text, the higher the Fog Index and the harder the text is to read.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How much text do I need for accurate results?</h3>
              <p className="text-gray-700 dark:text-gray-300">For reliable results, provide at least 100 words and multiple sentences. Very short texts may produce skewed scores.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do different readability tools give slightly different scores?</h3>
              <p className="text-gray-700 dark:text-gray-300">Differences arise from how syllables are counted and how sentence boundaries are detected. The formulas themselves are standardized, but the text parsing can vary.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
