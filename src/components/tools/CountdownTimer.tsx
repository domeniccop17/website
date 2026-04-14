"use client";

import { useState, useRef, useCallback, useEffect } from "react";

type TimerState = "idle" | "running" | "paused";

const PRESETS = [
  { label: "1 min", h: 0, m: 1, s: 0 },
  { label: "5 min", h: 0, m: 5, s: 0 },
  { label: "10 min", h: 0, m: 10, s: 0 },
  { label: "15 min", h: 0, m: 15, s: 0 },
  { label: "30 min", h: 0, m: 30, s: 0 },
  { label: "1 hr", h: 1, m: 0, s: 0 },
];

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

export default function CountdownTimer() {
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");
  const [remaining, setRemaining] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [state, setState] = useState<TimerState>("idle");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const playBeep = useCallback(() => {
    try {
      const ctx = audioCtxRef.current || new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      audioCtxRef.current = ctx;

      const playTone = (startTime: number, freq: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.3, startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration);
      };

      const now = ctx.currentTime;
      playTone(now, 880, 0.15);
      playTone(now + 0.2, 880, 0.15);
      playTone(now + 0.4, 1100, 0.3);
    } catch {
      // Web Audio API not available
    }
  }, []);

  const start = useCallback(() => {
    let total: number;
    if (state === "paused") {
      total = remaining;
    } else {
      const h = parseInt(hours, 10) || 0;
      const m = parseInt(minutes, 10) || 0;
      const s = parseInt(seconds, 10) || 0;
      total = h * 3600 + m * 60 + s;
      if (total <= 0) return;
      setTotalDuration(total);
    }
    setRemaining(total);
    setState("running");

    clearTimer();
    const endTime = Date.now() + total * 1000;

    intervalRef.current = setInterval(() => {
      const left = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) {
        clearTimer();
        setState("idle");
        playBeep();
      }
    }, 100);
  }, [state, remaining, hours, minutes, seconds, clearTimer, playBeep]);

  const pause = useCallback(() => {
    clearTimer();
    setState("paused");
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setState("idle");
    setRemaining(0);
    setTotalDuration(0);
    setHours("0");
    setMinutes("5");
    setSeconds("0");
  }, [clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const applyPreset = (h: number, m: number, s: number) => {
    if (state === "running") return;
    setHours(h.toString());
    setMinutes(m.toString());
    setSeconds(s.toString());
    setState("idle");
    setRemaining(0);
  };

  const displayH = state === "idle" ? 0 : Math.floor(remaining / 3600);
  const displayM = state === "idle" ? 0 : Math.floor((remaining % 3600) / 60);
  const displayS = state === "idle" ? 0 : remaining % 60;

  const progress = totalDuration > 0 && state !== "idle" ? ((totalDuration - remaining) / totalDuration) : 0;

  // SVG circle parameters
  const circleRadius = 120;
  const circumference = 2 * Math.PI * circleRadius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Presets */}
        <div className="mb-6 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p.h, p.m, p.s)}
              disabled={state === "running"}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Time Inputs */}
        {state === "idle" && (
          <div className="mb-6 grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="ct-h" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Hours
              </label>
              <input
                id="ct-h"
                type="number"
                min="0"
                max="99"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label htmlFor="ct-m" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Minutes
              </label>
              <input
                id="ct-m"
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label htmlFor="ct-s" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Seconds
              </label>
              <input
                id="ct-s"
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          </div>
        )}

        {/* Timer Display */}
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative">
            <svg width="280" height="280" className="-rotate-90">
              {/* Background circle */}
              <circle
                cx="140"
                cy="140"
                r={circleRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-gray-200 dark:text-gray-700"
              />
              {/* Progress circle */}
              <circle
                cx="140"
                cy="140"
                r={circleRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="text-primary-600 transition-all duration-200 dark:text-primary-400"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-5xl font-bold text-gray-900 dark:text-gray-100">
                {state === "idle"
                  ? `${pad(parseInt(hours, 10) || 0)}:${pad(parseInt(minutes, 10) || 0)}:${pad(parseInt(seconds, 10) || 0)}`
                  : `${pad(displayH)}:${pad(displayM)}:${pad(displayS)}`}
              </span>
            </div>
          </div>

          {remaining === 0 && state === "idle" && totalDuration > 0 && (
            <p className="mt-4 text-lg font-semibold text-green-600 dark:text-green-400">Time is up!</p>
          )}
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-3">
          {state === "idle" && (
            <button onClick={start} className="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-700">
              Start
            </button>
          )}
          {state === "running" && (
            <button onClick={pause} className="rounded-lg bg-yellow-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-yellow-600">
              Pause
            </button>
          )}
          {state === "paused" && (
            <button onClick={start} className="rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-700">
              Resume
            </button>
          )}
          <button onClick={reset} className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Set the time using the hours, minutes, and seconds inputs, or click a preset button (1 min, 5 min, etc.).</li>
            <li>Click Start to begin the countdown. The circular progress ring fills as time elapses.</li>
            <li>Use Pause to temporarily stop the timer and Resume to continue from where you left off.</li>
            <li>When the timer reaches zero, an audible beep plays to alert you.</li>
            <li>Click Reset to return to the initial state and set a new time.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Countdown Timer uses high-precision timing based on the system clock rather than simple interval counting, which prevents drift over long durations. The audio alert is generated using the Web Audio API, an W3C standard supported by all modern browsers, which creates sound without requiring any audio files. The circular progress indicator uses SVG stroke-dasharray animation for smooth, GPU-accelerated rendering. This tool runs entirely in your browser and works even when offline.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "Will the timer keep running if I switch tabs?", a: "Yes. The timer uses the system clock to calculate remaining time, so it stays accurate even if the browser tab is in the background. However, the display may update less frequently in background tabs due to browser throttling." },
            { q: "Why might I not hear the beep?", a: "Some browsers block audio until the user has interacted with the page. Make sure you have clicked or tapped somewhere on the page before the timer ends. Also check that your device volume is not muted." },
            { q: "What is the maximum time I can set?", a: "You can set up to 99 hours, 59 minutes, and 59 seconds, which is over 4 days. The timer will count down accurately for the entire duration." },
            { q: "Does pausing affect accuracy?", a: "No. When you resume, the timer recalculates the end time based on the remaining seconds. There is no drift or loss of time from pausing." },
            { q: "Can I use this as a Pomodoro timer?", a: "Yes. Use the 25-minute duration (set minutes to 25) for work sessions and the 5-minute preset for breaks. The audible alert will notify you when each session ends." },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">{item.q}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
