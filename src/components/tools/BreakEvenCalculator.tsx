"use client";

import { useState, useMemo } from "react";

export default function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState("");
  const [variableCost, setVariableCost] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");

  const results = useMemo(() => {
    const fixed = parseFloat(fixedCosts);
    const variable = parseFloat(variableCost);
    const price = parseFloat(sellingPrice);

    if (!fixed || fixed <= 0 || isNaN(variable) || variable < 0 || !price || price <= 0) return null;
    if (price <= variable) return null; // Cannot break even if selling below variable cost

    const contributionMargin = price - variable;
    const contributionMarginRatio = (contributionMargin / price) * 100;
    const breakEvenUnits = Math.ceil(fixed / contributionMargin);
    const breakEvenRevenue = breakEvenUnits * price;

    return { breakEvenUnits, breakEvenRevenue, contributionMargin, contributionMarginRatio };
  }, [fixedCosts, variableCost, sellingPrice]);

  const reset = () => {
    setFixedCosts("");
    setVariableCost("");
    setSellingPrice("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Break-Even Units: ${results.breakEvenUnits.toLocaleString("en-US")}\nBreak-Even Revenue: $${fmt(results.breakEvenRevenue)}\nContribution Margin: $${fmt(results.contributionMargin)}\nContribution Margin Ratio: ${results.contributionMarginRatio.toFixed(2)}%`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const price = parseFloat(sellingPrice);
  const variable = parseFloat(variableCost);
  const showError = price > 0 && variable >= 0 && price <= variable;

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="be-fixed-costs" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Fixed Costs ($)</label>
            <input id="be-fixed-costs" type="number" min="0" step="0.01" value={fixedCosts} onChange={(e) => setFixedCosts(e.target.value)} placeholder="e.g. 50000" aria-label="Total fixed costs in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="be-variable-cost" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Variable Cost per Unit ($)</label>
            <input id="be-variable-cost" type="number" min="0" step="0.01" value={variableCost} onChange={(e) => setVariableCost(e.target.value)} placeholder="e.g. 25" aria-label="Variable cost per unit in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="be-selling-price" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Selling Price per Unit ($)</label>
            <input id="be-selling-price" type="number" min="0" step="0.01" value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)} placeholder="e.g. 50" aria-label="Selling price per unit in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {showError && (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">Selling price must be greater than variable cost per unit to break even.</p>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Break-Even Units</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.breakEvenUnits.toLocaleString("en-US")}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Break-Even Revenue</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.breakEvenRevenue)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Contribution Margin per Unit</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.contributionMargin)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Contribution Margin Ratio</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.contributionMarginRatio.toFixed(2)}%</p>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your total fixed costs (rent, salaries, insurance, and other costs that do not change with production volume).</li>
          <li>Enter the variable cost per unit (materials, direct labor, shipping per item).</li>
          <li>Enter the selling price per unit.</li>
          <li>View the break-even point in units and revenue, plus the contribution margin per unit and as a ratio.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Break-even analysis determines the sales volume at which total revenue equals total costs, meaning zero profit or loss. The formula is Break-Even Units = Fixed Costs / (Selling Price - Variable Cost per Unit). The denominator, Selling Price minus Variable Cost, is called the contribution margin -- the amount each unit sold contributes toward covering fixed costs. The contribution margin ratio (contribution margin divided by selling price) indicates the percentage of each sales dollar available to cover fixed costs and generate profit.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are fixed costs?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Fixed costs remain constant regardless of how many units you produce or sell. Examples include rent, insurance premiums, salaried employee wages, loan payments, and equipment depreciation.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What are variable costs?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Variable costs change in direct proportion to production volume. Examples include raw materials, packaging, shipping per unit, sales commissions, and direct labor paid per unit produced.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my selling price is less than my variable cost?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">If the selling price is at or below the variable cost per unit, the contribution margin is zero or negative, and you can never break even. Every unit sold actually increases your loss. You must raise prices or reduce variable costs.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the contribution margin ratio used for?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The contribution margin ratio tells you what percentage of each dollar of revenue goes toward covering fixed costs and profit. A higher ratio means each sale contributes more. It is also used to calculate break-even revenue: Fixed Costs / Contribution Margin Ratio.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does break-even analysis account for taxes?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The basic formula does not include taxes. At the break-even point profit is zero, so there is no tax liability. For target profit analysis that includes taxes, you would adjust the formula: Units = (Fixed Costs + Target Profit / (1 - Tax Rate)) / Contribution Margin.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is break-even rounded up?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">You cannot sell a fraction of a unit, so the break-even quantity is rounded up to the next whole number. Selling one fewer unit than the break-even point would result in a small loss.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
