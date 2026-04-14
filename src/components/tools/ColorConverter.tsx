"use client";

import { useState, useCallback } from "react";

interface RGB { r: number; g: number; b: number }
interface HSL { h: number; s: number; l: number }

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function hexToRgb(hex: string): RGB | null {
  const match = hex.replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!match) return null;
  return { r: parseInt(match[1], 16), g: parseInt(match[2], 16), b: parseInt(match[3], 16) };
}

function rgbToHsl(r: number, g: number, b: number): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) {
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
    } else if (max === gn) {
      h = ((bn - rn) / d + 2) / 6;
    } else {
      h = ((rn - gn) / d + 4) / 6;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): RGB {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;

  let rn = 0, gn = 0, bn = 0;
  if (h < 60) { rn = c; gn = x; bn = 0; }
  else if (h < 120) { rn = x; gn = c; bn = 0; }
  else if (h < 180) { rn = 0; gn = c; bn = x; }
  else if (h < 240) { rn = 0; gn = x; bn = c; }
  else if (h < 300) { rn = x; gn = 0; bn = c; }
  else { rn = c; gn = 0; bn = x; }

  return {
    r: Math.round((rn + m) * 255),
    g: Math.round((gn + m) * 255),
    b: Math.round((bn + m) * 255),
  };
}

export default function ColorConverter() {
  const [rgb, setRgb] = useState<RGB>({ r: 66, g: 133, b: 244 });
  const [hsl, setHsl] = useState<HSL>(() => rgbToHsl(66, 133, 244));
  const [hex, setHex] = useState("#4285F4");
  const [copied, setCopied] = useState<string | null>(null);

  const updateFromRgb = useCallback((newRgb: RGB) => {
    setRgb(newRgb);
    setHex(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
    setHsl(rgbToHsl(newRgb.r, newRgb.g, newRgb.b));
  }, []);

  const updateFromHex = useCallback((newHex: string) => {
    setHex(newHex);
    const parsed = hexToRgb(newHex);
    if (parsed) {
      setRgb(parsed);
      setHsl(rgbToHsl(parsed.r, parsed.g, parsed.b));
    }
  }, []);

  const updateFromHsl = useCallback((newHsl: HSL) => {
    setHsl(newHsl);
    const newRgb = hslToRgb(newHsl.h, newHsl.s, newHsl.l);
    setRgb(newRgb);
    setHex(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }, []);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };

  const reset = () => {
    updateFromRgb({ r: 66, g: 133, b: 244 });
  };

  const hexDisplay = rgbToHex(rgb.r, rgb.g, rgb.b);
  const rgbDisplay = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslDisplay = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  return (
    <div>
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* Color swatch */}
        <div
          className="mb-6 h-32 w-full rounded-lg border border-gray-300 shadow-inner dark:border-gray-600"
          style={{ backgroundColor: hexDisplay }}
        />

        {/* HEX input */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">HEX</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={hex}
              onChange={(e) => updateFromHex(e.target.value)}
              placeholder="#4285F4"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <button onClick={() => copyText(hexDisplay, "hex")} className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
              {copied === "hex" ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* RGB sliders */}
        <div className="mb-4">
          <div className="mb-1 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">RGB</label>
            <button onClick={() => copyText(rgbDisplay, "rgb")} className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
              {copied === "rgb" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-red-500">R</span>
              <input type="range" min="0" max="255" value={rgb.r} onChange={(e) => updateFromRgb({ ...rgb, r: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="255" value={rgb.r} onChange={(e) => updateFromRgb({ ...rgb, r: Math.min(255, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-green-500">G</span>
              <input type="range" min="0" max="255" value={rgb.g} onChange={(e) => updateFromRgb({ ...rgb, g: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="255" value={rgb.g} onChange={(e) => updateFromRgb({ ...rgb, g: Math.min(255, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-blue-500">B</span>
              <input type="range" min="0" max="255" value={rgb.b} onChange={(e) => updateFromRgb({ ...rgb, b: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="255" value={rgb.b} onChange={(e) => updateFromRgb({ ...rgb, b: Math.min(255, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          </div>
        </div>

        {/* HSL sliders */}
        <div className="mb-4">
          <div className="mb-1 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">HSL</label>
            <button onClick={() => copyText(hslDisplay, "hsl")} className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
              {copied === "hsl" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-gray-700 dark:text-gray-300">H</span>
              <input type="range" min="0" max="360" value={hsl.h} onChange={(e) => updateFromHsl({ ...hsl, h: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="360" value={hsl.h} onChange={(e) => updateFromHsl({ ...hsl, h: Math.min(360, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-gray-700 dark:text-gray-300">S</span>
              <input type="range" min="0" max="100" value={hsl.s} onChange={(e) => updateFromHsl({ ...hsl, s: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="100" value={hsl.s} onChange={(e) => updateFromHsl({ ...hsl, s: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-sm font-medium text-gray-700 dark:text-gray-300">L</span>
              <input type="range" min="0" max="100" value={hsl.l} onChange={(e) => updateFromHsl({ ...hsl, l: parseInt(e.target.value) })} className="flex-1" />
              <input type="number" min="0" max="100" value={hsl.l} onChange={(e) => updateFromHsl({ ...hsl, l: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })} className="w-16 rounded border border-gray-300 px-2 py-1 text-center text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
            </div>
          </div>
        </div>

        <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
          Reset
        </button>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
          <li>Enter a HEX color code, or adjust the RGB or HSL sliders.</li>
          <li>All three formats update in real-time as you change any value.</li>
          <li>View the live color preview at the top of the tool.</li>
          <li>Click &ldquo;Copy&rdquo; next to any format to copy it to your clipboard.</li>
          <li>Click &ldquo;Reset&rdquo; to return to the default color.</li>
        </ol>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <p className="text-gray-700 dark:text-gray-300">
          The Color Converter provides real-time bidirectional conversion between HEX, RGB, and HSL color formats.
          It features a large color preview swatch and interactive sliders for precise color adjustment. All conversion
          formulas are implemented accurately for professional use. The tool is essential for web developers, designers,
          and anyone working with digital colors.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What color formats are supported?</h3>
            <p className="text-gray-700 dark:text-gray-300">HEX (#RRGGBB), RGB (0-255 per channel), and HSL (Hue 0-360, Saturation 0-100%, Lightness 0-100%).</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Are the conversions accurate?</h3>
            <p className="text-gray-700 dark:text-gray-300">Yes, the conversion formulas follow the standard mathematical definitions. Minor rounding may occur when converting between formats.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I use this for CSS?</h3>
            <p className="text-gray-700 dark:text-gray-300">Absolutely! The output formats are ready to paste directly into CSS. Use the copy buttons for convenience.</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100">What is HSL?</h3>
            <p className="text-gray-700 dark:text-gray-300">HSL stands for Hue, Saturation, and Lightness. It is often more intuitive than RGB for selecting colors because you can easily adjust brightness and saturation independently.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
