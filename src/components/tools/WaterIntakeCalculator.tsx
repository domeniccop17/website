"use client";

import { useState, useMemo } from "react";

const ACTIVITY_OPTIONS = [
  { label: "Sedentary (desk job, no exercise)", value: "sedentary", add: 0 },
  { label: "Light exercise (1-2 days/week)", value: "light", add: 0.5 },
  { label: "Moderate exercise (3-5 days/week)", value: "moderate", add: 1.0 },
  { label: "Heavy exercise (6-7 days/week)", value: "heavy", add: 1.5 },
  { label: "Athlete (intense daily training)", value: "athlete", add: 2.0 },
];

const CLIMATE_OPTIONS = [
  { label: "Temperate", value: "temperate", add: 0 },
  { label: "Hot / Humid", value: "hot", add: 0.5 },
  { label: "Cold", value: "cold", add: 0 },
];

export default function WaterIntakeCalculator() {
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [activity, setActivity] = useState("sedentary");
  const [climate, setClimate] = useState("temperate");
  const [pregnant, setPregnant] = useState(false);
  const [breastfeeding, setBreastfeeding] = useState(false);

  const results = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || w <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;

    // Base formula: weight(kg) × 0.033 liters
    let liters = weightKg * 0.033;

    // Activity adjustment
    const actObj = ACTIVITY_OPTIONS.find((a) => a.value === activity);
    liters += actObj?.add ?? 0;

    // Climate adjustment
    const climObj = CLIMATE_OPTIONS.find((c) => c.value === climate);
    liters += climObj?.add ?? 0;

    // Pregnancy / breastfeeding
    if (pregnant) liters += 0.3;
    if (breastfeeding) liters += 0.7;

    const oz = liters * 33.814;
    const cups = oz / 8;
    const glasses8oz = oz / 8;
    const bottles500ml = liters / 0.5;

    return {
      liters: liters.toFixed(1),
      oz: Math.round(oz),
      cups: cups.toFixed(1),
      glasses: Math.round(glasses8oz),
      bottles: Math.round(bottles500ml),
    };
  }, [weight, weightUnit, activity, climate, pregnant, breastfeeding]);

  const reset = () => {
    setWeight("");
    setWeightUnit("kg");
    setActivity("sedentary");
    setClimate("temperate");
    setPregnant(false);
    setBreastfeeding(false);
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Daily Water Intake: ${results.liters} L (${results.oz} oz)\n${results.glasses} glasses (8 oz) / ${results.bottles} bottles (500 ml)`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Weight */}
          <div>
            <label htmlFor="water-weight" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Body Weight</label>
            <div className="flex gap-2">
              <input
                id="water-weight"
                type="number"
                inputMode="decimal"
                aria-label="Body weight"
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

          {/* Activity Level */}
          <div>
            <label htmlFor="water-activity" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Activity Level</label>
            <select
              id="water-activity"
              aria-label="Activity level"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {ACTIVITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Climate */}
          <div>
            <label htmlFor="water-climate" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Climate</label>
            <select
              id="water-climate"
              aria-label="Climate"
              value={climate}
              onChange={(e) => setClimate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {CLIMATE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Pregnancy / Breastfeeding */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Special Conditions</label>
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2">
                <input
                  id="water-pregnant"
                  type="checkbox"
                  checked={pregnant}
                  onChange={(e) => setPregnant(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="water-pregnant" className="text-sm text-gray-700 dark:text-gray-300">Pregnant (+0.3 L)</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="water-breastfeeding"
                  type="checkbox"
                  checked={breastfeeding}
                  onChange={(e) => setBreastfeeding(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="water-breastfeeding" className="text-sm text-gray-700 dark:text-gray-300">Breastfeeding (+0.7 L)</label>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">Daily Water Intake</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.liters} L</p>
              <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">{results.oz} fl oz</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.cups}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">cups</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.glasses}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">8 oz glasses</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{results.bottles}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">500 ml bottles</p>
              </div>
            </div>

            {/* Hydration tips */}
            <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
              <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">Hydration Tips</h3>
              <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li>&bull; Drink a glass of water first thing in the morning to rehydrate after sleep.</li>
                <li>&bull; Keep a water bottle at your desk and sip throughout the day rather than drinking large amounts at once.</li>
                <li>&bull; Pale yellow urine is a good sign of adequate hydration; dark yellow indicates you need more water.</li>
                <li>&bull; Fruits and vegetables (watermelon, cucumbers, oranges) contribute to your daily water intake.</li>
                <li>&bull; Drink extra water before, during, and after exercise to replace fluid lost through sweat.</li>
              </ul>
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
          <li>Select your typical activity level, from sedentary to athlete.</li>
          <li>Choose your climate: temperate, hot/humid, or cold.</li>
          <li>If applicable, check the pregnant or breastfeeding box for additional water requirements.</li>
          <li>Your recommended daily water intake appears instantly in multiple units: liters, ounces, cups, glasses, and bottles.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            Daily water needs depend on body weight, physical activity, climate, and individual health factors. The base formula used here is body weight in kilograms multiplied by 0.033 liters, which aligns with the general guideline of roughly 30&ndash;35 ml of water per kilogram of body weight per day.
          </p>
          <p>
            The National Academies of Sciences recommends about 3.7 liters (125 oz) per day for men and 2.7 liters (91 oz) for women from all beverages and food combined. About 20% of daily fluid intake typically comes from food, particularly fruits and vegetables.
          </p>
          <p>
            Exercise increases water needs because the body loses fluid through sweat. In hot and humid climates, sweat rates increase further. Pregnancy requires an additional 300 ml per day, and breastfeeding requires about 700 ml extra to support milk production, according to the Institute of Medicine.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the &quot;8 glasses a day&quot; rule accurate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The &quot;8 glasses of 8 ounces&quot; (about 1.9 liters) rule is a useful rule of thumb but is not based on strong scientific evidence. Actual needs vary significantly based on body size, activity, and climate. A 90 kg athlete in a hot climate needs far more than 8 glasses.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I drink too much water?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. Drinking excessive amounts of water in a short period can cause hyponatremia, a dangerous condition where blood sodium levels become diluted. This is rare and typically occurs only during extreme endurance events. For most people, drinking to thirst and following general guidelines is safe.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do coffee and tea count toward water intake?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. While caffeine has a mild diuretic effect, research shows that the net fluid contribution of caffeinated beverages like coffee and tea is still positive. They can be counted toward your daily fluid intake, though plain water remains the best choice for hydration.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I know if I am dehydrated?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Common signs of mild dehydration include dark yellow urine, dry mouth, fatigue, headache, and dizziness. Thirst is a reliable indicator for most healthy adults. The urine color test is simple: aim for pale straw color. Dark amber urine usually means you need more fluids.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Should I drink more water in cold weather?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              You may still need significant water in cold weather. Cold air is often dry, and you lose moisture through breathing. People also tend to feel less thirsty in the cold, which can lead to unnoticed dehydration. Maintain your regular intake even when you do not feel as thirsty.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does food contribute to water intake?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. About 20% of the average person&apos;s water intake comes from food. Water-rich foods include watermelon (92% water), cucumbers (95%), oranges (87%), and soups. A diet high in fruits and vegetables naturally contributes a meaningful amount of fluid.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> This calculator provides general estimates for daily water intake. Individual hydration needs vary based on health conditions, medications (such as diuretics), and other factors. People with kidney disease, heart failure, or other conditions affecting fluid balance should consult their healthcare provider for personalized guidance.
      </div>
    </div>
  );
}
