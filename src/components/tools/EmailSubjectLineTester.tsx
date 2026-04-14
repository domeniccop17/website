"use client";

import { useState, useMemo, useCallback } from "react";

const POWER_WORDS = ["free", "new", "exclusive", "limited", "urgent", "proven", "secret", "instant", "easy", "best", "discover", "transform"];
const SPAM_WORDS = ["buy now", "click here", "act now", "winner", "congratulations", "$$$"];

interface Factor {
  name: string;
  points: number;
  pass: boolean;
  detail: string;
}

function analyzeSubject(subject: string): { score: number; factors: Factor[] } {
  const factors: Factor[] = [];
  let score = 50; // base score

  const len = subject.length;
  const words = subject.trim().split(/\s+/).filter(Boolean);
  const lower = subject.toLowerCase();

  // Length check
  if (len >= 30 && len <= 60) {
    score += 20;
    factors.push({ name: "Optimal Length", points: 20, pass: true, detail: `${len} characters (30-60 is ideal)` });
  } else if (len < 20 || len > 80) {
    score -= 10;
    factors.push({ name: "Length Issue", points: -10, pass: false, detail: `${len} characters (${len < 20 ? "too short" : "too long"})` });
  } else {
    factors.push({ name: "Acceptable Length", points: 0, pass: true, detail: `${len} characters (acceptable but not optimal)` });
  }

  // Has number
  if (/\d/.test(subject)) {
    score += 10;
    factors.push({ name: "Contains Number", points: 10, pass: true, detail: "Numbers increase open rates by up to 45%" });
  } else {
    factors.push({ name: "No Number", points: 0, pass: false, detail: "Adding a number can boost open rates" });
  }

  // Power words
  const foundPower = POWER_WORDS.filter((w) => lower.includes(w));
  if (foundPower.length > 0) {
    score += 10;
    factors.push({ name: "Power Word Found", points: 10, pass: true, detail: `Found: ${foundPower.join(", ")}` });
  } else {
    factors.push({ name: "No Power Words", points: 0, pass: false, detail: "Consider adding: free, new, exclusive, limited, proven, etc." });
  }

  // Personalization
  if (/\[.+?\]/.test(subject)) {
    score += 5;
    factors.push({ name: "Personalization Token", points: 5, pass: true, detail: "Personalized subject lines get 26% more opens" });
  } else {
    factors.push({ name: "No Personalization", points: 0, pass: false, detail: "Try adding [Name] for personalization" });
  }

  // ALL CAPS
  const capsWords = words.filter((w) => w.length > 1 && w === w.toUpperCase() && /[A-Z]/.test(w));
  if (capsWords.length > 2 || (subject.length > 5 && subject === subject.toUpperCase())) {
    score -= 15;
    factors.push({ name: "ALL CAPS Detected", points: -15, pass: false, detail: "Excessive capitalization triggers spam filters" });
  } else {
    factors.push({ name: "No ALL CAPS Issue", points: 0, pass: true, detail: "Capitalization looks appropriate" });
  }

  // Excessive punctuation
  if (/[!?]{3,}/.test(subject) || (subject.match(/!/g) || []).length >= 3) {
    score -= 10;
    factors.push({ name: "Excessive Punctuation", points: -10, pass: false, detail: "Too many exclamation/question marks can look spammy" });
  } else {
    factors.push({ name: "Punctuation OK", points: 0, pass: true, detail: "Punctuation usage looks appropriate" });
  }

  // Spam words
  const foundSpam = SPAM_WORDS.filter((w) => lower.includes(w));
  if (foundSpam.length > 0) {
    score -= 20;
    factors.push({ name: "Spam Words Detected", points: -20, pass: false, detail: `Found: ${foundSpam.join(", ")}` });
  } else {
    factors.push({ name: "No Spam Words", points: 0, pass: true, detail: "Clean of common spam triggers" });
  }

  // Emoji
  const hasEmoji = /[\u2600-\u27BF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/.test(subject);
  if (hasEmoji) {
    score += 5;
    factors.push({ name: "Has Emoji", points: 5, pass: true, detail: "Emojis can increase open rates by 56%" });
  } else {
    factors.push({ name: "No Emoji", points: 0, pass: false, detail: "Consider adding an emoji for visual appeal" });
  }

  // Question mark
  if (subject.includes("?")) {
    score += 5;
    factors.push({ name: "Question Format", points: 5, pass: true, detail: "Questions create curiosity and boost engagement" });
  } else {
    factors.push({ name: "Not a Question", points: 0, pass: false, detail: "Questions can increase open rates" });
  }

  // Re: or Fwd: prefix
  if (/^(re:|fwd:)/i.test(subject.trim())) {
    score -= 5;
    factors.push({ name: "Re:/Fwd: Prefix", points: -5, pass: false, detail: "Fake reply/forward prefixes reduce trust" });
  } else {
    factors.push({ name: "No Fake Prefix", points: 0, pass: true, detail: "No misleading Re: or Fwd: prefix" });
  }

  return { score: Math.max(0, Math.min(100, score)), factors };
}

export default function EmailSubjectLineTester() {
  const [subject, setSubject] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const result = useMemo(() => {
    if (!subject.trim()) return null;
    return analyzeSubject(subject);
  }, [subject]);

  const handleAnalyze = useCallback(() => {
    if (subject.trim()) setAnalyzed(true);
  }, [subject]);

  const handleReset = () => {
    setSubject("");
    setAnalyzed(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `Subject: ${subject}\nScore: ${result.score}/100\n\n${result.factors.map((f) => `${f.pass ? "PASS" : "FAIL"} - ${f.name} (${f.points >= 0 ? "+" : ""}${f.points}): ${f.detail}`).join("\n")}`;
    navigator.clipboard.writeText(text);
  };

  const scoreColor = result
    ? result.score >= 70
      ? "text-green-600 dark:text-green-400"
      : result.score >= 40
        ? "text-yellow-600 dark:text-yellow-400"
        : "text-red-600 dark:text-red-400"
    : "";

  const scoreBg = result
    ? result.score >= 70
      ? "bg-green-500"
      : result.score >= 40
        ? "bg-yellow-500"
        : "bg-red-500"
    : "bg-gray-300";

  const words = subject.trim().split(/\s+/).filter(Boolean);

  return (
    <div>
      {/* Input */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Email Subject Line</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => { setSubject(e.target.value); setAnalyzed(false); }}
            placeholder='e.g. "5 Proven Ways to Double Your Sales This Month"'
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex gap-3">
          <button onClick={handleAnalyze} disabled={!subject.trim()} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Analyze Subject Line</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* Results */}
      {analyzed && result && (
        <>
          {/* Score */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-4 text-center">
              <p className={`text-5xl font-bold ${scoreColor}`}>{result.score}/100</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {result.score >= 70 ? "Great subject line!" : result.score >= 40 ? "Room for improvement" : "Needs significant work"}
              </p>
            </div>
            <div className="mx-auto mb-4 h-3 w-full max-w-md overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div className={`h-full rounded-full ${scoreBg} transition-all`} style={{ width: `${result.score}%` }} />
            </div>
            <div className="flex justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <span>{subject.length} characters</span>
              <span>{words.length} words</span>
            </div>
          </div>

          {/* Inbox Preview */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Inbox Preview</h2>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 flex-shrink-0 rounded-full bg-primary-200 dark:bg-primary-800" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Your Brand</p>
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">{subject}</p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">Preview text would appear here...</p>
                </div>
                <span className="flex-shrink-0 text-xs text-gray-400">10:30 AM</span>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Detailed Breakdown</h2>
              <button onClick={handleCopy} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
            </div>
            <div className="space-y-3">
              {result.factors.map((f, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg border border-gray-100 p-3 dark:border-gray-800">
                  <span className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${f.pass ? "bg-green-500" : f.points < 0 ? "bg-red-500" : "bg-gray-400"}`}>
                    {f.pass ? "\u2713" : "\u2717"}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 dark:text-gray-100">{f.name}</span>
                      <span className={`text-sm font-semibold ${f.points > 0 ? "text-green-600 dark:text-green-400" : f.points < 0 ? "text-red-600 dark:text-red-400" : "text-gray-400"}`}>
                        {f.points > 0 ? `+${f.points}` : f.points < 0 ? f.points : "0"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{f.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Type or paste your email subject line into the input field.</li>
            <li>Click &quot;Analyze Subject Line&quot; to run the scoring algorithm.</li>
            <li>Review your overall score and the color-coded rating (green, yellow, or red).</li>
            <li>Check the detailed breakdown to see which factors passed or failed.</li>
            <li>Revise your subject line based on the suggestions and re-test until you score above 70.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            Email subject lines are the single most important factor in email open rates, with 47% of recipients deciding to open an email based solely on the subject line. Studies show that subject lines between 30-60 characters achieve the highest open rates. This tool evaluates your subject line against 10 proven criteria used by email marketing professionals, including length optimization, power word usage, spam trigger detection, and personalization. The scoring system is based on research from Campaign Monitor, Mailchimp, and HubSpot email marketing studies.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good score?</h3>
              <p className="text-gray-700 dark:text-gray-300">A score above 70 (green) indicates a strong subject line. Between 40-70 (yellow) means there is room for improvement. Below 40 (red) needs significant revision.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What are power words?</h3>
              <p className="text-gray-700 dark:text-gray-300">Power words are emotionally compelling terms like &quot;free,&quot; &quot;exclusive,&quot; &quot;proven,&quot; and &quot;instant&quot; that have been shown to increase email open rates.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does ALL CAPS hurt my score?</h3>
              <p className="text-gray-700 dark:text-gray-300">ALL CAPS triggers spam filters and is perceived as shouting. It reduces trust and can cause your email to land in the spam folder.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How does personalization help?</h3>
              <p className="text-gray-700 dark:text-gray-300">Personalized subject lines using tokens like [Name] can increase open rates by 26% according to Campaign Monitor research.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the ideal subject line length?</h3>
              <p className="text-gray-700 dark:text-gray-300">Between 30 and 60 characters is optimal. Mobile devices typically show 30-40 characters, while desktop clients show up to 60.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this guarantee better open rates?</h3>
              <p className="text-gray-700 dark:text-gray-300">This tool provides guidance based on industry best practices, but actual open rates depend on many factors including sender reputation, audience, and timing.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
