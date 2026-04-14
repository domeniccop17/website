"use client";

import { useState, useMemo } from "react";

export default function BmiCalculator() {
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ftin">("cm");

  const results = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || w <= 0) return null;

    let hCm: number;
    if (heightUnit === "cm") {
      hCm = parseFloat(heightCm);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inc = parseFloat(heightIn) || 0;
      hCm = (ft * 12 + inc) * 2.54;
    }
    if (!hCm || hCm <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;
    const heightM = hCm / 100;
    const bmi = weightKg / (heightM * heightM);

    let category: string;
    let color: string;
    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-yellow-500";
    } else if (bmi < 25) {
      category = "Normal weight";
      color = "text-green-500";
    } else if (bmi < 30) {
      category = "Overweight";
      color = "text-orange-500";
    } else {
      category = "Obese";
      color = "text-red-500";
    }

    // Scale position (15-40 range mapped to 0-100%)
    const scalePos = Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100));

    return { bmi: bmi.toFixed(1), category, color, scalePos };
  }, [weight, weightUnit, heightCm, heightFt, heightIn, heightUnit]);

  const reset = () => {
    setWeight("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
  };

  const copyResult = () => {
    if (!results) return;
    navigator.clipboard.writeText(`BMI: ${results.bmi} (${results.category})`);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Weight */}
          <div>
            <label htmlFor="bmi-weight" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Weight
            </label>
            <div className="flex gap-2">
              <input
                id="bmi-weight"
                type="number"
                inputMode="decimal"
                aria-label="Weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={weightUnit === "kg" ? "70" : "154"}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <select
                aria-label="Weight unit"
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value as "kg" | "lbs")}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>

          {/* Height */}
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Height</label>
              <select
                aria-label="Height unit"
                value={heightUnit}
                onChange={(e) => setHeightUnit(e.target.value as "cm" | "ftin")}
                className="rounded border border-gray-300 bg-white px-2 py-1 text-xs text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
              >
                <option value="cm">cm</option>
                <option value="ftin">ft &amp; in</option>
              </select>
            </div>
            {heightUnit === "cm" ? (
              <input
                id="bmi-height-cm"
                type="number"
                inputMode="decimal"
                aria-label="Height in centimeters"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="175"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            ) : (
              <div className="flex gap-2">
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Height feet"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  placeholder="5"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
                <span className="flex items-center text-sm text-gray-500">ft</span>
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Height inches"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  placeholder="9"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
                <span className="flex items-center text-sm text-gray-500">in</span>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Your BMI</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.bmi}</p>
              <p className={`mt-1 text-lg font-semibold ${results.color}`}>{results.category}</p>
            </div>

            {/* Visual BMI scale */}
            <div className="mt-4">
              <div className="relative h-4 w-full overflow-hidden rounded-full">
                <div className="absolute inset-0 flex">
                  <div className="h-full bg-yellow-400" style={{ width: "14%" }} />
                  <div className="h-full bg-green-400" style={{ width: "26%" }} />
                  <div className="h-full bg-orange-400" style={{ width: "20%" }} />
                  <div className="h-full bg-red-400" style={{ width: "40%" }} />
                </div>
              </div>
              <div className="relative mt-1" style={{ paddingLeft: `calc(${results.scalePos}% - 4px)` }}>
                <div className="h-3 w-2 rounded-sm bg-gray-900 dark:bg-white" />
              </div>
              <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40</span>
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
          {results && (
            <button onClick={copyResult} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
              Copy Result
            </button>
          )}
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Select your preferred weight unit (kg or lbs) and enter your weight.</li>
          <li>Choose your height format (cm or feet &amp; inches) and enter your height.</li>
          <li>Your BMI result and WHO category appear instantly as you type.</li>
          <li>Use the color-coded scale bar to see where your BMI falls visually.</li>
          <li>Click &quot;Copy Result&quot; to save your BMI value and category to the clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Body Mass Index (BMI) is calculated using the formula BMI&nbsp;=&nbsp;weight(kg)&nbsp;/&nbsp;height(m)&sup2;. It is the most widely used screening tool for categorizing weight status in adults.
          </p>
          <p>
            The World Health Organization (WHO) defines four primary categories: Underweight (below&nbsp;18.5), Normal weight (18.5&ndash;24.9), Overweight (25&ndash;29.9), and Obese (30 and above). These thresholds are based on epidemiological data linking BMI ranges to health risk.
          </p>
          <p>
            BMI was originally devised by Belgian mathematician Adolphe Quetelet in the 1830s as a population-level statistic. It does not directly measure body fat, muscle mass, or fat distribution, so it should be interpreted alongside other assessments.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is BMI accurate for athletes?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No. BMI does not distinguish between muscle and fat mass. Athletes and highly muscular individuals often register as &quot;overweight&quot; or &quot;obese&quot; by BMI despite having low body fat percentages. For these populations, body fat percentage or DEXA scans provide more accurate assessments.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is a healthy BMI?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              According to the WHO, a BMI between 18.5 and 24.9 is considered normal weight and is generally associated with the lowest health risk for most adults. However, optimal BMI can vary by individual factors including age, sex, and ethnicity.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does BMI differ by age?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For adults 20 and older, the same BMI thresholds apply regardless of age. For children and teens (ages 2&ndash;19), BMI is expressed as a percentile relative to age and sex using CDC growth charts, because body composition changes significantly during development.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Who created BMI?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              BMI was created by Belgian astronomer and mathematician Adolphe Quetelet in the 1830s. He developed it as a simple way to quantify the degree of obesity in the general population to help allocate resources. The term &quot;Body Mass Index&quot; was coined much later, in 1972, by physiologist Ancel Keys.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use BMI alone to assess my health?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No. BMI is a screening tool, not a diagnostic one. It does not account for muscle mass, bone density, fat distribution, or overall fitness. A healthcare provider may also measure waist circumference, body fat percentage, blood pressure, and blood markers for a complete health picture.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This tool is for informational and educational purposes only and does not constitute medical advice. BMI is a screening metric, not a diagnostic tool. Consult a qualified healthcare professional for personal health assessments and decisions.
      </div>
    </div>
  );
}
