"use client";

import { useState, useMemo } from "react";

const ACTIVITY_LEVELS = [
  { label: "Sedentary (office job, little exercise)", value: 1.2 },
  { label: "Lightly active (light exercise 1-3 days/week)", value: 1.375 },
  { label: "Moderately active (moderate exercise 3-5 days/week)", value: 1.55 },
  { label: "Very active (hard exercise 6-7 days/week)", value: 1.725 },
  { label: "Extra active (very hard exercise, physical job)", value: 1.9 },
];

export default function CalorieCalculator() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ftin">("cm");
  const [activityLevel, setActivityLevel] = useState(1.55);

  const results = useMemo(() => {
    const a = parseFloat(age);
    const w = parseFloat(weight);
    if (!a || a <= 0 || !w || w <= 0) return null;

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

    // Mifflin-St Jeor equation
    let bmr: number;
    if (gender === "male") {
      bmr = 10 * weightKg + 6.25 * hCm - 5 * a + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * hCm - 5 * a - 161;
    }

    const tdee = bmr * activityLevel;

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      maintenance: Math.round(tdee),
      mildLoss: Math.round(tdee - 250),
      weightLoss: Math.round(tdee - 500),
      extremeLoss: Math.round(tdee - 1000),
      mildGain: Math.round(tdee + 250),
      weightGain: Math.round(tdee + 500),
    };
  }, [age, gender, weight, weightUnit, heightCm, heightFt, heightIn, heightUnit, activityLevel]);

  const reset = () => {
    setAge("");
    setWeight("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
    setGender("male");
    setWeightUnit("kg");
    setHeightUnit("cm");
    setActivityLevel(1.55);
  };

  const copyResult = () => {
    if (!results) return;
    const text = `BMR: ${results.bmr} cal/day\nTDEE: ${results.tdee} cal/day\nMaintenance: ${results.maintenance} cal\nMild weight loss: ${results.mildLoss} cal\nWeight loss: ${results.weightLoss} cal\nExtreme weight loss: ${results.extremeLoss} cal\nMild weight gain: ${results.mildGain} cal\nWeight gain: ${results.weightGain} cal`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Age */}
          <div>
            <label htmlFor="cal-age" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
            <input
              id="cal-age"
              type="number"
              inputMode="numeric"
              aria-label="Age in years"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="25"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Gender */}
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

          {/* Weight */}
          <div>
            <label htmlFor="cal-weight" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Weight</label>
            <div className="flex gap-2">
              <input
                id="cal-weight"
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

        {/* Activity Level */}
        <div className="mt-4">
          <label htmlFor="cal-activity" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Activity Level</label>
          <select
            id="cal-activity"
            aria-label="Activity level"
            value={activityLevel}
            onChange={(e) => setActivityLevel(parseFloat(e.target.value))}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          >
            {ACTIVITY_LEVELS.map((level) => (
              <option key={level.value} value={level.value}>{level.label}</option>
            ))}
          </select>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Basal Metabolic Rate (BMR)</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.bmr.toLocaleString()}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">calories/day</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Daily Energy Expenditure</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.tdee.toLocaleString()}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">calories/day</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
              <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-gray-100">Daily Calorie Targets</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg bg-red-50 px-3 py-2 dark:bg-red-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Extreme weight loss (-1000 cal/day)</span>
                  <span className="font-semibold text-red-600 dark:text-red-400">{results.extremeLoss.toLocaleString()} cal</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2 dark:bg-orange-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Weight loss (-500 cal/day)</span>
                  <span className="font-semibold text-orange-600 dark:text-orange-400">{results.weightLoss.toLocaleString()} cal</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-yellow-50 px-3 py-2 dark:bg-yellow-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Mild weight loss (-250 cal/day)</span>
                  <span className="font-semibold text-yellow-600 dark:text-yellow-400">{results.mildLoss.toLocaleString()} cal</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 dark:bg-green-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Maintenance</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">{results.maintenance.toLocaleString()} cal</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-blue-50 px-3 py-2 dark:bg-blue-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Mild weight gain (+250 cal/day)</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{results.mildGain.toLocaleString()} cal</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-indigo-50 px-3 py-2 dark:bg-indigo-950/30">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Weight gain (+500 cal/day)</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">{results.weightGain.toLocaleString()} cal</span>
                </div>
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
          <li>Enter your age in years.</li>
          <li>Select your biological sex (male or female), as BMR formulas differ by sex.</li>
          <li>Enter your weight and height using your preferred units.</li>
          <li>Choose the activity level that best matches your typical week.</li>
          <li>Review your BMR, TDEE, and the calorie targets for different goals instantly.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator uses the Mifflin-St Jeor equation, published in 1990, which is considered the most accurate predictive equation for estimating Basal Metabolic Rate (BMR) in most adults. The American Dietetic Association recommends it as the standard for BMR estimation.
          </p>
          <p>
            The formulas are: Male BMR = (10 &times; weight in kg) + (6.25 &times; height in cm) &minus; (5 &times; age in years) + 5. Female BMR = (10 &times; weight in kg) + (6.25 &times; height in cm) &minus; (5 &times; age in years) &minus; 161.
          </p>
          <p>
            BMR is then multiplied by an activity factor (1.2 to 1.9) to estimate Total Daily Energy Expenditure (TDEE). Weight loss of 0.5 kg (about 1 lb) per week requires a deficit of roughly 500 calories per day, based on the approximation that 1 lb of body fat stores about 3,500 calories.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the difference between BMR and TDEE?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              BMR (Basal Metabolic Rate) is the number of calories your body burns at complete rest just to maintain vital functions like breathing and circulation. TDEE (Total Daily Energy Expenditure) adds your physical activity on top of BMR, giving you the total calories you burn each day.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How accurate is the Mifflin-St Jeor equation?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Studies show it predicts BMR within 10% of measured values for about 82% of people. It is more accurate than the older Harris-Benedict equation for most populations, though individual variation exists due to genetics, body composition, and metabolic health.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is a 1,000-calorie deficit safe?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              A deficit of 1,000 calories per day (targeting about 1 kg or 2 lbs of loss per week) is generally considered the upper safe limit for most adults. Larger deficits can lead to muscle loss, nutritional deficiencies, and metabolic slowdown. Consult a healthcare provider before starting an aggressive deficit.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which activity level should I choose?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Most people overestimate their activity level. If you have a desk job and exercise 3 times per week, &quot;Lightly active&quot; is usually more accurate than &quot;Moderately active.&quot; Choose the level that reflects your entire week, not just your best days.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does gender affect calorie needs?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              On average, males have more lean muscle mass and less body fat than females at the same weight, which means their bodies burn more energy at rest. The Mifflin-St Jeor equation accounts for this with a +5 constant for males and &minus;161 for females.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do calorie needs change with age?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. BMR decreases by roughly 1&ndash;2% per decade after age 20, primarily due to loss of lean muscle mass. This is why the formula subtracts 5 calories for each year of age. Maintaining strength training can slow this decline.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides estimates based on population-level formulas and is not a substitute for professional dietary advice. Individual calorie needs vary based on health conditions, medications, and metabolic factors. Consult a registered dietitian or physician before making significant changes to your diet.
      </div>
    </div>
  );
}
