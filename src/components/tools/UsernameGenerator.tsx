"use client";

import { useState, useCallback } from "react";

type Style = "aesthetic" | "gaming" | "professional" | "funny" | "mysterious" | "cute";

const styleModifiers: Record<Style, { prefixes: string[]; suffixes: string[]; separators: string[] }> = {
  aesthetic: {
    prefixes: ["dreamy", "ethereal", "cosmic", "velvet", "moonlit", "celestial", "aurora", "serene", "misty", "crystal", "pearl", "starlit", "twilight", "silken", "golden", "ivory", "pastel", "blossom", "dusk", "dawn", "nebula", "opal"],
    suffixes: ["vibes", "soul", "bloom", "glow", "muse", "dream", "aura", "haze", "whisper", "petal", "shimmer", "breeze", "spark", "cloud", "moon", "star", "rose", "rain", "light", "tide", "echo", "frost"],
    separators: ["_", ".", ""],
  },
  gaming: {
    prefixes: ["xX", "Shadow", "Dark", "Legend", "Pro", "Elite", "Phantom", "Storm", "Night", "Blaze", "Cyber", "Neo", "Omega", "Alpha", "Nova", "Viper", "Ghost", "Rogue", "Titan", "Chaos", "Fury", "Apex"],
    suffixes: ["Xx", "Gaming", "YT", "TTV", "HD", "TV", "GG", "Pro", "Sniper", "Slayer", "Master", "King", "Boss", "Lord", "Demon", "Wolf", "Dragon", "Blade", "Strike", "Fury", "Hawk", "Fire"],
    separators: ["_", "", "x"],
  },
  professional: {
    prefixes: ["the", "official", "real", "hq", "studio", "dev", "tech", "digital", "creative", "modern", "prime", "core", "smart", "pro", "expert", "chief", "lead", "senior", "global", "next", "true", "alpha"],
    suffixes: ["io", "hq", "co", "lab", "hub", "pro", "tech", "dev", "works", "craft", "mind", "base", "zone", "space", "desk", "flow", "sync", "team", "ops", "link", "root", "logic"],
    separators: ["_", ".", ""],
  },
  funny: {
    prefixes: ["Captain", "Sir", "Lord", "MC", "Chunky", "Professor", "Doctor", "Admiral", "General", "King", "Baron", "Count", "Duke", "Chef", "Agent", "DJ", "Officer", "Mayor", "Wizard", "Super", "Mega", "Ultra"],
    suffixes: ["Pants", "Face", "Nugget", "Pickle", "Waffle", "Noodle", "Muffin", "Taco", "Burrito", "Cheese", "Bacon", "Potato", "Donut", "Cookie", "Toast", "Banana", "Bubble", "Crunch", "Beans", "Biscuit", "Pudding", "Snack"],
    separators: ["_", "", "The"],
  },
  mysterious: {
    prefixes: ["Shadow", "Enigma", "Cipher", "Phantom", "Void", "Obsidian", "Midnight", "Raven", "Eclipse", "Wraith", "Spectre", "Onyx", "Crimson", "Silent", "Dark", "Mystic", "Arcane", "Hidden", "Secret", "Unknown", "Veiled", "Masked"],
    suffixes: ["Walker", "Whisper", "Shade", "Veil", "Mist", "Gloom", "Dusk", "Rune", "Omen", "Fate", "Riddle", "Maze", "Code", "Lock", "Key", "Mask", "Cloak", "Shroud", "Spell", "Hex", "Curse", "Shadow"],
    separators: ["_", ".", ""],
  },
  cute: {
    prefixes: ["tiny", "little", "baby", "sweet", "fluffy", "cuddly", "happy", "sunny", "sparkle", "honey", "sugar", "lovely", "cozy", "snuggle", "fuzzy", "bubbly", "gentle", "soft", "mini", "pretty", "peachy", "dainty"],
    suffixes: ["bunny", "kitten", "bear", "panda", "puppy", "bee", "bug", "duck", "fox", "lamb", "bird", "owl", "star", "angel", "fairy", "heart", "pie", "cake", "drop", "puff", "bloom", "sprout"],
    separators: ["_", "", "."],
  },
};

const styleLabels: Record<Style, string> = {
  aesthetic: "Aesthetic",
  gaming: "Gaming",
  professional: "Professional",
  funny: "Funny",
  mysterious: "Mysterious",
  cute: "Cute",
};

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function generateUsernames(keywords: string[], style: Style): string[] {
  const mods = styleModifiers[style];
  const results: Set<string> = new Set();
  const keyword = keywords.join("") || "user";
  const capKeyword = capitalize(keyword);

  for (let i = 0; i < 5 && i < mods.prefixes.length; i++) {
    const sep = mods.separators[i % mods.separators.length];
    results.add(`${mods.prefixes[i]}${sep}${capKeyword}`);
  }

  for (let i = 0; i < 5 && i < mods.suffixes.length; i++) {
    const sep = mods.separators[i % mods.separators.length];
    results.add(`${capKeyword}${sep}${mods.suffixes[i]}`);
  }

  for (let i = 0; i < 5; i++) {
    const pIdx = Math.floor(Math.random() * mods.prefixes.length);
    const sIdx = Math.floor(Math.random() * mods.suffixes.length);
    const sep = mods.separators[Math.floor(Math.random() * mods.separators.length)];
    results.add(`${mods.prefixes[pIdx]}${sep}${capKeyword}${sep}${mods.suffixes[sIdx]}`);
  }

  const nums = [Math.floor(Math.random() * 100), Math.floor(Math.random() * 1000), Math.floor(Math.random() * 10)];
  for (const num of nums) {
    const pIdx = Math.floor(Math.random() * mods.prefixes.length);
    results.add(`${mods.prefixes[pIdx]}${capKeyword}${num}`);
    results.add(`${capKeyword}${mods.suffixes[Math.floor(Math.random() * mods.suffixes.length)]}${num}`);
  }

  return Array.from(results).slice(0, 18);
}

export default function UsernameGenerator() {
  const [keywords, setKeywords] = useState("");
  const [style, setStyle] = useState<Style>("aesthetic");
  const [usernames, setUsernames] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  const generate = useCallback(() => {
    const kws = keywords.split(/[\s,]+/).filter((k) => k.length > 0);
    setUsernames(generateUsernames(kws, style));
    setCopied(null);
  }, [keywords, style]);

  const copyOne = (name: string) => {
    navigator.clipboard.writeText(name);
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(usernames.join("\n"));
    setCopied("__all__");
    setTimeout(() => setCopied(null), 1500);
  };

  const reset = () => {
    setKeywords("");
    setUsernames([]);
    setCopied(null);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Keywords</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g. wolf, night, star"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Style</label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(styleLabels) as Style[]).map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${style === s ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                {styleLabels[s]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={generate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Generate Usernames
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {usernames.length > 0 && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Generated Usernames</h2>
            <button onClick={copyAll} className="rounded-lg border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
              {copied === "__all__" ? "Copied All!" : "Copy All"}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {usernames.map((name) => (
              <button
                key={name}
                onClick={() => copyOne(name)}
                className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-2.5 text-left transition-colors hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
              >
                <span className="font-mono text-sm text-gray-900 dark:text-gray-100">{name}</span>
                <span className="ml-2 text-xs text-gray-400">
                  {copied === name ? "Copied!" : "Copy"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter one or more keywords that you want included in your username.</li>
          <li>Select a style that matches the vibe you are going for.</li>
          <li>Click &ldquo;Generate Usernames&rdquo; to create suggestions.</li>
          <li>Click any username to copy it to your clipboard.</li>
          <li>Use &ldquo;Copy All&rdquo; to get all suggestions at once.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Username Generator creates creative username suggestions based on your keywords and preferred style.
          Each style has over 20 unique prefixes and suffixes that are combined with your keywords to produce
          original usernames. Whether you need a name for gaming, social media, or professional platforms,
          this tool generates multiple options with a single click.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many usernames does it generate?</h3>
            <p className="text-gray-700 dark:text-gray-300">The tool generates up to 18 unique username suggestions per generation.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use multiple keywords?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, separate keywords with spaces or commas. They will be combined into the username.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these usernames guaranteed to be available?</h3>
            <p className="text-gray-700 dark:text-gray-300">No, availability depends on the platform you are signing up for. You will need to check availability on the specific service.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I generate new suggestions?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes! Click &ldquo;Generate Usernames&rdquo; again to get a fresh set of random combinations.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if I leave the keyword field empty?</h3>
            <p className="text-gray-700 dark:text-gray-300">The generator will use a default keyword and still produce creative usernames based on your selected style.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
