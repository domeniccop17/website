"use client";

import { useState, useMemo } from "react";

export default function AgeCalculator() {
  const [birthdate, setBirthdate] = useState("");

  const results = useMemo(() => {
    if (!birthdate) return null;
    const birth = new Date(birthdate + "T00:00:00");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (birth > today) return null;

    // Proper date diff handling month boundaries
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total calculations
    const diffMs = today.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Next birthday
    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday <= today) {
      nextBirthday = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalMonths, totalWeeks, totalDays, daysUntilBirthday };
  }, [birthdate]);

  const reset = () => setBirthdate("");

  const copyResult = () => {
    if (!results) return;
    const text = `Age: ${results.years} years, ${results.months} months, ${results.days} days\nTotal days: ${results.totalDays.toLocaleString()}\nTotal weeks: ${results.totalWeeks.toLocaleString()}\nTotal months: ${results.totalMonths}\nNext birthday in: ${results.daysUntilBirthday} days`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Calculator Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="age-birthdate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Date of Birth</label>
            <input
              id="age-birthdate"
              type="date"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              max={new Date().toISOString().split("T")[0]}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {results && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Your Age</h2>
          <div className="mb-4 text-center">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {results.years} years, {results.months} months, {results.days} days
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Months</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.totalMonths.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Weeks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.totalWeeks.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Days</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.totalDays.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Next Birthday In</p>
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{results.daysUntilBirthday} days</p>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select your date of birth using the date picker.</li>
            <li>Your exact age in years, months, and days appears instantly.</li>
            <li>View additional breakdowns including total months, weeks, and days lived.</li>
            <li>Check how many days remain until your next birthday.</li>
            <li>Use the Copy Result button to save or share your age details.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This age calculator computes your exact age by properly handling month boundaries and varying month lengths, unlike simple timestamp subtraction which can produce off-by-one errors. The Gregorian calendar, used worldwide since its introduction by Pope Gregory XIII in 1582, has months ranging from 28 to 31 days, making precise age calculation non-trivial. This tool also calculates your next birthday countdown, which is useful for planning celebrations or tracking milestones. All calculations run entirely in your browser with no data sent to any server.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the exact age calculated?</h3>
              <p className="text-gray-700 dark:text-gray-300">The calculator uses calendar-based date differences rather than dividing milliseconds. It correctly handles varying month lengths (28-31 days) and leap years by borrowing from months and years when the day or month of today is less than the birth date.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does it account for leap years?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. Leap years (every 4 years, except centuries not divisible by 400) are fully accounted for in the total days calculation and in month boundary handling. If you were born on February 29, your birthday countdown will point to March 1 in non-leap years.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What time zone is used?</h3>
              <p className="text-gray-700 dark:text-gray-300">The calculator uses your local system time zone. The age is computed based on today&apos;s date in your local time, not UTC.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How are total weeks calculated?</h3>
              <p className="text-gray-700 dark:text-gray-300">Total weeks are calculated by dividing the total number of days since your birth by 7 and rounding down. This gives the complete number of full 7-day weeks you have lived.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is my birth date stored anywhere?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. All calculations happen in your browser using JavaScript. Your birth date is never sent to a server or stored in any database or cookie.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
