"use client";

import { useState, useCallback, useMemo } from "react";

interface Factors {
  currentAge: string;
  gender: string;
  smoker: string;
  exercise: string;
  diet: string;
  alcohol: string;
  bmi: string;
  familyHistory: string;
  stress: string;
}

const BASE = 79;

const factorImpact: Record<string, Record<string, number>> = {
  gender: { male: -2, female: 2, other: 0 },
  smoker: { yes: -10, no: 0 },
  exercise: { none: -3, occasional: 0, regular: 3, daily: 5 },
  diet: { poor: -3, average: 0, good: 3, excellent: 5 },
  alcohol: { none: 0, moderate: 1, heavy: -5 },
  bmi: { underweight: -2, normal: 0, overweight: -2, obese: -5 },
  familyHistory: { yes: 5, no: 0 },
  stress: { high: -3, moderate: -1, low: 2 },
};

const factorLabels: Record<string, string> = {
  gender: "Gender",
  smoker: "Smoker",
  exercise: "Exercise Frequency",
  diet: "Diet Quality",
  alcohol: "Alcohol Consumption",
  bmi: "BMI Category",
  familyHistory: "Family History of Longevity",
  stress: "Chronic Stress Level",
};

export default function LifeExpectancyCalculator() {
  const [factors, setFactors] = useState<Factors>({
    currentAge: "",
    gender: "male",
    smoker: "no",
    exercise: "occasional",
    diet: "average",
    alcohol: "moderate",
    bmi: "normal",
    familyHistory: "no",
    stress: "moderate",
  });
  const [calculated, setCalculated] = useState(false);

  const update = (key: keyof Factors, value: string) => {
    setFactors((prev) => ({ ...prev, [key]: value }));
  };

  const breakdown = useMemo(() => {
    const items: { label: string; value: string; impact: number }[] = [];
    const keys = Object.keys(factorImpact) as (keyof typeof factorImpact)[];
    for (const key of keys) {
      const selected = factors[key as keyof Factors];
      const impact = factorImpact[key][selected] ?? 0;
      items.push({
        label: factorLabels[key],
        value: selected,
        impact,
      });
    }
    return items;
  }, [factors]);

  const totalAdjustment = useMemo(() => {
    return breakdown.reduce((sum, item) => sum + item.impact, 0);
  }, [breakdown]);

  const estimatedLifespan = BASE + totalAdjustment;
  const currentAge = parseInt(factors.currentAge, 10);
  const yearsRemaining = !isNaN(currentAge) ? Math.max(0, estimatedLifespan - currentAge) : null;

  const calculate = useCallback(() => {
    if (factors.currentAge && !isNaN(parseInt(factors.currentAge, 10))) {
      setCalculated(true);
    }
  }, [factors.currentAge]);

  const reset = () => {
    setFactors({
      currentAge: "",
      gender: "male",
      smoker: "no",
      exercise: "occasional",
      diet: "average",
      alcohol: "moderate",
      bmi: "normal",
      familyHistory: "no",
      stress: "moderate",
    });
    setCalculated(false);
  };

  const selectClass = "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100";

  return (
    <div>
      <div className="mb-4 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-yellow-800 dark:border-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300">
        <strong>Disclaimer:</strong> This tool is for entertainment purposes only. It does not provide medical advice and should not be used as a substitute for professional health assessments.
      </div>

      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Current Age</label>
            <input
              type="number"
              value={factors.currentAge}
              onChange={(e) => update("currentAge", e.target.value)}
              placeholder="e.g. 30"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
            <select value={factors.gender} onChange={(e) => update("gender", e.target.value)} className={selectClass}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Smoker</label>
            <select value={factors.smoker} onChange={(e) => update("smoker", e.target.value)} className={selectClass}>
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Exercise Frequency</label>
            <select value={factors.exercise} onChange={(e) => update("exercise", e.target.value)} className={selectClass}>
              <option value="none">None</option>
              <option value="occasional">Occasional</option>
              <option value="regular">Regular</option>
              <option value="daily">Daily</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Diet Quality</label>
            <select value={factors.diet} onChange={(e) => update("diet", e.target.value)} className={selectClass}>
              <option value="poor">Poor</option>
              <option value="average">Average</option>
              <option value="good">Good</option>
              <option value="excellent">Excellent</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Alcohol Consumption</label>
            <select value={factors.alcohol} onChange={(e) => update("alcohol", e.target.value)} className={selectClass}>
              <option value="none">None</option>
              <option value="moderate">Moderate</option>
              <option value="heavy">Heavy</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">BMI Category</label>
            <select value={factors.bmi} onChange={(e) => update("bmi", e.target.value)} className={selectClass}>
              <option value="underweight">Underweight</option>
              <option value="normal">Normal</option>
              <option value="overweight">Overweight</option>
              <option value="obese">Obese</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Family History of Longevity</label>
            <select value={factors.familyHistory} onChange={(e) => update("familyHistory", e.target.value)} className={selectClass}>
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Chronic Stress Level</label>
            <select value={factors.stress} onChange={(e) => update("stress", e.target.value)} className={selectClass}>
              <option value="high">High</option>
              <option value="moderate">Moderate</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={calculate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Calculate
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {calculated && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Results</h2>
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4 text-center dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Lifespan</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{estimatedLifespan} years</p>
            </div>
            {yearsRemaining !== null && (
              <div className="rounded-lg bg-gray-50 p-4 text-center dark:bg-gray-800">
                <p className="text-sm text-gray-500 dark:text-gray-400">Years Remaining</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{yearsRemaining} years</p>
              </div>
            )}
            <div className="rounded-lg bg-gray-50 p-4 text-center dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Adjustment</p>
              <p className={`text-3xl font-bold ${totalAdjustment >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                {totalAdjustment >= 0 ? "+" : ""}{totalAdjustment} years
              </p>
            </div>
          </div>

          <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-gray-100">Factor Breakdown</h3>
          <div className="space-y-2">
            {breakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-2 dark:bg-gray-800">
                <div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.label}</span>
                  <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">({item.value})</span>
                </div>
                <span className={`text-sm font-semibold ${item.impact > 0 ? "text-green-600 dark:text-green-400" : item.impact < 0 ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}`}>
                  {item.impact > 0 ? "+" : ""}{item.impact} years
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your current age in the age field.</li>
          <li>Select your gender and lifestyle factors from the dropdown menus.</li>
          <li>Click &ldquo;Calculate&rdquo; to see your estimated life expectancy.</li>
          <li>Review the factor breakdown to see how each choice affects your estimate.</li>
          <li>Adjust factors to see how lifestyle changes could impact your results.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Life Expectancy Calculator provides a fun, simplified estimate of your potential lifespan based on common lifestyle factors.
          Starting from the US average of {BASE} years, it adjusts based on factors like exercise, diet, smoking, and stress levels.
          This tool is purely for entertainment and educational purposes. Real life expectancy depends on countless genetic,
          environmental, and medical factors that cannot be captured in a simple calculator.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is this medically accurate?</h3>
            <p className="text-gray-700 dark:text-gray-300">No. This is a simplified estimation for entertainment only. Consult healthcare professionals for actual health assessments.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the base life expectancy used?</h3>
            <p className="text-gray-700 dark:text-gray-300">The calculator uses {BASE} years as the baseline, which is approximately the US average life expectancy.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How are the adjustments calculated?</h3>
            <p className="text-gray-700 dark:text-gray-300">Each factor adds or subtracts years from the base. For example, being a smoker subtracts 10 years, while daily exercise adds 5 years.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I improve my results?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, try adjusting the factors to see how positive lifestyle changes could theoretically improve your estimated lifespan.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is smoking such a large negative factor?</h3>
            <p className="text-gray-700 dark:text-gray-300">Smoking is one of the leading preventable causes of death and has been shown in numerous studies to significantly reduce life expectancy, which is why it carries a -10 year adjustment.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
