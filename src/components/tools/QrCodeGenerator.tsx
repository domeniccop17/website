"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import QRCode from "qrcode";

export default function QrCodeGenerator() {
  const [text, setText] = useState("");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [size, setSize] = useState("300");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");

  const generateQR = useCallback(async () => {
    if (!text.trim() || !canvasRef.current) {
      setError("");
      return;
    }

    try {
      await QRCode.toCanvas(canvasRef.current, text, {
        width: parseInt(size, 10) || 300,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
        errorCorrectionLevel: "M",
      });
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate QR code");
    }
  }, [text, fgColor, bgColor, size]);

  useEffect(() => {
    const timeout = setTimeout(generateQR, 300);
    return () => clearTimeout(timeout);
  }, [generateQR]);

  const downloadPng = () => {
    if (!canvasRef.current || !text.trim()) return;
    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const reset = () => {
    setText("");
    setFgColor("#000000");
    setBgColor("#ffffff");
    setSize("300");
    setError("");
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label htmlFor="qr-text" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Text or URL
              </label>
              <textarea
                id="qr-text"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter a URL, text, email, or phone number..."
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="qr-fg" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Foreground
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-fg"
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    className="h-10 w-10 cursor-pointer rounded border border-gray-300 dark:border-gray-700"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{fgColor}</span>
                </div>
              </div>

              <div>
                <label htmlFor="qr-bg" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Background
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="qr-bg"
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-10 w-10 cursor-pointer rounded border border-gray-300 dark:border-gray-700"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{bgColor}</span>
                </div>
              </div>

              <div>
                <label htmlFor="qr-size" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Size (px)
                </label>
                <select
                  id="qr-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                >
                  <option value="150">150</option>
                  <option value="200">200</option>
                  <option value="300">300</option>
                  <option value="400">400</option>
                  <option value="500">500</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                Reset
              </button>
              {text.trim() && (
                <button onClick={downloadPng} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                  Download PNG
                </button>
              )}
            </div>
          </div>

          {/* QR Code Display */}
          <div className="flex items-center justify-center">
            <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-white">
              {text.trim() ? (
                <canvas ref={canvasRef} />
              ) : (
                <div className="flex h-[300px] w-[300px] items-center justify-center text-gray-400">
                  <p className="text-center text-sm">Enter text or a URL to generate a QR code</p>
                </div>
              )}
              {!text.trim() && <canvas ref={canvasRef} className="hidden" />}
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Type or paste a URL, text, email address, or phone number into the text field.</li>
            <li>The QR code generates automatically as you type.</li>
            <li>Optionally customize the foreground color, background color, and size.</li>
            <li>Click Download PNG to save the QR code as an image file.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            QR codes (Quick Response codes) were invented in 1994 by Denso Wave, a subsidiary of Toyota, to track automotive parts during manufacturing. This generator creates standard QR codes with medium error correction (Level M), which can recover about 15% of damaged data. The codes follow the ISO/IEC 18004 standard and are compatible with all modern smartphone cameras and QR reader apps. QR codes can encode up to 4,296 alphanumeric characters, making them suitable for URLs, contact information, Wi-Fi credentials, and more.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "What can I encode in a QR code?", a: "You can encode any text including URLs, email addresses, phone numbers, Wi-Fi passwords, plain text, and vCard contact information. Most smartphones will automatically recognize URLs and offer to open them." },
            { q: "What size should I use?", a: "For screen display, 300px is a good default. For printing, use 400-500px or larger. The QR code should be at least 2cm x 2cm (about 0.8 inches) when printed to ensure reliable scanning." },
            { q: "Can I change the colors?", a: "Yes. Use the color pickers to set foreground and background colors. For best scanning reliability, maintain high contrast between the two colors. Dark foreground on light background works best." },
            { q: "What is error correction?", a: "QR codes include redundant data for error recovery. This tool uses Level M, which recovers up to 15% of data if the code is partially damaged or obscured. Higher levels allow more damage tolerance but create denser codes." },
            { q: "Is the QR code generated locally?", a: "Yes. The QR code is generated entirely in your browser using the qrcode library. No data is sent to any external server." },
            { q: "How long do QR codes last?", a: "QR codes do not expire. They are simply encoded data. However, if the QR code points to a URL, the link itself may become unavailable over time." },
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
