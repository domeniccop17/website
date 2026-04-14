"use client";

import { useState, useCallback } from "react";

const MODIFIERS = [
  "tips", "hacks", "life", "daily", "goals", "inspo", "community", "trend",
  "viral", "pro", "guide", "101", "love", "best", "top", "new", "world",
  "style", "vibes", "mood", "motivation", "success", "growth", "mindset",
  "ideas", "challenge", "facts", "advice", "expert", "secrets",
];

const PLATFORM_TAGS: Record<string, string[]> = {
  instagram: [
    "#instagood", "#photooftheday", "#instadaily", "#explore", "#explorepage",
    "#reels", "#trending", "#fyp", "#viral", "#followme", "#picoftheday",
    "#instamood", "#instafollow", "#instalike", "#blessed", "#lifestyle",
  ],
  twitter: [
    "#trending", "#viral", "#thread", "#twitterverse", "#mustread",
    "#breakingnews", "#opinion", "#discuss", "#community", "#spotlight",
    "#thoughts", "#hot", "#now", "#today", "#news",
  ],
  tiktok: [
    "#fyp", "#foryou", "#foryoupage", "#viral", "#trending", "#tiktok",
    "#xyzbca", "#fypシ", "#duet", "#trend", "#viralvideo", "#goviral",
    "#tiktokviral", "#blowthisup", "#parati",
  ],
  linkedin: [
    "#leadership", "#innovation", "#careers", "#networking", "#business",
    "#entrepreneurship", "#management", "#strategy", "#productivity",
    "#growthmindset", "#professionaldevelopment", "#futureofwork",
    "#digitaltransformation", "#hiring", "#economy",
  ],
};

function toCamelTag(words: string[]): string {
  return "#" + words.map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())).join("");
}

function toTag(s: string): string {
  return "#" + s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateHashtags(keyword: string, platform: string, count: number): string[] {
  const words = keyword.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const tags = new Set<string>();

  // Base keyword as hashtag
  tags.add(toTag(words.join("")));
  if (words.length > 1) {
    tags.add(toCamelTag(words));
  }

  // Keyword + modifiers
  for (const mod of shuffle(MODIFIERS)) {
    tags.add(toTag(words.join("") + mod));
    tags.add(toCamelTag([...words, mod]));
    if (tags.size >= count * 2) break;
  }

  // Modifier + keyword
  for (const mod of shuffle(MODIFIERS).slice(0, 10)) {
    tags.add(toCamelTag([mod, ...words]));
  }

  // Platform-specific tags
  const platformKey = platform.toLowerCase();
  const platformTags = PLATFORM_TAGS[platformKey] || PLATFORM_TAGS.instagram;
  for (const t of shuffle(platformTags).slice(0, Math.floor(count / 3))) {
    tags.add(t);
  }

  return shuffle(Array.from(tags)).slice(0, count);
}

export default function HashtagGenerator() {
  const [keyword, setKeyword] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [count, setCount] = useState(20);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = useCallback(() => {
    if (!keyword.trim()) return;
    setHashtags(generateHashtags(keyword, platform, count));
    setCopied(false);
    setCopiedIdx(null);
  }, [keyword, platform, count]);

  const copyAll = useCallback(() => {
    navigator.clipboard.writeText(hashtags.join(" "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [hashtags]);

  const copyOne = useCallback((tag: string, idx: number) => {
    navigator.clipboard.writeText(tag);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }, []);

  const totalChars = hashtags.join(" ").length;

  const handleReset = () => {
    setKeyword("");
    setPlatform("instagram");
    setCount(20);
    setHashtags([]);
    setCopied(false);
    setCopiedIdx(null);
  };

  return (
    <div>
      {/* Input */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Keyword or Phrase</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. fitness motivation"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Platform</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="instagram">Instagram</option>
              <option value="twitter">Twitter / X</option>
              <option value="tiktok">TikTok</option>
              <option value="linkedin">LinkedIn</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Hashtags ({count})</label>
            <input
              type="range"
              min="10"
              max="30"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={handleGenerate} disabled={!keyword.trim()} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Generate Hashtags</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* Results */}
      {hashtags.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Generated Hashtags ({hashtags.length})</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">{totalChars} characters</span>
              <button onClick={copyAll} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                {copied ? "Copied!" : "Copy All"}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((tag, i) => (
              <button
                key={i}
                onClick={() => copyOne(tag, i)}
                className="rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 transition hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50"
              >
                {copiedIdx === i ? "Copied!" : tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter a keyword or phrase related to your post content.</li>
            <li>Select the social media platform you are posting to.</li>
            <li>Adjust the slider to set how many hashtags you want (10-30).</li>
            <li>Click &quot;Generate Hashtags&quot; to create your hashtag set.</li>
            <li>Click individual hashtags to copy them, or use &quot;Copy All&quot; to copy the entire set.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            Hashtags are essential for increasing content discoverability on social media. Research shows that Instagram posts with at least one hashtag average 12.6% more engagement than those without. The optimal number varies by platform: Instagram allows up to 30 hashtags per post, while Twitter recommends 1-2 for best engagement. This tool generates a mix of niche-specific and trending hashtags tailored to each platform&apos;s best practices.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How many hashtags should I use?</h3>
              <p className="text-gray-700 dark:text-gray-300">For Instagram, 20-30 is common. For Twitter/X, 1-3 performs best. LinkedIn recommends 3-5, and TikTok works well with 3-5 targeted hashtags.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why are some hashtags platform-specific?</h3>
              <p className="text-gray-700 dark:text-gray-300">Each platform has its own trending tags and culture. The tool includes platform-relevant popular tags to maximize your reach.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use multi-word keywords?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. Multi-word phrases are converted to camelCase format (e.g., &quot;fitness motivation&quot; becomes #fitnessMotivation).</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does the character count matter?</h3>
              <p className="text-gray-700 dark:text-gray-300">Some platforms have caption length limits. Knowing your total hashtag character count helps you stay within those limits.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Will I get the same hashtags every time?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. The generator randomizes combinations each time you click Generate, giving you fresh sets to rotate and avoid being flagged for repetitive hashtag use.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
