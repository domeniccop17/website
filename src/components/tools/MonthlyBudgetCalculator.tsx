"use client";

import { useState, useMemo } from "react";

interface Row {
  id: string;
  name: string;
  amount: string;
}

const defaultIncome: Row[] = [
  { id: "i1", name: "Salary", amount: "" },
  { id: "i2", name: "Side Income", amount: "" },
];

const defaultExpenses: Row[] = [
  { id: "e1", name: "Housing", amount: "" },
  { id: "e2", name: "Utilities", amount: "" },
  { id: "e3", name: "Groceries", amount: "" },
  { id: "e4", name: "Transportation", amount: "" },
  { id: "e5", name: "Insurance", amount: "" },
  { id: "e6", name: "Entertainment", amount: "" },
  { id: "e7", name: "Savings", amount: "" },
];

let idCounter = 200;

export default function MonthlyBudgetCalculator() {
  const [income, setIncome] = useState<Row[]>(defaultIncome);
  const [expenses, setExpenses] = useState<Row[]>(defaultExpenses);

  const totalIncome = useMemo(() => income.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0), [income]);
  const totalExpenses = useMemo(() => expenses.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0), [expenses]);
  const remaining = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? (remaining / totalIncome) * 100 : 0;

  const updateRow = (list: Row[], setList: (r: Row[]) => void, id: string, field: "name" | "amount", val: string) => {
    setList(list.map((r) => (r.id === id ? { ...r, [field]: val } : r)));
  };

  const addRow = (list: Row[], setList: (r: Row[]) => void) => {
    setList([...list, { id: `row-${++idCounter}`, name: "", amount: "" }]);
  };

  const removeRow = (list: Row[], setList: (r: Row[]) => void, id: string) => {
    if (list.length <= 1) return;
    setList(list.filter((r) => r.id !== id));
  };

  const handleReset = () => {
    setIncome(defaultIncome.map((r) => ({ ...r, amount: "" })));
    setExpenses(defaultExpenses.map((r) => ({ ...r, amount: "" })));
  };

  const handleCopy = () => {
    const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const text = `Monthly Budget Summary\nTotal Income: $${fmt(totalIncome)}\nTotal Expenses: $${fmt(totalExpenses)}\nRemaining: $${fmt(remaining)}\nSavings Rate: ${savingsRate.toFixed(1)}%`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const renderSection = (title: string, rows: Row[], setRows: (r: Row[]) => void, total: number, color: string) => (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.id} className="flex gap-2">
            <input
              type="text"
              value={row.name}
              onChange={(e) => updateRow(rows, setRows, row.id, "name", e.target.value)}
              placeholder="Category"
              aria-label={`${title} category name`}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <input
              type="number"
              min="0"
              step="any"
              value={row.amount}
              onChange={(e) => updateRow(rows, setRows, row.id, "amount", e.target.value)}
              placeholder="0"
              aria-label={`${title} amount in dollars`}
              className="w-28 sm:w-36 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <button
              onClick={() => removeRow(rows, setRows, row.id)}
              disabled={rows.length <= 1}
              aria-label="Remove row"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-40 dark:border-gray-600 dark:text-red-400 dark:hover:bg-gray-800"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={() => addRow(rows, setRows)}
        className="mt-2 rounded-lg border border-dashed border-gray-300 px-4 py-2 text-sm font-medium text-gray-500 hover:border-primary-500 hover:text-primary-600 dark:border-gray-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400"
      >
        + Add Row
      </button>
      <div className="mt-3 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
        Total: <span className={`text-lg font-semibold ${color}`}>${fmt(total)}</span>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-6 lg:grid-cols-2">
          {renderSection("Income Sources", income, setIncome, totalIncome, "text-green-600 dark:text-green-400")}
          {renderSection("Expense Categories", expenses, setExpenses, totalExpenses, "text-red-600 dark:text-red-400")}
        </div>

        <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Income</div>
              <div className="text-xl font-bold text-green-600 dark:text-green-400">${fmt(totalIncome)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</div>
              <div className="text-xl font-bold text-red-600 dark:text-red-400">${fmt(totalExpenses)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Remaining Balance</div>
              <div className={`text-3xl font-bold ${remaining >= 0 ? "text-primary-600 dark:text-primary-400" : "text-red-600 dark:text-red-400"}`}>
                ${fmt(remaining)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Savings Rate</div>
              <div className={`text-xl font-bold ${savingsRate >= 20 ? "text-green-600 dark:text-green-400" : savingsRate >= 0 ? "text-yellow-600 dark:text-yellow-400" : "text-red-600 dark:text-red-400"}`}>
                {savingsRate.toFixed(1)}%
              </div>
            </div>
          </div>
        </div>

        {totalIncome > 0 && totalExpenses > 0 && (
          <div className="mt-4">
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Expense Breakdown</div>
            <div className="space-y-1">
              {expenses.filter((e) => parseFloat(e.amount) > 0).map((e) => {
                const pct = ((parseFloat(e.amount) || 0) / totalIncome) * 100;
                return (
                  <div key={e.id} className="flex items-center gap-2 text-sm">
                    <span className="w-28 truncate text-gray-700 dark:text-gray-300">{e.name || "Unnamed"}</span>
                    <div className="flex-1 h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div className="h-full rounded-full bg-primary-500" style={{ width: `${Math.min(pct, 100)}%` }} />
                    </div>
                    <span className="w-12 text-right text-gray-500 dark:text-gray-400">{pct.toFixed(1)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-3">
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={handleCopy} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Copy Result</button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter all your monthly income sources (salary, freelance work, side income, etc.).</li>
          <li>Enter your monthly expenses across all categories.</li>
          <li>Add or remove rows using the + and &times; buttons to match your situation.</li>
          <li>Review the summary showing remaining balance and savings rate.</li>
          <li>Use the expense breakdown bars to identify where most of your money goes.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Monthly Budget Calculator follows the fundamental budgeting equation: Income - Expenses = Surplus (or Deficit). The popular 50/30/20 rule suggests allocating 50% of after-tax income to needs, 30% to wants, and 20% to savings and debt repayment. Financial experts generally recommend a savings rate of at least 15-20% for long-term financial health. According to the Bureau of Labor Statistics, the average American household spends about 33% of income on housing, making it typically the largest expense category.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a good savings rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A savings rate of 20% or more is generally considered excellent. Even 10-15% is a solid start. The key is consistency and gradual improvement over time.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use gross or net income?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Use your net (take-home) income for the most accurate monthly budget. This is the amount actually deposited into your bank account after taxes and deductions.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I handle irregular expenses?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">For annual or quarterly expenses (car insurance, subscriptions), divide the total by 12 and include the monthly equivalent. This gives a more accurate picture of your true monthly spending.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What counts as &quot;savings&quot;?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Savings includes contributions to emergency funds, retirement accounts (401k, IRA), investment accounts, and any money set aside for future goals. It does not include money you plan to spend soon.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What if my expenses exceed my income?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">A negative remaining balance means you are spending more than you earn. Review your expense categories to identify areas to cut back, or explore ways to increase income. Prioritize reducing discretionary spending first.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
