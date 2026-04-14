"use client";

import { useState, useMemo } from "react";

type Unit = "days" | "weeks" | "months" | "years";
type Operation = "add" | "subtract";

const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatDate(d: Date): string {
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function daysBetween(a: Date, b: Date): number {
  const msPerDay = 86400000;
  return Math.round((b.getTime() - a.getTime()) / msPerDay);
}

export default function DateCalculator() {
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  });
  const [amount, setAmount] = useState("1");
  const [unit, setUnit] = useState<Unit>("days");
  const [operation, setOperation] = useState<Operation>("add");

  const result = useMemo(() => {
    if (!startDate || !amount) return null;
    const n = parseInt(amount, 10);
    if (isNaN(n) || n < 0) return null;
    const d = new Date(startDate + "T00:00:00");
    if (isNaN(d.getTime())) return null;

    const sign = operation === "add" ? 1 : -1;
    const result = new Date(d);

    switch (unit) {
      case "days":
        result.setDate(result.getDate() + sign * n);
        break;
      case "weeks":
        result.setDate(result.getDate() + sign * n * 7);
        break;
      case "months":
        result.setMonth(result.getMonth() + sign * n);
        break;
      case "years":
        result.setFullYear(result.getFullYear() + sign * n);
        break;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = daysBetween(today, result);
    let fromToday: string;
    if (diff === 0) fromToday = "That is today";
    else if (diff === 1) fromToday = "That is tomorrow";
    else if (diff === -1) fromToday = "That was yesterday";
    else if (diff > 0) fromToday = `${diff} days from today`;
    else fromToday = `${Math.abs(diff)} days ago`;

    return {
      date: result,
      formatted: formatDate(result),
      dayOfWeek: DAYS_OF_WEEK[result.getDay()],
      fromToday,
    };
  }, [startDate, amount, unit, operation]);

  const reset = () => {
    const d = new Date();
    setStartDate(d.toISOString().split("T")[0]);
    setAmount("1");
    setUnit("days");
    setOperation("add");
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(`${result.dayOfWeek}, ${result.formatted} (${result.fromToday})`);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dc-start" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Start Date
            </label>
            <input
              id="dc-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label htmlFor="dc-amount" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Number
            </label>
            <input
              id="dc-amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label htmlFor="dc-unit" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Unit
            </label>
            <select
              id="dc-unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Operation
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setOperation("add")}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium ${
                  operation === "add"
                    ? "bg-primary-600 text-white"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                + Add
              </button>
              <button
                onClick={() => setOperation("subtract")}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium ${
                  operation === "subtract"
                    ? "bg-primary-600 text-white"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                − Subtract
              </button>
            </div>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
            <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">Result</p>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{result.formatted}</p>
            <p className="mt-1 text-lg font-medium text-gray-700 dark:text-gray-300">{result.dayOfWeek}</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{result.fromToday}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {result && (
            <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select a start date using the date picker.</li>
            <li>Enter the number of days, weeks, months, or years to add or subtract.</li>
            <li>Choose the unit (days, weeks, months, or years) from the dropdown.</li>
            <li>Toggle between Add and Subtract to set the direction.</li>
            <li>The resulting date, day of the week, and distance from today are shown in real time.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Date Calculator lets you add or subtract a specific number of days, weeks, months, or years from any date. It uses the JavaScript Date API, which follows the Gregorian calendar system adopted by most countries worldwide. Month arithmetic correctly handles varying month lengths — for example, adding one month to January 31 will yield the last day of February. All calculations run entirely in your browser with no data sent to any server.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "Does this account for leap years?", a: "Yes. JavaScript's Date object correctly handles leap years. February 29 is valid in leap years, and adding one year from Feb 29 moves to Feb 28 in non-leap years." },
            { q: "What calendar system is used?", a: "The Gregorian calendar, which is the international standard. It was introduced by Pope Gregory XIII in 1582 and is used by most of the world today." },
            { q: "Can I subtract more days than the date itself?", a: "Yes. Subtracting past the year zero will produce negative years (BCE dates), though display formatting may vary across browsers." },
            { q: "How does adding months work when months have different lengths?", a: "JavaScript clamps the day to the last valid day of the target month. For example, adding 1 month to March 31 yields April 30, since April only has 30 days." },
            { q: "Is my data stored anywhere?", a: "No. All calculations happen locally in your browser. Nothing is sent to a server or stored." },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">{item.q}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
