"use client";

import { useState, useMemo } from "react";

const DIET_TYPES = [
  { label: "Balanced", value: "balanced", protein: 0.3, carbs: 0.4, fat: 0.3 },
  { label: "Low-Carb", value: "low-carb", protein: 0.4, carbs: 0.25, fat: 0.35 },
  { label: "High-Protein", value: "high-protein", protein: 0.4, carbs: 0.35, fat: 0.25 },
  { label: "Keto", value: "keto", protein: 0.25, carbs: 0.05, fat: 0.7 },
];

const GOALS = [
  { label: "Lose Fat", value: "lose", multiplier: -500 },
  { label: "Maintain Weight", value: "maintain", multiplier: 0 },
  { label: "Build Muscle", value: "build", multiplier: 400 },
];

const ACTIVITY_LEVELS = [
  { label: "Sedentary (little or no exercise)", value: 1.2 },
  { label: "Lightly active (1-3 days/week)", value: 1.375 },
  { label: "Moderately active (3-5 days/week)", value: 1.55 },
  { label: "Very active (6-7 days/week)", value: 1.725 },
  { label: "Extra active (athlete/physical job)", value: 1.9 },
];

export default function MacroCalculator() {
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [goal, setGoal] = useState("maintain");
  const [activity, setActivity] = useState(1.55);
  const [dietType, setDietType] = useState("balanced");
  const [manualCalories, setManualCalories] = useState("");
  const [useManual, setUseManual] = useState(false);

  const results = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || w <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;

    // Estimate base calories from weight and activity
    // Using a simplified approach: ~24 cal/kg for maintenance × activity factor
    const baseCal = weightKg * 24 * (activity / 1.55); // normalize around moderate
    const goalObj = GOALS.find((g) => g.value === goal);
    const autoCalories = Math.round(baseCal + (goalObj?.multiplier ?? 0));

    const totalCal = useManual && parseFloat(manualCalories) > 0 ? parseFloat(manualCalories) : autoCalories;

    const diet = DIET_TYPES.find((d) => d.value === dietType) || DIET_TYPES[0];

    const proteinCal = totalCal * diet.protein;
    const carbsCal = totalCal * diet.carbs;
    const fatCal = totalCal * diet.fat;

    const proteinG = proteinCal / 4;
    const carbsG = carbsCal / 4;
    const fatG = fatCal / 9;

    // Protein per kg
    const proteinPerKg = proteinG / weightKg;

    return {
      totalCal: Math.round(totalCal),
      autoCalories: Math.round(autoCalories),
      proteinG: Math.round(proteinG),
      carbsG: Math.round(carbsG),
      fatG: Math.round(fatG),
      proteinCal: Math.round(proteinCal),
      carbsCal: Math.round(carbsCal),
      fatCal: Math.round(fatCal),
      proteinPerKg: proteinPerKg.toFixed(1),
      diet,
    };
  }, [weight, weightUnit, goal, activity, dietType, manualCalories, useManual]);

  const reset = () => {
    setWeight("");
    setWeightUnit("kg");
    setGoal("maintain");
    setActivity(1.55);
    setDietType("balanced");
    setManualCalories("");
    setUseManual(false);
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Daily Calories: ${results.totalCal} cal\nProtein: ${results.proteinG}g (${results.proteinCal} cal)\nCarbs: ${results.carbsG}g (${results.carbsCal} cal)\nFat: ${results.fatG}g (${results.fatCal} cal)`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Weight */}
          <div>
            <label htmlFor="macro-weight" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Body Weight</label>
            <div className="flex gap-2">
              <input
                id="macro-weight"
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

          {/* Goal */}
          <div>
            <label htmlFor="macro-goal" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Goal</label>
            <select
              id="macro-goal"
              aria-label="Fitness goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {GOALS.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
          </div>

          {/* Activity Level */}
          <div>
            <label htmlFor="macro-activity" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Activity Level</label>
            <select
              id="macro-activity"
              aria-label="Activity level"
              value={activity}
              onChange={(e) => setActivity(parseFloat(e.target.value))}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {ACTIVITY_LEVELS.map((level) => (
                <option key={level.value} value={level.value}>{level.label}</option>
              ))}
            </select>
          </div>

          {/* Diet Type */}
          <div>
            <label htmlFor="macro-diet" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Diet Type</label>
            <select
              id="macro-diet"
              aria-label="Diet type"
              value={dietType}
              onChange={(e) => setDietType(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {DIET_TYPES.map((d) => (
                <option key={d.value} value={d.value}>{d.label} ({Math.round(d.protein * 100)}P / {Math.round(d.carbs * 100)}C / {Math.round(d.fat * 100)}F)</option>
              ))}
            </select>
          </div>
        </div>

        {/* Manual calorie override */}
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <input
              id="macro-manual-toggle"
              type="checkbox"
              checked={useManual}
              onChange={(e) => setUseManual(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="macro-manual-toggle" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Override with custom calorie target
            </label>
          </div>
          {useManual && (
            <input
              type="number"
              inputMode="numeric"
              aria-label="Custom calorie target"
              value={manualCalories}
              onChange={(e) => setManualCalories(e.target.value)}
              placeholder="e.g. 2000"
              className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 sm:w-48"
            />
          )}
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Daily Calorie Target</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.totalCal.toLocaleString()} cal</p>
              {!useManual && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Auto-calculated from weight, goal, and activity</p>
              )}
            </div>

            {/* Macro bars */}
            <div className="mt-5 space-y-4">
              {/* Protein */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Protein</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{results.proteinG}g &middot; {results.proteinCal} cal &middot; {Math.round(results.diet.protein * 100)}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-blue-500" style={{ width: `${results.diet.protein * 100}%` }} />
                </div>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{results.proteinPerKg} g/kg body weight</p>
              </div>

              {/* Carbs */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Carbohydrates</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{results.carbsG}g &middot; {results.carbsCal} cal &middot; {Math.round(results.diet.carbs * 100)}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${results.diet.carbs * 100}%` }} />
                </div>
              </div>

              {/* Fat */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Fat</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{results.fatG}g &middot; {results.fatCal} cal &middot; {Math.round(results.diet.fat * 100)}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-rose-500" style={{ width: `${results.diet.fat * 100}%` }} />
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
          <li>Enter your body weight in kilograms or pounds.</li>
          <li>Select your fitness goal: lose fat, maintain weight, or build muscle.</li>
          <li>Choose your activity level to get an accurate calorie estimate.</li>
          <li>Pick a diet type to determine your protein, carb, and fat split. Optionally, check the manual override box to enter a custom calorie target.</li>
          <li>Review your daily macro targets in grams and calories, shown with visual progress bars.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Macronutrients are the three main nutrients that provide energy: protein (4 calories per gram), carbohydrates (4 calories per gram), and fat (9 calories per gram). The ratio of these macros affects body composition, energy levels, and training performance.
          </p>
          <p>
            This calculator estimates daily calorie needs based on body weight and activity, then splits those calories according to your chosen diet type. The balanced split (30/40/30) is recommended by most nutrition guidelines, while keto (25/5/70) induces ketosis by severely limiting carbohydrates.
          </p>
          <p>
            Research suggests 1.6&ndash;2.2 g of protein per kg of body weight is optimal for building muscle when combined with resistance training. The high-protein and low-carb presets target this range. For fat loss, maintaining high protein intake helps preserve lean muscle mass during a caloric deficit.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Which diet type should I choose?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For most people, &quot;Balanced&quot; (30% protein, 40% carbs, 30% fat) is a solid starting point. If you are trying to lose fat while preserving muscle, &quot;High-Protein&quot; works well. &quot;Keto&quot; is specialized and should be followed only if you understand ketogenic dieting. The best diet is one you can sustain consistently.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How much protein do I really need?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The general recommendation for active individuals is 1.6&ndash;2.2 grams per kilogram of body weight per day. Sedentary adults need about 0.8 g/kg. Higher protein intake (up to 2.2 g/kg) is beneficial during caloric deficit to minimize muscle loss, and during muscle-building phases.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do I need to hit my macros exactly?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              No. Aiming within 5&ndash;10% of your targets is perfectly fine. Total calorie intake is the most important factor for weight change, followed by protein intake. Carb and fat ratios are more flexible and can be adjusted to personal preference and energy needs.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is the keto diet split?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The ketogenic diet typically limits carbohydrates to 5&ndash;10% of total calories (usually under 50g per day) to induce ketosis, a metabolic state where the body primarily burns fat for fuel. The remaining calories come from fat (60&ndash;75%) and protein (20&ndash;30%). This calculator uses a 5% carb, 70% fat, 25% protein split.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I eat differently on rest days?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Some people reduce carbs slightly on rest days and increase them on training days (carb cycling), but for most people, eating consistent macros daily is simpler and equally effective. The difference in results is minimal for recreational exercisers.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does fat have more calories per gram?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Fat molecules contain more carbon-hydrogen bonds than carbohydrates or proteins, which means they store more chemical energy per gram. This is why fat provides 9 calories per gram compared to 4 calories per gram for protein and carbohydrates. This also makes fat an efficient energy storage molecule in the body.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> These macronutrient recommendations are general guidelines and may not be appropriate for individuals with specific health conditions such as diabetes, kidney disease, or eating disorders. Consult a registered dietitian or physician before making significant dietary changes.
      </div>
    </div>
  );
}
