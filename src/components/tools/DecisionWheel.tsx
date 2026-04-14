"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const PALETTE = [
  "#EF4444", "#F97316", "#EAB308", "#22C55E", "#06B6D4",
  "#3B82F6", "#8B5CF6", "#EC4899", "#14B8A6", "#F59E0B",
  "#6366F1", "#10B981", "#E11D48", "#0EA5E9", "#A855F7",
  "#D946EF", "#84CC16", "#F43F5E", "#2DD4BF", "#FB923C",
];

export default function DecisionWheel() {
  const [optionsText, setOptionsText] = useState("Pizza\nSushi\nTacos\nBurgers\nPasta");
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);
  const animRef = useRef<number>(0);

  const getOptions = useCallback(() => {
    return optionsText.split("\n").map((s) => s.trim()).filter((s) => s.length > 0);
  }, [optionsText]);

  const drawWheel = useCallback((rotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const options = getOptions();
    if (options.length === 0) return;

    const size = canvas.width;
    const center = size / 2;
    const radius = center - 10;
    const sliceAngle = (2 * Math.PI) / options.length;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(rotation);

    for (let i = 0; i < options.length; i++) {
      const startAngle = i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = PALETTE[i % PALETTE.length];
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff";
      ctx.font = `bold ${Math.max(10, Math.min(16, 200 / options.length))}px sans-serif`;
      ctx.fillText(options[i].slice(0, 15), radius * 0.6, 5);
      ctx.restore();
    }

    ctx.restore();

    // Draw pointer
    ctx.beginPath();
    ctx.moveTo(size - 5, center - 12);
    ctx.lineTo(size - 5, center + 12);
    ctx.lineTo(size - 30, center);
    ctx.closePath();
    ctx.fillStyle = "#1F2937";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [getOptions]);

  useEffect(() => {
    drawWheel(angleRef.current);
  }, [drawWheel, optionsText]);

  const spin = useCallback(() => {
    const options = getOptions();
    if (options.length < 2 || spinning) return;

    setSpinning(true);
    setWinner(null);

    const totalRotation = Math.PI * 2 * (5 + Math.random() * 5);
    const duration = 3000;
    const startTime = performance.now();
    const startAngle = angleRef.current;

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOut(progress);

      const currentRotation = startAngle + totalRotation * easedProgress;
      angleRef.current = currentRotation;
      drawWheel(currentRotation);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        const sliceAngle = (2 * Math.PI) / options.length;
        const normalizedAngle = ((currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const pointerAngle = (2 * Math.PI - normalizedAngle) % (2 * Math.PI);
        const winnerIndex = Math.floor(pointerAngle / sliceAngle) % options.length;
        setWinner(options[winnerIndex]);
        setSpinning(false);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  }, [getOptions, spinning, drawWheel]);

  const reset = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setSpinning(false);
    setWinner(null);
    angleRef.current = 0;
    drawWheel(0);
  };

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Options (one per line)
            </label>
            <textarea
              value={optionsText}
              onChange={(e) => setOptionsText(e.target.value)}
              rows={8}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              placeholder={"Option 1\nOption 2\nOption 3"}
            />
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {getOptions().length} option{getOptions().length !== 1 ? "s" : ""} loaded
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={spin}
                disabled={spinning || getOptions().length < 2}
                className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50"
              >
                {spinning ? "Spinning..." : "Spin the Wheel"}
              </button>
              <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <canvas
              ref={canvasRef}
              width={350}
              height={350}
              className="max-w-full"
            />
          </div>
        </div>
      </div>

      {winner && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">The wheel has chosen:</p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{winner}</p>
        </div>
      )}

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter your options in the text area, one per line.</li>
          <li>You need at least 2 options to spin the wheel.</li>
          <li>Click &ldquo;Spin the Wheel&rdquo; to start the animation.</li>
          <li>Wait for the wheel to stop and see the selected option.</li>
          <li>Click &ldquo;Reset&rdquo; to clear the result and start over.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Decision Wheel is an interactive spinner that helps you make random choices. Simply enter your options
          and let the wheel decide for you. The wheel uses smooth CSS-like easing animations powered by requestAnimationFrame
          for a satisfying spin effect. Each segment is automatically colored with a distinct color from a preset palette.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Is the selection truly random?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, the wheel spin uses Math.random() to determine the final rotation, making each outcome unpredictable.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">How many options can I add?</h3>
            <p className="text-gray-700 dark:text-gray-300">You can add as many options as you like, but the wheel works best with 2 to 20 options. Beyond that, the text may become hard to read.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for giveaways?</h3>
            <p className="text-gray-700 dark:text-gray-300">Absolutely! Enter participant names and spin the wheel to randomly select a winner.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Why does the wheel take a few seconds to stop?</h3>
            <p className="text-gray-700 dark:text-gray-300">The animation uses an easing function that starts fast and gradually slows down, mimicking a real spinning wheel for a more engaging experience.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
