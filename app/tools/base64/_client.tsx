"use client";
import { useState } from "react";

type Mode = "encode" | "decode";

export default function Base64Tool() {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function process(value: string, m: Mode) {
    setError("");
    if (!value) { setOutput(""); return; }
    try {
      if (m === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(value))));
      } else {
        setOutput(decodeURIComponent(escape(atob(value))));
      }
    } catch {
      setError(m === "decode" ? "Invalid Base64 string" : "Encoding failed");
      setOutput("");
    }
  }

  function handleInput(value: string) {
    setInput(value);
    process(value, mode);
  }

  function switchMode() {
    const next: Mode = mode === "encode" ? "decode" : "encode";
    setMode(next);
    setInput(output);
    process(output, next);
  }

  function copy() {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Base64 Encoder / Decoder</h1>
      <p className="text-gray-500 mb-8">Encode text to Base64 or decode Base64 strings instantly.</p>

      <div className="flex items-center gap-3 mb-6">
        <div className="flex bg-gray-100 rounded-lg p-1 text-sm">
          <button
            onClick={() => { setMode("encode"); process(input, "encode"); }}
            className={`px-4 py-1.5 rounded-md font-medium transition-colors ${mode === "encode" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}
          >
            Encode
          </button>
          <button
            onClick={() => { setMode("decode"); process(input, "decode"); }}
            className={`px-4 py-1.5 rounded-md font-medium transition-colors ${mode === "decode" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}
          >
            Decode
          </button>
        </div>
        {output && (
          <button
            onClick={switchMode}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ⇄ Swap
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {mode === "encode" ? "Plain text" : "Base64 string"}
          </label>
          <textarea
            value={input}
            onChange={(e) => handleInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 to decode..."}
            className="w-full h-64 font-mono text-sm border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-400 resize-none"
          />
        </div>
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {mode === "encode" ? "Base64 output" : "Decoded text"}
          </label>
          <textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            className="w-full h-64 font-mono text-sm border border-gray-200 rounded-lg p-3 bg-gray-50 resize-none focus:outline-none"
          />
          {output && (
            <button
              onClick={copy}
              className="absolute top-8 right-2 text-xs bg-white border border-gray-200 px-2 py-1 rounded hover:border-gray-400 transition-colors"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
