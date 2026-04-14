"use client";

import { useState, useMemo } from "react";

export default function BodyFatCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [waist, setWaist] = useState("");
  const [neck, setNeck] = useState("");
  const [hip, setHip] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");

  const results = useMemo(() => {
    const w = parseFloat(waist);
    const n = parseFloat(neck);
    const h = parseFloat(height);
    const hp = parseFloat(hip);
    const wt = parseFloat(weight);

    if (!w || w <= 0 || !n || n <= 0 || !h || h <= 0) return null;
    if (gender === "female" && (!hp || hp <= 0)) return null;

    // Convert to cm if in inches
    const waistCm = unit === "cm" ? w : w * 2.54;
    const neckCm = unit === "cm" ? n : n * 2.54;
    const heightCm = unit === "cm" ? h : h * 2.54;
    const hipCm = unit === "cm" ? hp : (hp || 0) * 2.54;

    let bf: number;
    if (gender === "male") {
      const diff = waistCm - neckCm;
      if (diff <= 0) return null;
      bf = 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm)) - 450;
    } else {
      const sum = waistCm + hipCm - neckCm;
      if (sum <= 0) return null;
      bf = 495 / (1.29579 - 0.35004 * Math.log10(sum) + 0.221 * Math.log10(heightCm)) - 450;
    }

    if (bf < 0 || bf > 70 || isNaN(bf)) return null;

    const weightKg = wt && wt > 0 ? (weightUnit === "kg" ? wt : wt * 0.453592) : null;
    const fatMass = weightKg ? weightKg * (bf / 100) : null;
    const leanMass = weightKg && fatMass ? weightKg - fatMass : null;

    // Category
    let category: string;
    let color: string;
    if (gender === "male") {
      if (bf < 6) { category = "Essential fat"; color = "text-red-500"; }
      else if (bf < 14) { category = "Athletes"; color = "text-blue-500"; }
      else if (bf < 18) { category = "Fitness"; color = "text-green-500"; }
      else if (bf < 25) { category = "Average"; color = "text-yellow-500"; }
      else { category = "Obese"; color = "text-red-600"; }
    } else {
      if (bf < 14) { category = "Essential fat"; color = "text-red-500"; }
      else if (bf < 21) { category = "Athletes"; color = "text-blue-500"; }
      else if (bf < 25) { category = "Fitness"; color = "text-green-500"; }
      else if (bf < 32) { category = "Average"; color = "text-yellow-500"; }
      else { category = "Obese"; color = "text-red-600"; }
    }

    return {
      bf: bf.toFixed(1),
      fatMass: fatMass ? fatMass.toFixed(1) : null,
      leanMass: leanMass ? leanMass.toFixed(1) : null,
      category,
      color,
    };
  }, [gender, waist, neck, hip, height, unit, weight, weightUnit]);

  const reset = () => {
    setWaist("");
    setNeck("");
    setHip("");
    setHeight("");
    setWeight("");
  };

  const copyResult = () => {
    if (!results) return;
    let text = `Body Fat: ${results.bf}% (${results.category})`;
    if (results.fatMass) text += `\nFat Mass: ${results.fatMass} kg`;
    if (results.leanMass) text += `\nLean Mass: ${results.leanMass} kg`;
    navigator.clipboard.writeText(text);
  };

  const categoryTable = gender === "male"
    ? [
        { label: "Essential fat", range: "2-5%" },
        { label: "Athletes", range: "6-13%" },
        { label: "Fitness", range: "14-17%" },
        { label: "Average", range: "18-24%" },
        { label: "Obese", range: "25%+" },
      ]
    : [
        { label: "Essential fat", range: "10-13%" },
        { label: "Athletes", range: "14-20%" },
        { label: "Fitness", range: "21-24%" },
        { label: "Average", range: "25-31%" },
        { label: "Obese", range: "32%+" },
      ];

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Gender and Unit toggles */}
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
            <div className="flex gap-2">
              <button
                onClick={() => setGender("male")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${gender === "male" ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300" : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                Male
              </button>
              <button
                onClick={() => setGender("female")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${gender === "female" ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300" : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                Female
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Measurement Unit</label>
            <div className="flex gap-2">
              <button
                onClick={() => setUnit("cm")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${unit === "cm" ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300" : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                cm
              </button>
              <button
                onClick={() => setUnit("in")}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${unit === "in" ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300" : "border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"}`}
              >
                inches
              </button>
            </div>
          </div>
        </div>

        {/* Measurements */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bf-waist" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Waist Circumference ({unit})
            </label>
            <input
              id="bf-waist"
              type="number"
              inputMode="decimal"
              aria-label={`Waist circumference in ${unit}`}
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              placeholder={unit === "cm" ? "85" : "33.5"}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="bf-neck" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Neck Circumference ({unit})
            </label>
            <input
              id="bf-neck"
              type="number"
              inputMode="decimal"
              aria-label={`Neck circumference in ${unit}`}
              value={neck}
              onChange={(e) => setNeck(e.target.value)}
              placeholder={unit === "cm" ? "38" : "15"}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="bf-height" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Height ({unit})
            </label>
            <input
              id="bf-height"
              type="number"
              inputMode="decimal"
              aria-label={`Height in ${unit}`}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === "cm" ? "175" : "69"}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          {gender === "female" && (
            <div>
              <label htmlFor="bf-hip" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Hip Circumference ({unit})
              </label>
              <input
                id="bf-hip"
                type="number"
                inputMode="decimal"
                aria-label={`Hip circumference in ${unit}`}
                value={hip}
                onChange={(e) => setHip(e.target.value)}
                placeholder={unit === "cm" ? "95" : "37.5"}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          )}
        </div>

        {/* Optional weight for fat/lean mass */}
        <div className="mt-4">
          <label htmlFor="bf-weight" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Body Weight (optional, for fat/lean mass)
          </label>
          <div className="flex gap-2">
            <input
              id="bf-weight"
              type="number"
              inputMode="decimal"
              aria-label="Body weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={weightUnit === "kg" ? "75" : "165"}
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

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Body Fat Percentage</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.bf}%</p>
              <p className={`mt-1 text-lg font-semibold ${results.color}`}>{results.category}</p>
            </div>

            {(results.fatMass || results.leanMass) && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {results.fatMass && (
                  <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Fat Mass</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.fatMass} kg</p>
                  </div>
                )}
                {results.leanMass && (
                  <div className="text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Lean Mass</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.leanMass} kg</p>
                  </div>
                )}
              </div>
            )}

            {/* Category table */}
            <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
              <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                Body Fat Categories ({gender === "male" ? "Men" : "Women"})
              </h3>
              <div className="space-y-1">
                {categoryTable.map((cat) => (
                  <div
                    key={cat.label}
                    className={`flex justify-between rounded px-3 py-1.5 text-sm ${results.category === cat.label ? "bg-primary-50 font-medium text-primary-700 dark:bg-primary-950 dark:text-primary-300" : "text-gray-700 dark:text-gray-300"}`}
                  >
                    <span>{cat.label}</span>
                    <span>{cat.range}</span>
                  </div>
                ))}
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
          <li>Select your gender, as the formula differs for men and women.</li>
          <li>Choose your measurement unit (centimeters or inches).</li>
          <li>Measure your waist at the narrowest point (men: at navel level), neck at the narrowest point below the Adam&apos;s apple, and height. Women also need hip measurement at the widest point.</li>
          <li>Optionally enter your body weight to see fat mass and lean mass in kilograms.</li>
          <li>Your body fat percentage, category, and body composition appear in real time.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator uses the U.S. Navy body fat estimation method, developed by Hodgdon and Beckett at the Naval Health Research Center. It uses simple circumference measurements to estimate body density, from which body fat percentage is derived.
          </p>
          <p>
            For men, the formula is: BF% = 495 / (1.0324 &minus; 0.19077 &times; log10(waist &minus; neck) + 0.15456 &times; log10(height)) &minus; 450. For women: BF% = 495 / (1.29579 &minus; 0.35004 &times; log10(waist + hip &minus; neck) + 0.22100 &times; log10(height)) &minus; 450. All measurements are in centimeters.
          </p>
          <p>
            The method has been validated against hydrostatic weighing and has an accuracy of approximately &plusmn;3&ndash;4% body fat. While not as precise as DEXA scans, it provides a reliable and accessible estimate that requires only a measuring tape.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is the US Navy method?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The US Navy method is accurate to within about 3&ndash;4% of body fat compared to hydrostatic (underwater) weighing. It is most accurate for people with average body compositions and may be less precise for very lean or very obese individuals.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Where exactly should I measure my waist?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For the US Navy method, men should measure the waist horizontally at the navel (belly button) level. Women should measure at the narrowest point of the waist, typically between the bottom of the rib cage and the top of the hip bone. Keep the tape snug but not compressing the skin.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do women need a hip measurement but men do not?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Women typically carry more body fat around the hips and thighs. The US Navy formula accounts for this sex-based difference in fat distribution by including hip circumference for women, which improves the accuracy of the estimate for female body compositions.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is &quot;essential fat&quot;?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Essential fat is the minimum amount of body fat needed for basic physical and physiological health. It cushions organs, enables hormone production, and supports nervous system function. For men, essential fat is about 2&ndash;5%; for women, it is 10&ndash;13% due to additional fat required for reproductive functions.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is this method better than BMI?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes, for assessing body composition. BMI only uses height and weight, so it cannot distinguish between muscle and fat. The US Navy method uses circumference ratios that correlate more closely with actual body fat. However, for the most accurate assessment, methods like DEXA or hydrostatic weighing are recommended.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How often should I measure my body fat?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Measuring every 2&ndash;4 weeks is sufficient to track trends. Measure at the same time of day (ideally morning) and under similar conditions for consistency. Day-to-day fluctuations in hydration and food intake can cause small variations in circumference measurements.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This tool provides estimates based on the US Navy circumference method and is not a substitute for clinical body composition analysis. Results may vary based on measurement accuracy and individual body type. Consult a healthcare professional for precise body composition assessment.
      </div>
    </div>
  );
}
