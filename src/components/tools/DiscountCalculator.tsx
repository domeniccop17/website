"use client";

import { useState, useMemo } from "react";

export default function DiscountCalculator() {
  const [mode, setMode] = useState<"findFinal" | "findDiscount">("findFinal");
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [finalPrice, setFinalPrice] = useState("");
  const [discount2, setDiscount2] = useState("");

  const results = useMemo(() => {
    const original = parseFloat(originalPrice);
    if (!original || original <= 0) return null;

    if (mode === "findFinal") {
      const disc1 = parseFloat(discountPercent);
      if (isNaN(disc1) || disc1 < 0) return null;
      const disc2 = parseFloat(discount2) || 0;

      const priceAfterFirst = original * (1 - disc1 / 100);
      const priceAfterSecond = priceAfterFirst * (1 - disc2 / 100);
      const finalP = disc2 > 0 ? priceAfterSecond : priceAfterFirst;
      const totalDiscount = original - finalP;
      const effectiveDiscountPct = (totalDiscount / original) * 100;

      return {
        finalPrice: finalP,
        discountAmount: totalDiscount,
        effectiveDiscountPct,
        priceAfterFirst,
        hasStacked: disc2 > 0,
        disc1,
        disc2,
      };
    } else {
      const final_ = parseFloat(finalPrice);
      if (isNaN(final_) || final_ < 0) return null;
      const discountAmount = original - final_;
      const discountPct = (discountAmount / original) * 100;

      return {
        finalPrice: final_,
        discountAmount,
        effectiveDiscountPct: discountPct,
        priceAfterFirst: final_,
        hasStacked: false,
        disc1: discountPct,
        disc2: 0,
      };
    }
  }, [mode, originalPrice, discountPercent, finalPrice, discount2]);

  const reset = () => {
    setOriginalPrice("");
    setDiscountPercent("");
    setFinalPrice("");
    setDiscount2("");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Original Price: $${fmt(parseFloat(originalPrice))}\nDiscount: ${results.effectiveDiscountPct.toFixed(2)}%\nYou Save: $${fmt(results.discountAmount)}\nFinal Price: $${fmt(results.finalPrice)}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex gap-2">
          <button onClick={() => setMode("findFinal")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "findFinal" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Price + Discount %</button>
          <button onClick={() => setMode("findDiscount")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "findDiscount" ? "bg-primary-600 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"}`}>Price + Final Price</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dc-original" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Original Price ($)</label>
            <input id="dc-original" type="number" min="0" step="0.01" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} placeholder="e.g. 100" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          {mode === "findFinal" ? (
            <>
              <div>
                <label htmlFor="dc-disc1" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Discount 1 (%)</label>
                <input id="dc-disc1" type="number" min="0" max="100" step="0.1" value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)} placeholder="e.g. 20" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              </div>
              <div>
                <label htmlFor="dc-disc2" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Discount 2 (%) <span className="text-gray-400">(stacked, optional)</span></label>
                <input id="dc-disc2" type="number" min="0" max="100" step="0.1" value={discount2} onChange={(e) => setDiscount2(e.target.value)} placeholder="e.g. 10" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="dc-final" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Final Price ($)</label>
              <input id="dc-final" type="number" min="0" step="0.01" value={finalPrice} onChange={(e) => setFinalPrice(e.target.value)} placeholder="e.g. 72" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          )}
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Final Price</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.finalPrice)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">You Save</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">${fmt(results.discountAmount)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
                <p className="text-sm text-gray-600 dark:text-gray-400">Effective Discount</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.effectiveDiscountPct.toFixed(2)}%</p>
              </div>
            </div>

            {results.hasStacked && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  <strong>Stacked discount note:</strong> A {results.disc1}% discount followed by a {results.disc2}% discount is <em>not</em> the same as a {results.disc1 + results.disc2}% discount.
                  The effective total discount is {results.effectiveDiscountPct.toFixed(2)}%, not {(results.disc1 + results.disc2).toFixed(0)}%.
                  After the first discount, the price drops to ${fmt(results.priceAfterFirst)}, and the second discount applies to that lower amount.
                </p>
              </div>
            )}
          </>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Select your mode: calculate the final price from a discount percentage, or find the discount percentage from a final price.</li>
          <li>Enter the original (pre-discount) price of the item.</li>
          <li>Enter the discount percentage or the final price you paid, depending on the mode.</li>
          <li>Optionally, add a second stacked discount (e.g., a store coupon on top of a sale) to see the combined effect.</li>
          <li>Review the final price, savings amount, and effective discount percentage.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Discount Calculator computes final prices after single or stacked percentage discounts. A common shopping misconception is that a 20% off coupon plus a 10% off coupon equals 30% off -- in reality, stacked discounts are applied sequentially, so 20% + 10% off a $100 item yields $72, not $70 (the effective discount is 28%, not 30%). This is because the second discount applies to the already-reduced price. Retailers like Kohl&#39;s and Macy&#39;s frequently use stacked discount promotions, making this calculation especially useful during sales events.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why don&#39;t stacked discounts simply add up?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Each discount applies to the price <em>after</em> the previous discount, not the original price. Mathematically, 20% off then 10% off means you pay 80% x 90% = 72% of the original, not 70%. The order does not matter -- the result is the same either way.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does the order of stacked discounts matter?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. Multiplication is commutative, so 20% off then 10% off gives the same final price as 10% off then 20% off. The final price is always Original x (1 - d1) x (1 - d2) regardless of order.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I calculate the discount percentage if I know the original and sale price?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Use the formula: Discount % = ((Original - Sale) / Original) x 100. For example, an item originally $80 now $60: ((80-60)/80) x 100 = 25% off. Switch to the &quot;Price + Final Price&quot; mode to do this automatically.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between a discount and a markdown?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A discount is a temporary price reduction (the original price can return), while a markdown is typically a permanent reduction in the retail price. Markdowns are common for seasonal inventory clearance.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are percentage-off coupons always better than fixed-amount coupons?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Not always. A $10-off coupon is better than 10% off for items under $100, but worse for items over $100. Compare the actual dollar savings for your specific purchase before deciding which coupon to use.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
