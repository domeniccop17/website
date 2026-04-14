"use client";

import { useState, useMemo } from "react";

interface PlatformLimit {
  name: string;
  limit: number;
}

const PLATFORMS: PlatformLimit[] = [
  { name: "Twitter / X", limit: 280 },
  { name: "Instagram Caption", limit: 2200 },
  { name: "Instagram Bio", limit: 150 },
  { name: "LinkedIn Post", limit: 3000 },
  { name: "TikTok Caption", limit: 2200 },
  { name: "YouTube Title", limit: 100 },
  { name: "Facebook Post", limit: 63206 },
  { name: "Pinterest Pin", limit: 500 },
];

function countSentences(text: string): number {
  const matches = text.match(/[.!?]+/g);
  return matches ? matches.length : 0;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function countPattern(text: string, pattern: RegExp): number {
  const matches = text.match(pattern);
  return matches ? matches.length : 0;
}

export default function SocialMediaCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const chars = text.length;
    const words = text.trim() ? countWords(text) : 0;
    const sentences = countSentences(text);
    const hashtags = countPattern(text, /#\w+/g);
    const mentions = countPattern(text, /@\w+/g);
    const urls = countPattern(text, /https?:\/\/[^\s]+/g);
    return { chars, words, sentences, hashtags, mentions, urls };
  }, [text]);

  const handleReset = () => {
    setText("");
  };

  const handleCopy = () => {
    let out = `Character Counts:\n`;
    PLATFORMS.forEach((p) => {
      const remaining = p.limit - stats.chars;
      out += `${p.name}: ${stats.chars}/${p.limit} (${remaining >= 0 ? remaining + " remaining" : Math.abs(remaining) + " over"})\n`;
    });
    out += `\nWords: ${stats.words}\nSentences: ${stats.sentences}\nHashtags: ${stats.hashtags}\nMentions: ${stats.mentions}\nURLs: ${stats.urls}`;
    navigator.clipboard.writeText(out);
  };

  return (
    <div>
      {/* Input */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Your Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            placeholder="Start typing or paste your social media post..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="flex gap-3">
          <button onClick={handleCopy} disabled={!text.trim()} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Text Statistics</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Characters", value: stats.chars },
            { label: "Words", value: stats.words },
            { label: "Sentences", value: stats.sentences },
            { label: "Hashtags #", value: stats.hashtags },
            { label: "Mentions @", value: stats.mentions },
            { label: "URLs", value: stats.urls },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-gray-100 p-3 text-center dark:border-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Counters */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Platform Character Limits</h2>
        <div className="space-y-4">
          {PLATFORMS.map((platform) => {
            const remaining = platform.limit - stats.chars;
            const percentage = Math.min((stats.chars / platform.limit) * 100, 100);
            const isOver = remaining < 0;
            const isNear = remaining >= 0 && remaining <= 20;
            const barColor = isOver
              ? "bg-red-500"
              : isNear
                ? "bg-yellow-500"
                : "bg-green-500";

            const textColor = isOver
              ? "text-red-600 dark:text-red-400"
              : isNear
                ? "text-yellow-600 dark:text-yellow-400"
                : "text-green-600 dark:text-green-400";

            return (
              <div key={platform.name}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{platform.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {stats.chars.toLocaleString()} / {platform.limit.toLocaleString()}
                    </span>
                    <span className={`text-sm font-semibold ${textColor}`}>
                      {isOver
                        ? `${Math.abs(remaining).toLocaleString()} over`
                        : `${remaining.toLocaleString()} left`}
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div
                    className={`h-full rounded-full transition-all ${barColor}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Type or paste your social media post text into the textarea.</li>
            <li>Watch the character counts update in real time for all platforms simultaneously.</li>
            <li>Check the color-coded progress bars: green (safe), yellow (near limit), red (over limit).</li>
            <li>Review the text statistics panel for word count, hashtag count, and more.</li>
            <li>Use &quot;Copy Result&quot; to export all counts for your records.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            Social media platforms each enforce different character limits. Twitter/X famously limits posts to 280 characters (doubled from the original 140 in 2017), while Facebook allows over 63,000 characters per post. Instagram captions can be up to 2,200 characters, but only the first 125 characters are shown before the &quot;More&quot; link. This tool lets you compose your text once and instantly see how it fits across 8 major platforms, saving time when cross-posting content.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Do URLs count toward the character limit on Twitter?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. On Twitter/X, every URL is shortened to 23 characters regardless of its actual length. This tool counts the raw characters; keep in mind Twitter will shorten your URLs.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What do the colors mean?</h3>
              <p className="text-gray-700 dark:text-gray-300">Green means you are safely under the limit. Yellow means you are within 20 characters of the limit. Red means you have exceeded the limit.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Do hashtags count as characters?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. On all platforms, hashtags including the # symbol count toward the total character limit.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is the Facebook limit so high?</h3>
              <p className="text-gray-700 dark:text-gray-300">Facebook allows up to 63,206 characters per post. However, posts exceeding about 477 characters are truncated with a &quot;See More&quot; link, so shorter posts tend to perform better.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Do emojis count as one character?</h3>
              <p className="text-gray-700 dark:text-gray-300">It depends on the platform and the emoji. Most emojis count as 2 characters in JavaScript string length, and some platforms count them differently. This tool uses JavaScript&apos;s string length for consistency.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these character limits up to date?</h3>
              <p className="text-gray-700 dark:text-gray-300">The limits reflect each platform&apos;s standard free tier as of 2024. Some platforms offer extended limits for premium/paid users (e.g., Twitter Blue allows longer posts).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
