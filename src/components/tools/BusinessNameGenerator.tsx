"use client";

import { useState, useCallback } from "react";

const PREFIXES = ["Go", "Neo", "Zen", "Bright", "Swift", "Core", "Nova", "Peak", "Rise", "Flow", "Vibe", "True", "Bold", "Pure", "Edge"];
const SUFFIXES = ["ly", "ify", "Hub", "Lab", "Pro", "Base", "Works", "Craft", "Forge", "Stack", "Spot", "Nest", "Box", "Sync", "Wave"];

const STYLE_PREFIXES: Record<string, string[]> = {
  tech: ["Cyber", "Data", "Pixel", "Code", "Cloud", "Byte", "Net", "Dev", "App", "Logic"],
  creative: ["Muse", "Artisan", "Prism", "Canvas", "Bloom", "Dream", "Spark", "Hue", "Story", "Echo"],
  professional: ["Prime", "Elite", "Apex", "Summit", "Pinnacle", "Keystone", "Sterling", "Paramount", "Prestige", "Capital"],
  fun: ["Happy", "Jolly", "Fizz", "Pop", "Zippy", "Groovy", "Funky", "Snappy", "Zesty", "Breezy"],
  minimal: ["Mono", "One", "Bare", "Slim", "Clear", "Plain", "Simple", "Flat", "Lite", "Clean"],
};

const STYLE_SUFFIXES: Record<string, string[]> = {
  tech: ["Tech", "IO", "AI", "Labs", "Digital", "Systems", "Logic", "Ware", "Net", "Code"],
  creative: ["Studio", "Atelier", "House", "Gallery", "Collective", "Agency", "Design", "Media", "Arts", "Press"],
  professional: ["Group", "Partners", "Associates", "Advisors", "Consulting", "Solutions", "Global", "Capital", "Corp", "Inc"],
  fun: ["Palooza", "Mania", "Dash", "Boom", "Zone", "Land", "World", "Planet", "Party", "Fest"],
  minimal: ["Co", "HQ", "So", "Do", "Be", "Go", "Nu", "Up", "On", "It"],
};

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateNames(keywords: string[], style: string): string[] {
  const kws = keywords.map((k) => capitalize(k.trim())).filter(Boolean);
  if (kws.length === 0) return [];

  const names = new Set<string>();
  const stylePrefixes = STYLE_PREFIXES[style] || STYLE_PREFIXES.tech;
  const styleSuffixes = STYLE_SUFFIXES[style] || STYLE_SUFFIXES.tech;

  for (const kw of kws) {
    for (const p of shuffle(PREFIXES).slice(0, 5)) {
      names.add(p + kw);
    }
    for (const s of shuffle(SUFFIXES).slice(0, 5)) {
      names.add(kw + s);
    }
    for (const p of shuffle(stylePrefixes).slice(0, 4)) {
      names.add(p + kw);
    }
    for (const s of shuffle(styleSuffixes).slice(0, 4)) {
      names.add(kw + " " + s);
    }
    names.add("The " + kw + " Co");
    names.add(kw + " & Co");
  }

  if (kws.length >= 2) {
    names.add(kws[0] + kws[1]);
    names.add(kws[1] + kws[0]);
    names.add(kws[0] + " & " + kws[1]);
    names.add(kws[0] + kws[1] + "ly");
    names.add(kws[0] + kws[1] + " Hub");
    names.add("The " + kws[0] + " " + kws[1]);
    for (const s of shuffle(styleSuffixes).slice(0, 3)) {
      names.add(kws[0] + kws[1] + " " + s);
    }
  }

  if (kws.length >= 3) {
    names.add(kws[0] + kws[1] + kws[2]);
    names.add(kws[0][0] + kws[1][0] + kws[2][0]);
    names.add(kws[0] + " " + kws[1] + " " + kws[2]);
  }

  return shuffle(Array.from(names));
}

export default function BusinessNameGenerator() {
  const [keyword1, setKeyword1] = useState("");
  const [keyword2, setKeyword2] = useState("");
  const [keyword3, setKeyword3] = useState("");
  const [style, setStyle] = useState("tech");
  const [names, setNames] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = useCallback(() => {
    const kws = [keyword1, keyword2, keyword3].filter((k) => k.trim());
    if (kws.length === 0) return;
    setNames(generateNames(kws, style));
    setCopiedIndex(null);
  }, [keyword1, keyword2, keyword3, style]);

  const handleCopy = useCallback((name: string, idx: number) => {
    navigator.clipboard.writeText(name);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const handleReset = () => {
    setKeyword1("");
    setKeyword2("");
    setKeyword3("");
    setStyle("tech");
    setNames([]);
    setCopiedIndex(null);
  };

  return (
    <div>
      {/* Input Section */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Keyword 1 *
            </label>
            <input
              type="text"
              value={keyword1}
              onChange={(e) => setKeyword1(e.target.value)}
              placeholder="e.g. Cloud"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Keyword 2
            </label>
            <input
              type="text"
              value={keyword2}
              onChange={(e) => setKeyword2(e.target.value)}
              placeholder="e.g. Tech"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Keyword 3
            </label>
            <input
              type="text"
              value={keyword3}
              onChange={(e) => setKeyword3(e.target.value)}
              placeholder="e.g. Data"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Industry / Style
          </label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            <option value="tech">Tech</option>
            <option value="creative">Creative</option>
            <option value="professional">Professional</option>
            <option value="fun">Fun</option>
            <option value="minimal">Minimal</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleGenerate}
            disabled={!keyword1.trim()}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
          >
            Generate Names
          </button>
          {names.length > 0 && (
            <button
              onClick={handleGenerate}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Generate More
            </button>
          )}
          <button
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Results */}
      {names.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">
            Generated Names ({names.length})
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {names.map((name, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-2.5 dark:border-gray-700"
              >
                <span className="font-medium text-gray-900 dark:text-gray-100">{name}</span>
                <button
                  onClick={() => handleCopy(name, i)}
                  className="ml-2 rounded px-2 py-1 text-xs text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-gray-800"
                >
                  {copiedIndex === i ? "Copied!" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter 1 to 3 keywords that describe your business idea or niche.</li>
            <li>Select an industry or style that fits your brand personality.</li>
            <li>Click &quot;Generate Names&quot; to create 20+ unique business name suggestions.</li>
            <li>Click &quot;Generate More&quot; to get a fresh batch of new suggestions.</li>
            <li>Copy any name you like by clicking the Copy button next to it.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Business Name Generator creates catchy, brandable business names by combining your keywords with proven naming patterns used by successful companies. According to branding research, the best business names are typically 1-2 words, easy to spell, and evoke a feeling or idea related to the business. Companies like Spotify (spot + identify), Pinterest (pin + interest), and Groupon (group + coupon) all used similar word-blending techniques. This tool uses prefixes, suffixes, compounds, and industry-specific patterns to produce diverse naming options.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How many names does this generate?</h3>
              <p className="text-gray-700 dark:text-gray-300">Each generation produces 20 or more unique business name suggestions depending on how many keywords you enter.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use these names for my actual business?</h3>
              <p className="text-gray-700 dark:text-gray-300">The generated names are suggestions. Before using one, check trademark databases (like the USPTO) and domain availability to ensure the name is not already taken.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What makes a good business name?</h3>
              <p className="text-gray-700 dark:text-gray-300">A strong business name is memorable, easy to pronounce and spell, relevant to your industry, and available as a domain name and trademark.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do I get different results each time?</h3>
              <p className="text-gray-700 dark:text-gray-300">The generator uses randomized combinations to give you fresh ideas with each click, maximizing the variety of suggestions.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What do the different styles mean?</h3>
              <p className="text-gray-700 dark:text-gray-300">Each style tailors the naming patterns: Tech uses digital-sounding words, Creative focuses on artistic terms, Professional uses corporate language, Fun adds playful elements, and Minimal keeps names short and clean.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
