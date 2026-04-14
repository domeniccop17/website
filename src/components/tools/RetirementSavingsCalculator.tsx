"use client";

import { useState, useMemo } from "react";

export default function RetirementSavingsCalculator() {
  const [currentAge, setCurrentAge] = useState("");
  const [retirementAge, setRetirementAge] = useState("");
  const [currentSavings, setCurrentSavings] = useState("");
  const [monthlyContribution, setMonthlyContribution] = useState("");
  const [annualReturn, setAnnualReturn] = useState("7");
  const [desiredAnnualIncome, setDesiredAnnualIncome] = useState("");
  const [retirementYears, setRetirementYears] = useState("25");

  const results = useMemo(() => {
    const age = parseInt(currentAge);
    const retAge = parseInt(retirementAge);
    const savings = parseFloat(currentSavings);
    const monthly = parseFloat(monthlyContribution);
    const rate = parseFloat(annualReturn);
    const income = parseFloat(desiredAnnualIncome);
    const years = parseInt(retirementYears);

    if (
      isNaN(age) || isNaN(retAge) || isNaN(savings) || isNaN(monthly) ||
      isNaN(rate) || isNaN(income) || isNaN(years) ||
      age < 0 || retAge <= age || savings < 0 || monthly < 0 || rate < 0 ||
      income <= 0 || years <= 0
    ) return null;

    const yearsToRetire = retAge - age;
    const monthlyRate = rate / 100 / 12;
    const totalMonths = yearsToRetire * 12;

    // Future value of current savings
    const fvSavings = savings * Math.pow(1 + monthlyRate, totalMonths);

    // Future value of monthly contributions (annuity)
    const fvContributions = monthlyRate > 0
      ? monthly * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate)
      : monthly * totalMonths;

    const projectedSavings = fvSavings + fvContributions;

    // Monthly income from projected savings using annuity withdrawal formula
    const retirementMonths = years * 12;
    let monthlyIncome: number;
    if (monthlyRate > 0) {
      monthlyIncome = projectedSavings * monthlyRate / (1 - Math.pow(1 + monthlyRate, -retirementMonths));
    } else {
      monthlyIncome = projectedSavings / retirementMonths;
    }

    // Total needed for desired income (present value of annuity at retirement)
    let totalNeeded: number;
    if (monthlyRate > 0) {
      totalNeeded = (income / 12) * (1 - Math.pow(1 + monthlyRate, -retirementMonths)) / monthlyRate;
    } else {
      totalNeeded = income * years;
    }

    const shortfall = totalNeeded - projectedSavings;

    // Recommended monthly contribution to meet goal
    let recommendedMonthly: number;
    if (shortfall <= 0) {
      recommendedMonthly = 0;
    } else {
      // Need additional FV = shortfall, solve for PMT
      const neededAdditional = totalNeeded - fvSavings;
      if (monthlyRate > 0) {
        recommendedMonthly = neededAdditional * monthlyRate / (Math.pow(1 + monthlyRate, totalMonths) - 1);
      } else {
        recommendedMonthly = neededAdditional / totalMonths;
      }
      if (recommendedMonthly < 0) recommendedMonthly = 0;
    }

    return {
      projectedSavings,
      monthlyIncome,
      totalNeeded,
      shortfall,
      recommendedMonthly,
    };
  }, [currentAge, retirementAge, currentSavings, monthlyContribution, annualReturn, desiredAnnualIncome, retirementYears]);

  const reset = () => {
    setCurrentAge("");
    setRetirementAge("");
    setCurrentSavings("");
    setMonthlyContribution("");
    setAnnualReturn("7");
    setDesiredAnnualIncome("");
    setRetirementYears("25");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Projected Savings at Retirement: $${fmt(results.projectedSavings)}\nMonthly Income from Savings: $${fmt(results.monthlyIncome)}\n${results.shortfall > 0 ? "Shortfall" : "Surplus"}: $${fmt(Math.abs(results.shortfall))}\nRecommended Monthly Contribution: $${fmt(results.recommendedMonthly)}`;
    navigator.clipboard.writeText(text);
  };

  const fmt = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="current-age" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Current Age</label>
            <input id="current-age" type="number" min="0" value={currentAge} onChange={(e) => setCurrentAge(e.target.value)} placeholder="e.g. 30" aria-label="Current age" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="retirement-age" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Retirement Age</label>
            <input id="retirement-age" type="number" min="0" value={retirementAge} onChange={(e) => setRetirementAge(e.target.value)} placeholder="e.g. 65" aria-label="Retirement age" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="current-savings" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Current Savings ($)</label>
            <input id="current-savings" type="number" min="0" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)} placeholder="e.g. 50000" aria-label="Current savings in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="monthly-contribution" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Monthly Contribution ($)</label>
            <input id="monthly-contribution" type="number" min="0" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} placeholder="e.g. 500" aria-label="Monthly contribution in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="annual-return" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Expected Annual Return (%)</label>
            <input id="annual-return" type="number" min="0" step="0.1" value={annualReturn} onChange={(e) => setAnnualReturn(e.target.value)} placeholder="e.g. 7" aria-label="Expected annual return percentage" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="desired-income" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Desired Annual Retirement Income ($)</label>
            <input id="desired-income" type="number" min="0" value={desiredAnnualIncome} onChange={(e) => setDesiredAnnualIncome(e.target.value)} placeholder="e.g. 60000" aria-label="Desired annual retirement income in dollars" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label htmlFor="retirement-years" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Expected Retirement Years</label>
            <input id="retirement-years" type="number" min="1" value={retirementYears} onChange={(e) => setRetirementYears(e.target.value)} placeholder="e.g. 25" aria-label="Expected years in retirement" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          <button onClick={copyResult} disabled={!results} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Copy Result</button>
        </div>

        {results && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Projected Savings at Retirement</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.projectedSavings)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Income from Savings</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.monthlyIncome)}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">{results.shortfall > 0 ? "Shortfall" : "Surplus"}</p>
              <p className={`text-3xl font-bold ${results.shortfall > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}`}>${fmt(Math.abs(results.shortfall))}</p>
            </div>
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">Recommended Monthly Contribution</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">${fmt(results.recommendedMonthly)}</p>
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your current age and your target retirement age.</li>
          <li>Input your current total retirement savings and how much you contribute each month.</li>
          <li>Set the expected annual return on your investments (the historical S&amp;P 500 average is roughly 7% after inflation).</li>
          <li>Enter your desired annual income during retirement and how many years you expect to be retired.</li>
          <li>Review the projected savings, estimated monthly income, any shortfall or surplus, and the recommended monthly contribution to reach your goal.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          This retirement savings calculator uses the future value of a lump sum (FV = PV(1+r)^n) and the future value of an annuity (FV = PMT × ((1+r)^n - 1) / r) to project how much your savings will grow by retirement. It then applies the present value of an annuity formula to determine the total nest egg required to fund your desired annual income throughout retirement. The shortfall or surplus tells you whether you are on track, and the recommended contribution shows the monthly amount needed to close any gap. All calculations assume a constant rate of return compounded monthly.
        </p>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What annual return rate should I use?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">The S&amp;P 500 has historically returned about 10% per year nominally, or roughly 7% adjusted for inflation. Using 6-7% is a conservative, inflation-adjusted estimate for a diversified stock portfolio.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this calculator account for inflation?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Not directly. You can approximate inflation-adjusted results by using a real rate of return (nominal return minus inflation). For example, if you expect 8% returns and 3% inflation, enter 5%.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How are retirement years calculated?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">Retirement years represent how long you expect to draw income from your savings, typically your life expectancy minus your retirement age. For example, retiring at 65 with a life expectancy of 90 means 25 retirement years.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What does the recommended monthly contribution mean?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">It is the monthly amount you would need to save, starting now, so that your projected savings at retirement exactly match the total needed to fund your desired annual income for the specified number of retirement years.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this include Social Security or pension income?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">No. This calculator focuses only on personal savings. You can subtract expected Social Security or pension income from your desired annual retirement income before entering it to get a more accurate savings target.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
