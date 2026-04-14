"use client";

import { useState, useMemo, useCallback } from "react";

const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "shall",
  "should", "may", "might", "must", "can", "could", "and", "but", "or",
  "nor", "for", "yet", "so", "in", "on", "at", "to", "of", "by", "with",
  "from", "as", "into", "through", "about", "it", "this", "that", "these",
  "those", "i", "you", "he", "she", "we", "they", "me", "him", "her",
  "us", "them", "my", "your", "his", "its", "our", "their",
]);

interface FreqItem {
  text: string;
  count: number;
  density: number;
}

function analyzeText(text: string): {
  totalWords: number;
  singleWords: FreqItem[];
  twoWordPhrases: FreqItem[];
  threeWordPhrases: FreqItem[];
} {
  const rawWords = text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0);

  const totalWords = rawWords.length;
  if (totalWords === 0) return { totalWords: 0, singleWords: [], twoWordPhrases: [], threeWordPhrases: [] };

  // Single words (excluding stop words)
  const wordFreq: Record<string, number> = {};
  for (const w of rawWords) {
    const clean = w.replace(/^['-]+|['-]+$/g, "");
    if (clean.length > 1 && !STOP_WORDS.has(clean)) {
      wordFreq[clean] = (wordFreq[clean] || 0) + 1;
    }
  }

  const singleWords: FreqItem[] = Object.entries(wordFreq)
    .map(([text, count]) => ({ text, count, density: (count / totalWords) * 100 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);

  // Two-word phrases
  const twoFreq: Record<string, number> = {};
  for (let i = 0; i < rawWords.length - 1; i++) {
    const phrase = rawWords[i] + " " + rawWords[i + 1];
    twoFreq[phrase] = (twoFreq[phrase] || 0) + 1;
  }

  const twoWordPhrases: FreqItem[] = Object.entries(twoFreq)
    .filter(([, count]) => count >= 2)
    .map(([text, count]) => ({ text, count, density: (count / totalWords) * 100 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Three-word phrases
  const threeFreq: Record<string, number> = {};
  for (let i = 0; i < rawWords.length - 2; i++) {
    const phrase = rawWords[i] + " " + rawWords[i + 1] + " " + rawWords[i + 2];
    threeFreq[phrase] = (threeFreq[phrase] || 0) + 1;
  }

  const threeWordPhrases: FreqItem[] = Object.entries(threeFreq)
    .filter(([, count]) => count >= 2)
    .map(([text, count]) => ({ text, count, density: (count / totalWords) * 100 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return { totalWords, singleWords, twoWordPhrases, threeWordPhrases };
}

export default function KeywordDensityChecker() {
  const [text, setText] = useState("");
  const [showResult, setShowResult] = useState(false);

  const result = useMemo(() => analyzeText(text), [text]);

  const handleAnalyze = useCallback(() => {
    if (text.trim()) setShowResult(true);
  }, [text]);

  const handleReset = () => {
    setText("");
    setShowResult(false);
  };

  const handleCopy = () => {
    let out = `Keyword Density Analysis\nTotal Words: ${result.totalWords}\n\n`;
    out += "Top Single Words:\n";
    result.singleWords.forEach((w) => {
      out += `  ${w.text}: ${w.count} (${w.density.toFixed(2)}%)\n`;
    });
    if (result.twoWordPhrases.length > 0) {
      out += "\nTop Two-Word Phrases:\n";
      result.twoWordPhrases.forEach((w) => {
        out += `  ${w.text}: ${w.count} (${w.density.toFixed(2)}%)\n`;
      });
    }
    if (result.threeWordPhrases.length > 0) {
      out += "\nTop Three-Word Phrases:\n";
      result.threeWordPhrases.forEach((w) => {
        out += `  ${w.text}: ${w.count} (${w.density.toFixed(2)}%)\n`;
      });
    }
    navigator.clipboard.writeText(out);
  };

  const maxCount = result.singleWords.length > 0 ? result.singleWords[0].count : 1;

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
            placeholder="Paste the text you want to analyze for keyword density..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex gap-3">
          <button onClick={handleAnalyze} disabled={!text.trim()} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Analyze Density</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {showResult && result.totalWords > 0 && (
        <>
          {/* Summary */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Analysis Results</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total word count: <span className="font-semibold text-gray-900 dark:text-gray-100">{result.totalWords}</span></p>
              </div>
              <button onClick={handleCopy} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
            </div>
          </div>

          {/* Single Words */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Top Single Words</h2>
            {result.singleWords.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No significant keywords found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">#</th>
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">Keyword</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Count</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Density</th>
                      <th className="py-2 pl-4 font-semibold text-gray-700 dark:text-gray-300" style={{ width: "40%" }}>Frequency</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.singleWords.map((w, i) => (
                      <tr key={w.text} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 text-gray-500 dark:text-gray-400">{i + 1}</td>
                        <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{w.text}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.count}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.density.toFixed(2)}%</td>
                        <td className="py-2 pl-4">
                          <div className="h-4 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                            <div className="h-full rounded-full bg-primary-500" style={{ width: `${(w.count / maxCount) * 100}%` }} />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Two-Word Phrases */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Top Two-Word Phrases</h2>
            {result.twoWordPhrases.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No repeated two-word phrases found. Try a longer text.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">#</th>
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">Phrase</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Count</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Density</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.twoWordPhrases.map((w, i) => (
                      <tr key={w.text} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 text-gray-500 dark:text-gray-400">{i + 1}</td>
                        <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{w.text}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.count}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.density.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Three-Word Phrases */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Top Three-Word Phrases</h2>
            {result.threeWordPhrases.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No repeated three-word phrases found. Try a longer text.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">#</th>
                      <th className="py-2 text-left font-semibold text-gray-700 dark:text-gray-300">Phrase</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Count</th>
                      <th className="py-2 text-right font-semibold text-gray-700 dark:text-gray-300">Density</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.threeWordPhrases.map((w, i) => (
                      <tr key={w.text} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="py-2 text-gray-500 dark:text-gray-400">{i + 1}</td>
                        <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{w.text}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.count}</td>
                        <td className="py-2 text-right text-gray-700 dark:text-gray-300">{w.density.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Paste any text into the input area -- articles, blog posts, web copy, etc.</li>
            <li>Click &quot;Analyze Density&quot; to process your text.</li>
            <li>Review the top 20 single keywords sorted by frequency.</li>
            <li>Check two-word and three-word phrase tables for n-gram patterns.</li>
            <li>Use the &quot;Copy Result&quot; button to export the full analysis.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            Keyword density is the percentage of times a keyword appears in a text relative to the total word count. SEO professionals generally recommend a keyword density of 1-2% for target keywords to avoid keyword stuffing penalties from search engines. This tool automatically filters out common English stop words (the, a, is, etc.) to surface meaningful content keywords. It also analyzes two-word and three-word phrases (bigrams and trigrams) which are increasingly important for semantic SEO and long-tail keyword optimization.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good keyword density?</h3>
              <p className="text-gray-700 dark:text-gray-300">Most SEO experts recommend 1-2% for primary keywords. Above 3% may be considered keyword stuffing by search engines.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What are stop words?</h3>
              <p className="text-gray-700 dark:text-gray-300">Stop words are common function words (the, is, at, which, on, etc.) that are filtered out because they do not carry meaningful content information.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why are multi-word phrases important?</h3>
              <p className="text-gray-700 dark:text-gray-300">Two and three-word phrases (n-grams) represent long-tail keywords that often have higher conversion rates and less competition in search rankings.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do I need at least 2 occurrences for phrases?</h3>
              <p className="text-gray-700 dark:text-gray-300">Single-occurrence phrases are not patterns. The tool requires at least 2 occurrences to identify genuinely repeated phrases that indicate thematic focus.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for languages other than English?</h3>
              <p className="text-gray-700 dark:text-gray-300">The word counting works for any language, but the stop word filter is optimized for English. Non-English stop words will appear in results.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
