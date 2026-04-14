"use client";

import { useState, useMemo } from "react";

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");

  const results = useMemo(() => {
    let totalInches: number;
    if (heightUnit === "cm") {
      const cm = parseFloat(heightCm);
      if (!cm || cm <= 0) return null;
      totalInches = cm / 2.54;
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inc = parseFloat(heightIn) || 0;
      totalInches = ft * 12 + inc;
    }

    if (totalInches < 58) return null; // minimum ~4'10"

    const inchesOver5ft = totalInches - 60;

    let hamwi: number;
    let devine: number;
    let robinson: number;
    let miller: number;

    if (gender === "male") {
      hamwi = 48 + 2.7 * inchesOver5ft;
      devine = 50 + 2.3 * (totalInches - 60);
      robinson = 52 + 1.9 * (totalInches - 60);
      miller = 56.2 + 1.41 * (totalInches - 60);
    } else {
      hamwi = 45.5 + 2.2 * inchesOver5ft;
      devine = 45.5 + 2.3 * (totalInches - 60);
      robinson = 49 + 1.7 * (totalInches - 60);
      miller = 53.1 + 1.36 * (totalInches - 60);
    }

    const all = [hamwi, devine, robinson, miller];
    const min = Math.min(...all);
    const max = Math.max(...all);
    const avg = all.reduce((a, b) => a + b, 0) / all.length;

    return {
      hamwi: hamwi.toFixed(1),
      devine: devine.toFixed(1),
      robinson: robinson.toFixed(1),
      miller: miller.toFixed(1),
      min: min.toFixed(1),
      max: max.toFixed(1),
      avg: avg.toFixed(1),
      hamwiLbs: (hamwi * 2.20462).toFixed(1),
      devineLbs: (devine * 2.20462).toFixed(1),
      robinsonLbs: (robinson * 2.20462).toFixed(1),
      millerLbs: (miller * 2.20462).toFixed(1),
      minLbs: (min * 2.20462).toFixed(1),
      maxLbs: (max * 2.20462).toFixed(1),
      avgLbs: (avg * 2.20462).toFixed(1),
    };
  }, [gender, heightUnit, heightCm, heightFt, heightIn]);

  const reset = () => {
    setGender("male");
    setHeightUnit("cm");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Ideal Weight (${gender})\nHamwi: ${results.hamwi} kg (${results.hamwiLbs} lbs)\nDevine: ${results.devine} kg (${results.devineLbs} lbs)\nRobinson: ${results.robinson} kg (${results.robinsonLbs} lbs)\nMiller: ${results.miller} kg (${results.millerLbs} lbs)\nRange: ${results.min}–${results.max} kg\nAverage: ${results.avg} kg`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Gender */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as "male" | "female")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          {/* Height Unit */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Height Unit</label>
            <select
              value={heightUnit}
              onChange={(e) => setHeightUnit(e.target.value as "cm" | "ft")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="cm">Centimeters</option>
              <option value="ft">Feet + Inches</option>
            </select>
          </div>

          {/* Height Input */}
          {heightUnit === "cm" ? (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Height (cm)</label>
              <input
                type="number"
                inputMode="decimal"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="170"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          ) : (
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Feet</label>
                <input
                  type="number"
                  inputMode="numeric"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  placeholder="5"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
              <div className="flex-1">
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Inches</label>
                <input
                  type="number"
                  inputMode="numeric"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  placeholder="10"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Average Ideal Weight</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.avg} kg</p>
              <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">{results.avgLbs} lbs</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Range: {results.min}&ndash;{results.max} kg ({results.minLbs}&ndash;{results.maxLbs} lbs)</p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Hamwi</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.hamwi} kg</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.hamwiLbs} lbs</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Devine</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.devine} kg</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.devineLbs} lbs</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Robinson</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.robinson} kg</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.robinsonLbs} lbs</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Miller</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.miller} kg</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.millerLbs} lbs</p>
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
          <li>Select your gender (male or female).</li>
          <li>Choose your preferred height unit: centimeters or feet and inches.</li>
          <li>Enter your height. You must be at least 4&apos;10&quot; (147 cm) for accurate results.</li>
          <li>View your ideal weight from four established medical formulas, along with the range and average.</li>
          <li>Click Copy Result to save the values to your clipboard.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator estimates ideal body weight using four well-known medical formulas: Hamwi (1964), Devine (1974), Robinson (1983), and Miller (1983). Each formula uses height in inches above 5 feet as the primary variable, with gender-specific base weights and increments.
          </p>
          <p>
            The Hamwi formula for males is 48 kg + 2.7 kg for each inch over 5 feet, and for females is 45.5 kg + 2.2 kg per inch over 5 feet. The Devine formula uses 50 + 2.3 &times; (height in inches &minus; 60) for males and 45.5 + 2.3 &times; (height in inches &minus; 60) for females.
          </p>
          <p>
            Because no single formula is universally accepted, this tool shows all four results along with the range and average. The average across formulas provides a reasonable middle-ground estimate, while the range gives a realistic window for a healthy weight at your height.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which ideal weight formula is the most accurate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No single formula is definitively the most accurate. The Devine formula is widely used in clinical pharmacology for drug dosing. The Robinson and Miller formulas were developed as improvements. Using the average of all four provides the most balanced estimate.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do these formulas account for muscle mass?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No. These formulas are based solely on height and gender. A muscular person may weigh significantly more than the calculated ideal weight while being perfectly healthy. Body composition matters more than weight alone.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why do the results vary between formulas?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Each formula was developed using different study populations and methodologies at different times. The variations reflect inherent uncertainty in defining a single &quot;ideal&quot; weight. The range they produce is generally more useful than any single number.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are these formulas valid for all heights?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              These formulas were designed for adults at or above 5 feet (152 cm) tall. They may produce inaccurate results for very short or very tall individuals. For people under 5 feet, BMI-based assessments may be more appropriate.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I use ideal weight to set my goal weight?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              These formulas provide a general reference point, not a personal target. Your optimal weight depends on many factors including age, bone structure, muscle mass, and overall health. Consult a healthcare professional for personalized weight goals.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides general estimates based on established formulas. Ideal weight varies by individual based on body composition, age, bone density, and health conditions. These results are not medical advice. Consult a healthcare professional for personalized weight management guidance.
      </div>
    </div>
  );
}
