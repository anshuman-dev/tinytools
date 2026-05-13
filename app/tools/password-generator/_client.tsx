"use client";
import { useState, useCallback } from "react";

const SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

function generatePassword(length: number, opts: Record<keyof typeof SETS, boolean>) {
  const charset = Object.entries(opts)
    .filter(([, v]) => v)
    .map(([k]) => SETS[k as keyof typeof SETS])
    .join("");
  if (!charset) return "";
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, (n) => charset[n % charset.length]).join("");
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({ uppercase: true, lowercase: true, numbers: true, symbols: false });
  const [password, setPassword] = useState(() => generatePassword(16, { uppercase: true, lowercase: true, numbers: true, symbols: false }));
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const generate = useCallback(() => {
    const p = generatePassword(length, opts);
    setPassword(p);
    setHistory((h) => [p, ...h.slice(0, 4)]);
    setCopied(false);
  }, [length, opts]);

  function copy() {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function strength() {
    let score = 0;
    if (opts.uppercase) score++;
    if (opts.lowercase) score++;
    if (opts.numbers) score++;
    if (opts.symbols) score++;
    if (length >= 16) score++;
    if (length >= 24) score++;
    if (score <= 2) return { label: "Weak", color: "text-red-500" };
    if (score <= 4) return { label: "Good", color: "text-yellow-500" };
    return { label: "Strong", color: "text-green-600" };
  }

  const s = strength();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Password Generator</h1>
      <p className="text-gray-500 mb-8">
        Generate cryptographically strong passwords using your browser&apos;s secure random API.
      </p>

      <div className="border border-gray-200 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-1">
          <code className="flex-1 text-lg font-mono tracking-widest break-all">{password}</code>
          <button
            onClick={copy}
            className="shrink-0 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <p className={`text-sm font-medium ${s.color}`}>{s.label}</p>
      </div>

      <div className="space-y-5 mb-6">
        <div>
          <label className="text-sm font-medium text-gray-700">Length: {length}</label>
          <input
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full mt-1 accent-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {(Object.keys(SETS) as (keyof typeof SETS)[]).map((key) => (
            <label key={key} className="flex items-center gap-2 text-sm cursor-pointer select-none">
              <input
                type="checkbox"
                checked={opts[key]}
                onChange={(e) => setOpts((o) => ({ ...o, [key]: e.target.checked }))}
                className="accent-blue-600"
              />
              <span className="capitalize">{key}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={generate}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
      >
        Generate Password
      </button>

      {history.length > 1 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium text-gray-700 mb-2">Recent passwords</h2>
          <div className="space-y-1">
            {history.slice(1).map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <code className="flex-1 font-mono text-gray-500 truncate">{p}</code>
                <button
                  onClick={() => { navigator.clipboard.writeText(p); }}
                  className="text-xs text-gray-400 hover:text-gray-600"
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
