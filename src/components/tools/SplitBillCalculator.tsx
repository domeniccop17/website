"use client";

import { useState, useMemo, useCallback } from "react";

export default function SplitBillCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercent, setTipPercent] = useState("18");
  const [numPeople, setNumPeople] = useState("2");
  const [splitMode, setSplitMode] = useState<"equal" | "custom">("equal");
  const [customAmounts, setCustomAmounts] = useState<string[]>([]);

  const peopleCount = parseInt(numPeople) || 2;

  // Keep custom amounts array in sync with number of people
  const syncCustomAmounts = useCallback(
    (count: number) => {
      setCustomAmounts((prev) => {
        const next = [...prev];
        while (next.length < count) next.push("");
        return next.slice(0, count);
      });
    },
    []
  );

  const handlePeopleChange = (val: string) => {
    setNumPeople(val);
    const count = parseInt(val) || 2;
    syncCustomAmounts(count);
  };

  const handleCustomAmount = (index: number, value: string) => {
    setCustomAmounts((prev) => {
      const next = [...prev];
      while (next.length <= index) next.push("");
      next[index] = value;
      return next;
    });
  };

  const results = useMemo(() => {
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercent) || 0;
    const people = peopleCount;
    if (!bill || bill <= 0 || people <= 0) return null;

    const tipAmount = bill * (tip / 100);
    const total = bill + tipAmount;

    if (splitMode === "equal") {
      const perPerson = total / people;
      return {
        tipAmount: tipAmount.toFixed(2),
        total: total.toFixed(2),
        perPerson: perPerson.toFixed(2),
        shares: null,
      };
    }

    // Custom split: proportional tip based on each person's share of the bill
    const customVals = customAmounts.slice(0, people).map((v) => parseFloat(v) || 0);
    const customTotal = customVals.reduce((a, b) => a + b, 0);

    if (customTotal <= 0) return { tipAmount: tipAmount.toFixed(2), total: total.toFixed(2), perPerson: (total / people).toFixed(2), shares: null };

    const shares = customVals.map((amt) => {
      const proportion = amt / customTotal;
      const personTip = tipAmount * proportion;
      const personTotal = amt + personTip;
      return { amount: amt.toFixed(2), tip: personTip.toFixed(2), total: personTotal.toFixed(2) };
    });

    return {
      tipAmount: tipAmount.toFixed(2),
      total: total.toFixed(2),
      perPerson: null,
      shares,
    };
  }, [billAmount, tipPercent, peopleCount, splitMode, customAmounts]);

  const reset = () => {
    setBillAmount("");
    setTipPercent("18");
    setNumPeople("2");
    setSplitMode("equal");
    setCustomAmounts([]);
  };

  const copyResult = () => {
    if (!results) return;
    let text = `Tip: $${fmt(results.tipAmount)}\nTotal: $${fmt(results.total)}`;
    if (results.perPerson) {
      text += `\nEach Person Pays: $${fmt(results.perPerson)}`;
    }
    if (results.shares) {
      results.shares.forEach((s, i) => {
        text += `\nPerson ${i + 1}: $${fmt(s.total)} (meal: $${fmt(s.amount)}, tip: $${fmt(s.tip)})`;
      });
    }
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: string) =>
    parseFloat(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sb-bill" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Bill Amount ($)</label>
            <input id="sb-bill" type="number" min="0" step="0.01" aria-label="Total bill amount" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="120.00" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="sb-tip" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Tip Percentage (%)</label>
            <input id="sb-tip" type="number" min="0" step="0.5" aria-label="Tip percentage" value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} placeholder="18" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="sb-people" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Number of People</label>
            <input id="sb-people" type="number" min="1" max="50" aria-label="Number of people" value={numPeople} onChange={(e) => handlePeopleChange(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {/* Split Mode Toggle */}
        <div className="mt-4 flex rounded-lg border border-gray-200 dark:border-gray-700 sm:w-fit">
          <button
            onClick={() => setSplitMode("equal")}
            className={`flex-1 rounded-l-lg px-4 py-2.5 text-sm font-medium transition-colors sm:flex-none ${splitMode === "equal" ? "bg-primary-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Equal Split
          </button>
          <button
            onClick={() => { setSplitMode("custom"); syncCustomAmounts(peopleCount); }}
            className={`flex-1 rounded-r-lg px-4 py-2.5 text-sm font-medium transition-colors sm:flex-none ${splitMode === "custom" ? "bg-primary-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
          >
            Custom Amounts
          </button>
        </div>

        {/* Custom amounts inputs */}
        {splitMode === "custom" && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: peopleCount }).map((_, i) => (
              <div key={i}>
                <label htmlFor={`person-${i}`} className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Person {i + 1} Meal ($)</label>
                <input
                  id={`person-${i}`}
                  type="number"
                  min="0"
                  step="0.01"
                  aria-label={`Person ${i + 1} meal amount`}
                  value={customAmounts[i] || ""}
                  onChange={(e) => handleCustomAmount(i, e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>

        {results && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Tip Amount</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.tipAmount)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.total)}</p>
              </div>
              {results.perPerson && (
                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Each Person Pays</p>
                  <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.perPerson)}</p>
                </div>
              )}
            </div>

            {results.shares && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Person</th>
                      <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Meal</th>
                      <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Tip Share</th>
                      <th className="px-3 py-2 font-medium text-gray-700 dark:text-gray-300">Total Owes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.shares.map((s, i) => (
                      <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="px-3 py-2 text-gray-900 dark:text-gray-100">Person {i + 1}</td>
                        <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(s.amount)}</td>
                        <td className="px-3 py-2 text-gray-900 dark:text-gray-100">${fmt(s.tip)}</td>
                        <td className="px-3 py-2 font-semibold text-primary-600 dark:text-primary-400">${fmt(s.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the total bill amount and desired tip percentage.</li>
          <li>Enter the number of people sharing the bill.</li>
          <li>Choose Equal Split for an even division, or Custom Amounts to enter each person&apos;s individual meal cost.</li>
          <li>In custom mode, enter what each person ordered; the tip is distributed proportionally based on each person&apos;s share.</li>
          <li>View the breakdown and use Copy Result to share with your group.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This split bill calculator divides a restaurant bill plus tip among any number of people. In equal split mode, the total (bill + tip) is divided evenly. In custom mode, each person&apos;s tip is calculated proportionally: if Person A ordered 60% of the food, they pay 60% of the tip. This is the fairest method when people order items of significantly different prices. The calculator handles any tip percentage from 0% upward and supports groups of up to 50 people.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the tip split in custom mode?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Each person&apos;s tip is proportional to what they ordered. If the total food bill is $100 and Person A ordered $40 worth, they pay 40% of the total tip. This ensures fairness when orders vary significantly in price.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if the custom amounts don&apos;t add up to the bill?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The calculator distributes the tip proportionally based on the amounts entered. If the individual amounts don&apos;t exactly match the bill total, each person still pays their entered amount plus their proportional share of the tip on the actual bill.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should we split tax the same way as the bill?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes. Tax is typically proportional to what each person ordered, just like the tip. If you enter the pre-tax bill amount, add the tax to the bill field. Most groups simply split the total check (including tax) and add tip on top.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is it rude to split the bill?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Bill splitting is very common and socially accepted in most cultures, especially among friends. It is courteous to discuss the splitting method before ordering. Many restaurants are happy to split checks, and apps like this make it easy to calculate at the table.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What about shared appetizers or drinks?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">For shared items, divide the cost equally among those who shared, then add each person&apos;s portion to their individual total. In equal split mode, shared items are automatically divided evenly among everyone.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much should we tip for large groups?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Many restaurants automatically add an 18-20% gratuity for parties of 6 or more. Check your bill before adding an additional tip. If no gratuity is included, 18-20% is appropriate for large group service, which requires extra coordination from the server.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
