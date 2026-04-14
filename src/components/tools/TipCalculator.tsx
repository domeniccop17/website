"use client";

import { useState, useMemo } from "react";

const QUICK_TIPS = [10, 15, 18, 20, 25];

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercent, setTipPercent] = useState("18");
  const [customTip, setCustomTip] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [numPeople, setNumPeople] = useState("1");

  const activeTip = isCustom ? parseFloat(customTip) || 0 : parseFloat(tipPercent) || 0;

  const results = useMemo(() => {
    const bill = parseFloat(billAmount);
    const people = parseInt(numPeople) || 1;
    if (!bill || bill <= 0) return null;

    const tipAmount = bill * (activeTip / 100);
    const totalWithTip = bill + tipAmount;
    const perPerson = totalWithTip / people;

    return {
      tipAmount: tipAmount.toFixed(2),
      totalWithTip: totalWithTip.toFixed(2),
      perPerson: perPerson.toFixed(2),
    };
  }, [billAmount, activeTip, numPeople]);

  const reset = () => {
    setBillAmount("");
    setTipPercent("18");
    setCustomTip("");
    setIsCustom(false);
    setNumPeople("1");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Tip: $${fmt(results.tipAmount)}\nTotal: $${fmt(results.totalWithTip)}\nPer Person: $${fmt(results.perPerson)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tip-bill" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Bill Amount ($)</label>
            <input id="tip-bill" type="number" min="0" step="0.01" aria-label="Bill amount in dollars" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="85.50" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="tip-people" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of People</label>
            <input id="tip-people" type="number" min="1" aria-label="Number of people splitting the bill" value={numPeople} onChange={(e) => setNumPeople(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {/* Tip Percentage Quick Buttons */}
        <div className="mt-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Tip Percentage</label>
          <div className="flex flex-wrap gap-2">
            {QUICK_TIPS.map((pct) => (
              <button
                key={pct}
                onClick={() => { setTipPercent(String(pct)); setIsCustom(false); }}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${!isCustom && tipPercent === String(pct) ? "bg-primary-600 text-white" : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                {pct}%
              </button>
            ))}
            <button
              onClick={() => setIsCustom(true)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${isCustom ? "bg-primary-600 text-white" : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
            >
              Custom
            </button>
          </div>
          {isCustom && (
            <input
              type="number"
              min="0"
              step="0.5"
              aria-label="Custom tip percentage"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              placeholder="Enter custom %"
              className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 sm:w-48"
            />
          )}
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Tip Amount</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.tipAmount)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total with Tip</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalWithTip)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Per Person</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.perPerson)}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the total bill amount before tip.</li>
          <li>Select a tip percentage using the quick buttons (10%, 15%, 18%, 20%, 25%) or click Custom to enter your own.</li>
          <li>Enter the number of people splitting the bill (default is 1).</li>
          <li>View the tip amount, total with tip, and amount each person pays instantly.</li>
          <li>Use Copy Result to save the breakdown or Reset to start fresh.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This tip calculator computes the tip as a simple percentage of the pre-tax bill amount: Tip = Bill x (Tip% / 100). In the United States, the customary tip for sit-down restaurant service is 15-20%, with 18% being the most common default. For exceptional service, 25% or more is appropriate. When splitting between multiple people, the total (bill + tip) is divided equally. Some restaurants automatically add an 18-20% gratuity for large parties of 6 or more.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I tip on the pre-tax or post-tax amount?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Etiquette experts generally recommend tipping on the pre-tax subtotal, which is what this calculator assumes. However, tipping on the post-tax total is also common and results in a slightly higher tip, which servers appreciate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the standard tip percentage?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">In the United States, 15-20% is standard for restaurant service. 15% is considered adequate, 18% is average, and 20% or more indicates excellent service. For takeout, 10-15% is customary. For delivery, 15-20% is expected.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I calculate a tip without a calculator?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A quick mental math trick: to calculate 20%, move the decimal point one place left (that gives 10%) and double it. For 15%, calculate 10% and add half of that. For example, on a $60 bill: 10% = $6, so 20% = $12 and 15% = $9.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do tipping customs vary by country?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, significantly. In the US, tipping 15-20% is expected. In the UK, 10-12.5% is common. In Japan and South Korea, tipping is generally not practiced and can even be considered rude. In Australia, tipping is appreciated but not obligatory.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I tip on discounted or comped items?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">It is good etiquette to tip on the original price before discounts or comps, since the server provided the same level of service regardless of the discount. This is especially important when using coupons or receiving free items.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
