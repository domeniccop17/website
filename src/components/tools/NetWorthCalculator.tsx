"use client";

import { useState, useMemo } from "react";

interface Item {
  id: string;
  name: string;
  value: string;
}

const defaultAssets: Item[] = [
  { id: "a1", name: "Checking Account", value: "" },
  { id: "a2", name: "Savings Account", value: "" },
  { id: "a3", name: "Investments", value: "" },
  { id: "a4", name: "Property", value: "" },
  { id: "a5", name: "Vehicles", value: "" },
];

const defaultLiabilities: Item[] = [
  { id: "l1", name: "Mortgage", value: "" },
  { id: "l2", name: "Student Loans", value: "" },
  { id: "l3", name: "Car Loans", value: "" },
  { id: "l4", name: "Credit Cards", value: "" },
];

let idCounter = 100;

export default function NetWorthCalculator() {
  const [assets, setAssets] = useState<Item[]>(defaultAssets);
  const [liabilities, setLiabilities] = useState<Item[]>(defaultLiabilities);

  const totalAssets = useMemo(() => assets.reduce((sum, item) => sum + (parseFloat(item.value) || 0), 0), [assets]);
  const totalLiabilities = useMemo(() => liabilities.reduce((sum, item) => sum + (parseFloat(item.value) || 0), 0), [liabilities]);
  const netWorth = totalAssets - totalLiabilities;

  const updateItem = (list: Item[], setList: (items: Item[]) => void, id: string, field: "name" | "value", val: string) => {
    setList(list.map((item) => (item.id === id ? { ...item, [field]: val } : item)));
  };

  const addItem = (list: Item[], setList: (items: Item[]) => void) => {
    setList([...list, { id: `item-${++idCounter}`, name: "", value: "" }]);
  };

  const removeItem = (list: Item[], setList: (items: Item[]) => void, id: string) => {
    if (list.length <= 1) return;
    setList(list.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setAssets(defaultAssets.map((a) => ({ ...a, value: "" })));
    setLiabilities(defaultLiabilities.map((l) => ({ ...l, value: "" })));
  };

  const handleCopy = () => {
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = `Net Worth Summary\nTotal Assets: $${fmt(totalAssets)}\nTotal Liabilities: $${fmt(totalLiabilities)}\nNet Worth: $${fmt(netWorth)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const renderSection = (title: string, items: Item[], setItems: (items: Item[]) => void, total: number) => (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex gap-2">
            <input
              type="text"
              value={item.name}
              onChange={(e) => updateItem(items, setItems, item.id, "name", e.target.value)}
              placeholder="Item name"
              aria-label={`${title} item name`}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <input
              type="number"
              min="0"
              step="any"
              value={item.value}
              onChange={(e) => updateItem(items, setItems, item.id, "value", e.target.value)}
              placeholder="0"
              aria-label={`${title} item value in dollars`}
              className="w-32 sm:w-40 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <button
              onClick={() => removeItem(items, setItems, item.id)}
              disabled={items.length <= 1}
              aria-label="Remove item"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-40 dark:border-gray-600 dark:text-red-400 dark:hover:bg-gray-800"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={() => addItem(items, setItems)}
        className="mt-2 rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm font-medium text-gray-500 hover:border-primary-500 hover:text-primary-600 dark:border-gray-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400"
      >
        + Add Item
      </button>
      <div className="mt-3 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
        Total: <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">${fmt(total)}</span>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-6 lg:grid-cols-2">
          {renderSection("Assets", assets, setAssets, totalAssets)}
          {renderSection("Liabilities", liabilities, setLiabilities, totalLiabilities)}
        </div>

        <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
          <div className="mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">Net Worth</div>
          <div className={`text-3xl font-bold ${netWorth >= 0 ? "text-primary-600 dark:text-primary-400" : "text-red-600 dark:text-red-400"}`}>
            ${fmt(netWorth)}
          </div>
          <div className="mt-2 grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Total Assets: </span>
              <span className="font-medium text-green-600 dark:text-green-400">${fmt(totalAssets)}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Total Liabilities: </span>
              <span className="font-medium text-red-600 dark:text-red-400">${fmt(totalLiabilities)}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={handleCopy} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the current value of each asset you own (bank accounts, investments, property, etc.).</li>
          <li>Enter the outstanding balance of each liability (mortgage, loans, credit cards).</li>
          <li>Add or remove rows as needed using the + and &times; buttons.</li>
          <li>Your net worth updates automatically as you type.</li>
          <li>Use the Copy button to save your net worth summary for your records.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Net worth is the most fundamental measure of financial health, calculated simply as total assets minus total liabilities. The median net worth of US families was $192,900 in 2022 according to the Federal Reserve&apos;s Survey of Consumer Finances. Net worth typically increases with age, ranging from about $39,000 for those under 35 to over $409,000 for those aged 65-74. Tracking net worth over time provides a clearer picture of financial progress than income alone, as it accounts for both wealth accumulation and debt reduction.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I include my home in net worth?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, include the current market value of your home as an asset and the remaining mortgage balance as a liability. The difference (home equity) is part of your net worth.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How often should I calculate net worth?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Most financial advisors recommend calculating net worth quarterly or at least annually. This frequency captures meaningful changes without obsessing over daily market fluctuations.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is a negative net worth bad?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A negative net worth is common for young adults with student loans or recent homebuyers. It becomes concerning when it persists or grows over time. The key metric is the direction of change.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I include retirement accounts?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Yes, include 401(k), IRA, and other retirement accounts as assets. Some people calculate a separate &quot;accessible net worth&quot; excluding retirement funds, since those have withdrawal restrictions and tax implications.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I value personal property like cars?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Use the current fair market value, not the purchase price. For vehicles, check Kelley Blue Book or similar services. For other items, use what you could realistically sell them for today.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
