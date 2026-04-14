"use client";

import { useState, useMemo } from "react";

const TIME_ZONES = [
  { label: "UTC (UTC+0)", offset: 0 },
  { label: "GMT (UTC+0)", offset: 0 },
  { label: "EST (UTC-5)", offset: -5 },
  { label: "CST/US (UTC-6)", offset: -6 },
  { label: "MST (UTC-7)", offset: -7 },
  { label: "PST (UTC-8)", offset: -8 },
  { label: "AKST (UTC-9)", offset: -9 },
  { label: "HST (UTC-10)", offset: -10 },
  { label: "AST (UTC-4)", offset: -4 },
  { label: "BRT (UTC-3)", offset: -3 },
  { label: "CET (UTC+1)", offset: 1 },
  { label: "EET (UTC+2)", offset: 2 },
  { label: "MSK (UTC+3)", offset: 3 },
  { label: "GST/Dubai (UTC+4)", offset: 4 },
  { label: "IST (UTC+5:30)", offset: 5.5 },
  { label: "ICT (UTC+7)", offset: 7 },
  { label: "CST/China (UTC+8)", offset: 8 },
  { label: "JST (UTC+9)", offset: 9 },
  { label: "AEST (UTC+10)", offset: 10 },
  { label: "NZST (UTC+12)", offset: 12 },
];

function formatOffset(offset: number): string {
  const sign = offset >= 0 ? "+" : "-";
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = (abs % 1) * 60;
  return `UTC${sign}${hours}${minutes > 0 ? `:${String(minutes).padStart(2, "0")}` : ""}`;
}

function formatTime24(hours: number, minutes: number): string {
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function formatTime12(hours: number, minutes: number): string {
  const period = hours >= 12 ? "PM" : "AM";
  const h = hours % 12 || 12;
  return `${h}:${String(minutes).padStart(2, "0")} ${period}`;
}

export default function TimeZoneConverter() {
  const [sourceTime, setSourceTime] = useState("12:00");
  const [sourceZoneIdx, setSourceZoneIdx] = useState(0); // UTC
  const [targetZoneIdx, setTargetZoneIdx] = useState(7); // CET index after sort = CET

  const result = useMemo(() => {
    if (!sourceTime) return null;

    const [hStr, mStr] = sourceTime.split(":");
    const sourceHours = parseInt(hStr);
    const sourceMinutes = parseInt(mStr) || 0;

    const sourceOffset = TIME_ZONES[sourceZoneIdx].offset;
    const targetOffset = TIME_ZONES[targetZoneIdx].offset;
    const diff = targetOffset - sourceOffset;

    // Convert to total minutes then apply diff
    let totalMinutes = sourceHours * 60 + sourceMinutes + diff * 60;

    let dayChange = 0;
    if (totalMinutes >= 1440) {
      dayChange = 1;
      totalMinutes -= 1440;
    } else if (totalMinutes < 0) {
      dayChange = -1;
      totalMinutes += 1440;
    }

    const targetHours = Math.floor(totalMinutes / 60);
    const targetMinutes = Math.round(totalMinutes % 60);

    const diffHours = Math.floor(Math.abs(diff));
    const diffMinutes = Math.round((Math.abs(diff) % 1) * 60);
    const diffStr = `${diff >= 0 ? "+" : "-"}${diffHours}${diffMinutes > 0 ? `:${String(diffMinutes).padStart(2, "0")}` : ""}h`;

    return {
      targetHours,
      targetMinutes,
      dayChange,
      time24: formatTime24(targetHours, targetMinutes),
      time12: formatTime12(targetHours, targetMinutes),
      diffStr,
    };
  }, [sourceTime, sourceZoneIdx, targetZoneIdx]);

  const fillCurrentTime = () => {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    setSourceTime(`${h}:${m}`);

    // Try to detect local offset and match
    const localOffset = -(now.getTimezoneOffset() / 60);
    const matchIdx = TIME_ZONES.findIndex((tz) => tz.offset === localOffset);
    if (matchIdx >= 0) {
      setSourceZoneIdx(matchIdx);
    }
  };

  const reset = () => {
    setSourceTime("12:00");
    setSourceZoneIdx(0);
    setTargetZoneIdx(7);
  };

  const copyResult = () => {
    if (!result) return;
    const text = `${sourceTime} ${TIME_ZONES[sourceZoneIdx].label} = ${result.time24} (${result.time12}) ${TIME_ZONES[targetZoneIdx].label}${result.dayChange !== 0 ? ` (${result.dayChange > 0 ? "next day" : "previous day"})` : ""}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div>
      {/* Converter Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="tz-time" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Source Time</label>
            <input
              id="tz-time"
              type="time"
              value={sourceTime}
              onChange={(e) => setSourceTime(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label htmlFor="tz-source" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Source Time Zone</label>
            <select
              id="tz-source"
              value={sourceZoneIdx}
              onChange={(e) => setSourceZoneIdx(parseInt(e.target.value))}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {TIME_ZONES.map((tz, idx) => (
                <option key={`src-${idx}`} value={idx}>{tz.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tz-target" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Target Time Zone</label>
            <select
              id="tz-target"
              value={targetZoneIdx}
              onChange={(e) => setTargetZoneIdx(parseInt(e.target.value))}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {TIME_ZONES.map((tz, idx) => (
                <option key={`tgt-${idx}`} value={idx}>{tz.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={fillCurrentTime} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Current Time</button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
          {result && (
            <button onClick={copyResult} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Copy Result</button>
          )}
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">Converted Time</h2>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {result.time24}
            </p>
            <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">
              {result.time12}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {TIME_ZONES[targetZoneIdx].label} ({formatOffset(TIME_ZONES[targetZoneIdx].offset)})
            </p>
            {result.dayChange !== 0 && (
              <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                {result.dayChange > 0 ? "Next day (+1)" : "Previous day (-1)"}
              </p>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Source</p>
              <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{sourceTime}</p>
              <p className="text-xs text-gray-400">{TIME_ZONES[sourceZoneIdx].label}</p>
            </div>
            <div className="flex items-center justify-center">
              <span className="text-lg font-medium text-gray-400 dark:text-gray-500">{result.diffStr}</span>
            </div>
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-center dark:border-gray-800 dark:bg-gray-800/50">
              <p className="text-sm text-gray-500 dark:text-gray-400">Target</p>
              <p className="text-lg font-bold text-primary-600 dark:text-primary-400">{result.time24}</p>
              <p className="text-xs text-gray-400">{TIME_ZONES[targetZoneIdx].label}</p>
            </div>
          </div>
        </div>
      )}

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Enter the time you want to convert using the time picker, or click &quot;Current Time&quot; to auto-fill your local time.</li>
            <li>Select the source time zone from the dropdown (the zone the entered time is in).</li>
            <li>Select the target time zone you want to convert to.</li>
            <li>The converted time appears instantly in both 24-hour and 12-hour formats.</li>
            <li>A day change indicator shows if the conversion crosses midnight.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This time zone converter supports 20 major time zones covering all inhabited continents. Time zones were first proposed by Sir Sandford Fleming in 1879 and standardized at the International Meridian Conference in Washington, D.C. in 1884, which established Greenwich, England as the Prime Meridian (UTC+0). Some zones like IST (India Standard Time) use half-hour offsets -- India adopted UTC+5:30 in 1947 to cover the entire subcontinent with a single zone. Note that this tool uses standard time offsets and does not automatically adjust for daylight saving time (DST), which varies by country and date.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Does this tool account for daylight saving time?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. The offsets shown are standard time offsets. During daylight saving time (e.g., EDT instead of EST), you should mentally adjust by one hour or select the appropriate offset. DST rules vary by country and can change, so static offsets are more reliable for general conversions.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What does &quot;Next day (+1)&quot; mean?</h3>
              <p className="text-gray-700 dark:text-gray-300">This indicates the converted time falls on the following calendar day. For example, 11:00 PM EST converted to JST (UTC+9) would be 1:00 PM the next day, a 14-hour difference.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why are UTC and GMT listed separately?</h3>
              <p className="text-gray-700 dark:text-gray-300">While UTC and GMT have the same offset (UTC+0), they are technically different. UTC is the modern time standard based on atomic clocks, while GMT is a time zone historically based on solar time at the Royal Observatory in Greenwich. For practical purposes, they are interchangeable.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">What does the &quot;Current Time&quot; button do?</h3>
              <p className="text-gray-700 dark:text-gray-300">It fills in the time picker with your current local time and attempts to auto-detect your time zone from your browser settings. If your exact time zone is not in the list, you may need to select the closest match manually.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Why is IST shown as UTC+5:30?</h3>
              <p className="text-gray-700 dark:text-gray-300">India Standard Time uses a half-hour offset (UTC+5:30), which is one of several non-integer UTC offsets in use worldwide. Nepal (UTC+5:45) and the Chatham Islands (UTC+12:45) use even more unusual quarter-hour offsets.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I convert between any two time zones?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes. You can select any of the 20 available time zones as both the source and target. The tool calculates the difference between their UTC offsets and applies it to your entered time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
