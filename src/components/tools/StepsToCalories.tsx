"use client";

import { useState, useMemo } from "react";

export default function StepsToCalories() {
  const [steps, setSteps] = useState("");
  const [weight, setWeight] = useState("");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");
  const [height, setHeight] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "in">("cm");
  const [strideMode, setStrideMode] = useState<"auto" | "custom">("auto");
  const [customStride, setCustomStride] = useState("");
  const [strideUnit, setStrideUnit] = useState<"cm" | "in">("cm");
  const [pace, setPace] = useState<"casual" | "normal" | "brisk">("normal");

  const results = useMemo(() => {
    const s = parseInt(steps);
    const w = parseFloat(weight);
    if (!s || s <= 0 || !w || w <= 0) return null;

    const weightKg = weightUnit === "kg" ? w : w * 0.453592;

    // Stride length in cm
    let strideCm: number;
    if (strideMode === "custom") {
      const cs = parseFloat(customStride);
      if (!cs || cs <= 0) return null;
      strideCm = strideUnit === "cm" ? cs : cs * 2.54;
    } else {
      // Auto-estimate from height: stride ~= height × 0.415 for walking
      const h = parseFloat(height);
      if (!h || h <= 0) return null;
      const heightCm = heightUnit === "cm" ? h : h * 2.54;
      strideCm = heightCm * 0.415;
    }

    // Distance in meters
    const distanceM = (s * strideCm) / 100;
    const distanceKm = distanceM / 1000;
    const distanceMi = distanceKm / 1.60934;

    // Calories calculation
    // Base: MET × weight(kg) × time(hours)
    // Walking METs by pace: casual ~2.0, normal ~3.5, brisk ~4.3
    // Average step rate by pace: casual ~90/min, normal ~110/min, brisk ~130/min
    let met: number;
    let stepsPerMin: number;
    switch (pace) {
      case "casual":
        met = 2.0;
        stepsPerMin = 90;
        break;
      case "brisk":
        met = 4.3;
        stepsPerMin = 130;
        break;
      default:
        met = 3.5;
        stepsPerMin = 110;
    }

    const durationMin = s / stepsPerMin;
    const durationHours = durationMin / 60;
    const calories = met * weightKg * durationHours;

    // Calories per step
    const calPerStep = calories / s;

    return {
      calories: Math.round(calories),
      distanceKm: distanceKm.toFixed(2),
      distanceMi: distanceMi.toFixed(2),
      durationMin: Math.round(durationMin),
      strideCm: Math.round(strideCm),
      strideIn: (strideCm / 2.54).toFixed(1),
      calPerStep: (calPerStep * 1000).toFixed(2), // per 1000 steps
      met,
    };
  }, [steps, weight, weightUnit, height, heightUnit, strideMode, customStride, strideUnit, pace]);

  const reset = () => {
    setSteps("");
    setWeight("");
    setWeightUnit("kg");
    setHeight("");
    setHeightUnit("cm");
    setStrideMode("auto");
    setCustomStride("");
    setStrideUnit("cm");
    setPace("normal");
  };

  const copyResult = () => {
    if (!results) return;
    const text = `Steps: ${steps}\nCalories Burned: ${results.calories} kcal\nDistance: ${results.distanceKm} km (${results.distanceMi} mi)\nWalking Time: ~${results.durationMin} minutes\nStride Length: ${results.strideCm} cm\nCalories per 1000 steps: ${results.calPerStep}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Steps */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Steps Walked</label>
            <input
              type="number"
              inputMode="numeric"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder="10000"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Body Weight</label>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={weightUnit === "kg" ? "70" : "154"}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <select
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value as "kg" | "lbs")}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>

          {/* Stride Mode */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Stride Length</label>
            <select
              value={strideMode}
              onChange={(e) => setStrideMode(e.target.value as "auto" | "custom")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="auto">Estimate from height</option>
              <option value="custom">Enter custom stride</option>
            </select>
          </div>

          {/* Height or Custom Stride */}
          {strideMode === "auto" ? (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Height</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  inputMode="decimal"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder={heightUnit === "cm" ? "170" : "67"}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
                <select
                  value={heightUnit}
                  onChange={(e) => setHeightUnit(e.target.value as "cm" | "in")}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  <option value="cm">cm</option>
                  <option value="in">in</option>
                </select>
              </div>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Stride estimated as height &times; 0.415</p>
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Custom Stride Length</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  inputMode="decimal"
                  value={customStride}
                  onChange={(e) => setCustomStride(e.target.value)}
                  placeholder={strideUnit === "cm" ? "70" : "28"}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
                <select
                  value={strideUnit}
                  onChange={(e) => setStrideUnit(e.target.value as "cm" | "in")}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  <option value="cm">cm</option>
                  <option value="in">in</option>
                </select>
              </div>
            </div>
          )}

          {/* Pace */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Walking Pace</label>
            <select
              value={pace}
              onChange={(e) => setPace(e.target.value as "casual" | "normal" | "brisk")}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="casual">Casual (~2 mph, MET 2.0)</option>
              <option value="normal">Normal (~3 mph, MET 3.5)</option>
              <option value="brisk">Brisk (~4 mph, MET 4.3)</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="mt-6 rounded-lg border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Calories Burned</p>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{results.calories} kcal</p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Distance</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.distanceKm} km</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.distanceMi} mi</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Walking Time</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">~{results.durationMin} min</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Stride Length</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.strideCm} cm</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{results.strideIn} in</p>
              </div>
              <div className="rounded-lg bg-white p-3 text-center shadow-sm dark:bg-gray-900">
                <p className="text-xs text-gray-500 dark:text-gray-400">Per 1,000 Steps</p>
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{results.calPerStep} kcal</p>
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
          <li>Enter the number of steps you walked (check your phone or fitness tracker).</li>
          <li>Enter your body weight in kilograms or pounds.</li>
          <li>Choose to estimate stride length from your height, or enter a custom stride length if you know it.</li>
          <li>Select your walking pace: casual, normal, or brisk.</li>
          <li>View your estimated calories burned, distance walked, walking time, and calories per 1,000 steps.</li>
        </ol>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            This calculator converts step counts to estimated calories burned using MET (Metabolic Equivalent of Task) values and body weight. The formula is: Calories = MET &times; weight (kg) &times; duration (hours), where duration is estimated from steps divided by an average step rate for the selected pace.
          </p>
          <p>
            Stride length is estimated as height &times; 0.415, a commonly used approximation for walking. The average stride length for adults is 65-80 cm (26-31 inches). Distance is calculated as steps &times; stride length. Walking speed affects calorie burn: casual walking (MET 2.0), normal walking (MET 3.5), and brisk walking (MET 4.3).
          </p>
          <p>
            The popular 10,000 steps per day goal originated from a Japanese marketing campaign in the 1960s, but research supports it as a reasonable target. Studies show that 7,000-10,000 steps per day is associated with reduced mortality risk, with benefits plateauing around 10,000-12,000 steps for most adults.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many calories does 10,000 steps burn?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              For a 70 kg (154 lb) person walking at a normal pace, 10,000 steps burns approximately 350-400 calories. The exact number depends on body weight, walking speed, terrain, and individual metabolism. Heavier individuals burn more calories per step.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How is stride length estimated from height?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              The formula uses height &times; 0.415 as an approximation for walking stride length. This is a general average; actual stride length varies based on leg length, walking speed, fitness level, and terrain. For a more accurate measurement, walk 10 steps, measure the total distance, and divide by 10.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Does walking pace significantly affect calories burned?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Yes. Brisk walking (MET 4.3) burns roughly twice as many calories per minute as casual walking (MET 2.0). However, casual walking covers fewer steps per minute, so the difference in calories per step is smaller. For the same number of steps, faster walking burns more total calories because the body works harder at higher speeds.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are phone step counters accurate?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Modern smartphones and fitness trackers are generally accurate within 5-10% for step counting during walking. Accuracy decreases during very slow walking, when the phone is in a bag rather than a pocket, or during activities like cycling. Dedicated fitness trackers worn on the wrist tend to be more consistently accurate.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many steps should I aim for daily?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Research suggests significant health benefits from 7,000 to 10,000 steps per day, with mortality risk reduction plateauing around 10,000-12,000 steps for adults under 60. For older adults, benefits plateau around 6,000-8,000 steps. Any increase from a sedentary baseline provides meaningful health improvements.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Do steps on a treadmill count the same?</h3>
            <p className="mt-1 text-gray-700 dark:text-gray-300">
              Steps on a flat treadmill burn slightly fewer calories than outdoor walking because there is no wind resistance and the belt assists leg movement. However, the difference is small (about 5-10%). Adding a 1-2% incline on the treadmill compensates for this and more closely simulates outdoor walking.
            </p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800 dark:border-yellow-900 dark:bg-yellow-950 dark:text-yellow-200">
        <strong>Medical Disclaimer:</strong> Calorie estimates are approximations based on general formulas and MET values. Actual energy expenditure varies by individual metabolism, fitness level, terrain, and other factors. This tool is for informational purposes only. Consult a healthcare professional for personalized fitness and nutrition guidance.
      </div>
    </div>
  );
}
