"use client";

import { useState, useMemo } from "react";

export default function OvertimePayCalculator() {
  const [hourlyRate, setHourlyRate] = useState("");
  const [regularHours, setRegularHours] = useState("40");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [overtimeMultiplier, setOvertimeMultiplier] = useState("1.5");

  const results = useMemo(() => {
    const rate = parseFloat(hourlyRate);
    const regHrs = parseFloat(regularHours);
    const otHrs = parseFloat(overtimeHours);
    const mult = parseFloat(overtimeMultiplier);

    if (!rate || rate <= 0 || isNaN(regHrs) || regHrs < 0 || isNaN(otHrs) || otHrs < 0 || !mult || mult <= 0) return null;

    const regularPay = rate * regHrs;
    const overtimePay = rate * mult * otHrs;
    const totalWeeklyPay = regularPay + overtimePay;
    const totalMonthlyPay = totalWeeklyPay * 4.33;
    const totalHours = regHrs + otHrs;
    const effectiveHourlyRate = totalHours > 0 ? totalWeeklyPay / totalHours : 0;

    return { regularPay, overtimePay, totalWeeklyPay, totalMonthlyPay, effectiveHourlyRate, totalHours };
  }, [hourlyRate, regularHours, overtimeHours, overtimeMultiplier]);

  const reset = () => {
    setHourlyRate("");
    setRegularHours("40");
    setOvertimeHours("");
    setOvertimeMultiplier("1.5");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Regular Pay: $${fmt(results.regularPay)}\nOvertime Pay: $${fmt(results.overtimePay)}\nTotal Weekly Pay: $${fmt(results.totalWeeklyPay)}\nTotal Monthly Pay: $${fmt(results.totalMonthlyPay)}\nEffective Hourly Rate: $${fmt(results.effectiveHourlyRate)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="ot-hourly-rate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Hourly Rate ($)</label>
            <input id="ot-hourly-rate" type="number" min="0" step="0.01" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} placeholder="e.g. 20.00" aria-label="Hourly rate in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ot-regular-hours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Regular Hours / Week</label>
            <input id="ot-regular-hours" type="number" min="0" value={regularHours} onChange={(e) => setRegularHours(e.target.value)} placeholder="40" aria-label="Regular hours per week" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ot-overtime-hours" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Hours</label>
            <input id="ot-overtime-hours" type="number" min="0" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} placeholder="e.g. 10" aria-label="Overtime hours" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="ot-multiplier" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Overtime Multiplier</label>
            <select id="ot-multiplier" value={overtimeMultiplier} onChange={(e) => setOvertimeMultiplier(e.target.value)} aria-label="Overtime pay multiplier" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              <option value="1.5">1.5x (Time and a Half)</option>
              <option value="2">2x (Double Time)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Regular Pay</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.regularPay)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Overtime Pay</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.overtimePay)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Weekly Pay</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.totalWeeklyPay)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Monthly Pay (x4.33)</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.totalMonthlyPay)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Effective Hourly Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">${fmt(results.effectiveHourlyRate)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours Worked</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.totalHours}</p>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your base hourly pay rate.</li>
          <li>Set the number of regular (non-overtime) hours you work per week, typically 40.</li>
          <li>Enter the number of overtime hours worked beyond the regular schedule.</li>
          <li>Select the overtime multiplier: 1.5x (time and a half) is standard under the FLSA; 2x (double time) applies in some states or union contracts.</li>
          <li>View your regular pay, overtime pay, total weekly and monthly earnings, and your effective hourly rate.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Under the Fair Labor Standards Act (FLSA), non-exempt employees in the United States must receive overtime pay of at least 1.5 times their regular rate for hours worked beyond 40 in a workweek. Some states, such as California, require double time after a certain threshold. This calculator computes Regular Pay = Hourly Rate times Regular Hours, Overtime Pay = Hourly Rate times Multiplier times Overtime Hours, and derives the monthly estimate using 4.33 weeks per month (52 weeks / 12 months). The effective hourly rate shows what you actually earn per hour when overtime is included.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the standard overtime multiplier?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Under federal law (FLSA), the standard overtime multiplier is 1.5x, commonly called &quot;time and a half.&quot; This means every overtime hour is paid at 150% of your regular rate.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">When does double time apply?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Double time (2x) is not required by federal law but is mandated in some states. In California, for example, hours beyond 12 in a single day or beyond 8 on the seventh consecutive workday are paid at double time.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is monthly pay multiplied by 4.33?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">There are 52 weeks in a year divided by 12 months, which equals approximately 4.33 weeks per month. This gives a more accurate monthly estimate than simply multiplying by 4.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the effective hourly rate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The effective hourly rate is your total weekly pay divided by total hours worked (regular plus overtime). It represents what you actually earn per hour on average when overtime premium is factored in.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are salaried employees eligible for overtime?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">It depends. Salaried employees earning below the FLSA salary threshold (currently $35,568/year for 2024) are generally non-exempt and qualify for overtime. Employees above that threshold may be exempt depending on their job duties.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
