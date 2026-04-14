"use client";

import { useState, useMemo, useCallback } from "react";

const CHAR_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:',.<>?/`~",
};

const AMBIGUOUS = "0OolL1Ii";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [useUppercase, setUseUppercase] = useState(true);
  const [useLowercase, setUseLowercase] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const charset = useMemo(() => {
    let chars = "";
    if (useUppercase) chars += CHAR_SETS.uppercase;
    if (useLowercase) chars += CHAR_SETS.lowercase;
    if (useNumbers) chars += CHAR_SETS.numbers;
    if (useSymbols) chars += CHAR_SETS.symbols;
    if (excludeAmbiguous) {
      chars = chars
        .split("")
        .filter((c) => !AMBIGUOUS.includes(c))
        .join("");
    }
    return chars;
  }, [useUppercase, useLowercase, useNumbers, useSymbols, excludeAmbiguous]);

  const generatePassword = useCallback(() => {
    if (charset.length === 0) {
      setPassword("");
      return;
    }
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    const result = Array.from(array)
      .map((val) => charset[val % charset.length])
      .join("");
    setPassword(result);
    setCopied(false);
  }, [charset, length]);

  // Auto-generate on first render and when settings change
  useMemo(() => {
    if (charset.length > 0) {
      const array = new Uint32Array(length);
      crypto.getRandomValues(array);
      const result = Array.from(array)
        .map((val) => charset[val % charset.length])
        .join("");
      setPassword(result);
      setCopied(false);
    } else {
      setPassword("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charset, length]);

  const entropy = useMemo(() => {
    if (charset.length === 0) return 0;
    return Math.floor(Math.log2(Math.pow(charset.length, length)));
  }, [charset, length]);

  const strength = useMemo(() => {
    if (entropy < 28) return { label: "Weak", color: "bg-red-500", width: "25%" };
    if (entropy < 36) return { label: "Fair", color: "bg-orange-500", width: "50%" };
    if (entropy < 60) return { label: "Strong", color: "bg-yellow-500", width: "75%" };
    return { label: "Very Strong", color: "bg-green-500", width: "100%" };
  }, [entropy]);

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setLength(16);
    setUseUppercase(true);
    setUseLowercase(true);
    setUseNumbers(true);
    setUseSymbols(true);
    setExcludeAmbiguous(false);
  };

  return (
    <div>
      {/* Generator Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Password Display */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Generated Password</label>
          <div className="flex gap-2">
            <div className="flex-1 overflow-x-auto rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 font-mono text-lg text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100">
              {password || <span className="text-gray-400">Select at least one character type</span>}
            </div>
            <button
              onClick={copyPassword}
              disabled={!password}
              className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Strength Meter */}
        <div className="mb-4">
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">Strength: {strength.label}</span>
            <span className="text-gray-500 dark:text-gray-400">Entropy: {entropy} bits</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className={`h-full rounded-full transition-all ${strength.color}`}
              style={{ width: strength.width }}
            />
          </div>
        </div>

        {/* Length Slider */}
        <div className="mb-4">
          <label htmlFor="pg-length" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Length: {length}
          </label>
          <input
            id="pg-length"
            type="range"
            min={8}
            max={128}
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full accent-primary-600"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>8</span>
            <span>128</span>
          </div>
        </div>

        {/* Toggles */}
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: "Uppercase (A-Z)", checked: useUppercase, set: setUseUppercase, id: "pg-upper" },
            { label: "Lowercase (a-z)", checked: useLowercase, set: setUseLowercase, id: "pg-lower" },
            { label: "Numbers (0-9)", checked: useNumbers, set: setUseNumbers, id: "pg-num" },
            { label: "Symbols (!@#$...)", checked: useSymbols, set: setUseSymbols, id: "pg-sym" },
            { label: "Exclude Ambiguous (0O, l1I)", checked: excludeAmbiguous, set: setExcludeAmbiguous, id: "pg-amb" },
          ].map((toggle) => (
            <label key={toggle.id} htmlFor={toggle.id} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                id={toggle.id}
                type="checkbox"
                checked={toggle.checked}
                onChange={(e) => toggle.set(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-primary-600 accent-primary-600"
              />
              {toggle.label}
            </label>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={generatePassword} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Generate New</button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Adjust the password length using the slider (8 to 128 characters).</li>
            <li>Toggle the character types you want: uppercase, lowercase, numbers, and symbols.</li>
            <li>Optionally exclude ambiguous characters that look similar (0/O, l/1/I).</li>
            <li>Click &quot;Generate New&quot; to create a fresh password, or the password updates automatically as you change settings.</li>
            <li>Click &quot;Copy&quot; to copy the password to your clipboard.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This password generator uses the Web Crypto API (crypto.getRandomValues), which provides cryptographically secure pseudo-random numbers, unlike Math.random() which is not suitable for security purposes. Password strength is measured using Shannon entropy, calculated as log2(charset_size^length), where a higher bit count indicates exponentially more possible combinations. NIST recommends passwords of at least 8 characters, though 16+ characters with mixed types is considered best practice for 2024 and beyond. All generation happens entirely in your browser — no passwords are ever transmitted or stored.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is this password generator secure?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. It uses the browser&apos;s crypto.getRandomValues() API, which is a cryptographically secure random number generator (CSPRNG). No passwords are sent to any server.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What does entropy mean?</h3>
              <p className="text-gray-700 dark:text-gray-300">Entropy measures the randomness of a password in bits. Each additional bit doubles the number of possible combinations. A password with 60+ bits of entropy is considered strong against brute-force attacks with current computing power.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why exclude ambiguous characters?</h3>
              <p className="text-gray-700 dark:text-gray-300">Characters like 0 (zero) and O (letter O), or l (lowercase L) and 1 (one), look nearly identical in many fonts. Excluding them prevents confusion when passwords need to be read or typed manually.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good password length?</h3>
              <p className="text-gray-700 dark:text-gray-300">Most security experts recommend at least 12-16 characters with mixed character types. For high-security accounts, 20+ characters provides excellent protection. The strength meter will guide you.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the password get saved anywhere?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. The password exists only in your browser&apos;s memory. Once you close or refresh the page, it is gone. Always save generated passwords in a trusted password manager.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does the strength say &quot;Weak&quot; even with all types enabled?</h3>
              <p className="text-gray-700 dark:text-gray-300">Password strength depends heavily on length. A short password (8 characters) has far fewer possible combinations than a longer one, even with all character types enabled. Increasing the length has a much larger impact on security than adding character types.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
