"use client";

import { useState, useMemo } from "react";

export default function FreelanceRateCalculator() {
  const [salary, setSalary] = useState("");
  const [expenses, setExpenses] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [taxMode, setTaxMode] = useState<"percent" | "dollar">("percent");
  const [billableHours, setBillableHours] = useState("30");
  const [weeksOff, setWeeksOff] = useState("4");

  const results = useMemo(() => {
    const sal = parseFloat(salary);
    const exp = parseFloat(expenses) || 0;
    const tax = parseFloat(taxRate) || 0;
    const hours = parseFloat(billableHours);
    const off = parseFloat(weeksOff) || 0;

    if (!sal || sal <= 0 || !hours || hours <= 0) return null;

    const workingWeeks = 52 - off;
    if (workingWeeks <= 0) return null;

    const taxAmount = taxMode === "percent" ? sal * (tax / 100) : tax;
    const totalNeeded = sal + exp + taxAmount;
    const totalBillableHours = hours * workingWeeks;
    const hourlyRate = totalNeeded / totalBillableHours;
    const dailyRate = hourlyRate * 8;
    const weeklyRate = hourlyRate * hours;
    const monthlyRate = totalNeeded / 12;
    const effectiveAnnual = hourlyRate * totalBillableHours;

    return {
      hourlyRate,
      dailyRate,
      weeklyRate,
      monthlyRate,
      effectiveAnnual,
      totalBillableHours,
      workingWeeks,
      taxAmount,
      totalNeeded,
    };
  }, [salary, expenses, taxRate, taxMode, billableHours, weeksOff]);

  const reset = () => {
    setSalary("");
    setExpenses("");
    setTaxRate("");
    setTaxMode("percent");
    setBillableHours("30");
    setWeeksOff("4");
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const copyResult = () => {
    if (!results) return;
    const text = `Hourly Rate: $${fmt(results.hourlyRate)}\nDaily Rate (8h): $${fmt(results.dailyRate)}\nWeekly Rate: $${fmt(results.weeklyRate)}\nMonthly Rate: $${fmt(results.monthlyRate)}\nEffective Annual Income: $${fmt(results.effectiveAnnual)}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="fr-salary" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Desired Annual Salary ($)</label>
            <input id="fr-salary" type="number" min="0" step="1000" value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. 80000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="fr-expenses" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Business Expenses ($)</label>
            <input id="fr-expenses" type="number" min="0" step="100" value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="e.g. 12000" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="fr-tax" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Annual Taxes</label>
            <div className="flex gap-2">
              <input id="fr-tax" type="number" min="0" step="0.1" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} placeholder={taxMode === "percent" ? "e.g. 30" : "e.g. 24000"} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
              <select value={taxMode} onChange={(e) => setTaxMode(e.target.value as "percent" | "dollar")} className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                <option value="percent">%</option>
                <option value="dollar">$</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="fr-hours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Billable Hours per Week</label>
            <input id="fr-hours" type="number" min="1" max="80" step="1" value={billableHours} onChange={(e) => setBillableHours(e.target.value)} placeholder="e.g. 30" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="fr-weeksoff" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weeks Off per Year</label>
            <input id="fr-weeksoff" type="number" min="0" max="51" step="1" value={weeksOff} onChange={(e) => setWeeksOff(e.target.value)} placeholder="e.g. 4" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Hourly Rate</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.hourlyRate)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Daily Rate (8h)</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.dailyRate)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Rate</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.weeklyRate)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Rate</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.monthlyRate)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Effective Annual Income</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.effectiveAnnual)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Billable Hours/Year</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.totalBillableHours.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter the annual salary you want to take home as a freelancer.</li>
          <li>Add your annual business expenses (software, equipment, coworking space, insurance, etc.).</li>
          <li>Enter your estimated tax burden as a percentage of salary or a fixed dollar amount.</li>
          <li>Set how many hours per week you can realistically bill to clients (typically 20-30 hours, since admin, marketing, and sales take the rest).</li>
          <li>Specify how many weeks off you plan to take per year (vacation, sick days, holidays).</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Freelance Rate Calculator helps independent professionals determine the minimum hourly rate needed to meet their income goals. Unlike salaried employees, freelancers must cover their own taxes, health insurance, retirement savings, and business overhead. According to the Freelancers Union, the average freelancer in the United States bills only about 60-70% of their working hours, making it critical to account for non-billable time. This calculator uses the formula: Rate = (Desired Salary + Business Expenses + Taxes) / (Billable Hours per Week x Working Weeks per Year) to give you an accurate target rate.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is my freelance rate so much higher than an employee hourly rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Employees receive benefits like health insurance, paid time off, employer-paid payroll taxes (7.65% FICA), retirement contributions, and equipment. Freelancers must cover all of this themselves, which typically adds 25-50% on top of an equivalent salary.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many billable hours per week is realistic?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Most freelancers bill 20-30 hours per week. The remaining time goes to marketing, invoicing, client communication, professional development, and administrative tasks. New freelancers often start closer to 15-20 billable hours.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What business expenses should I include?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Include health insurance premiums, software subscriptions, equipment depreciation, internet, phone, coworking space or home office costs, professional liability insurance, accounting fees, and continuing education. A typical freelancer spends $5,000-$15,000 annually on business expenses.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What tax rate should I use?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">In the US, freelancers pay self-employment tax (15.3%) plus federal and state income tax. A combined effective rate of 25-35% is common. In the UK, sole traders pay National Insurance plus income tax, typically 20-40% combined depending on income level.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I charge different rates for different types of work?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Many freelancers use this calculated rate as a baseline and adjust up for specialized or rush work. Value-based pricing (charging based on the value you deliver to the client rather than time spent) often yields higher income than strict hourly billing.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
