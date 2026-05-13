"use client";
import { useState } from "react";

type Status = "idle" | "valid" | "error";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function format() {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setStatus("valid");
      setError("");
    } catch (e) {
      setStatus("error");
      setError((e as Error).message);
      setOutput("");
    }
  }

  function minify() {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setStatus("valid");
      setError("");
    } catch (e) {
      setStatus("error");
      setError((e as Error).message);
      setOutput("");
    }
  }

  function copy() {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">JSON Formatter</h1>
      <p className="text-gray-500 mb-8">Format, validate, and minify JSON instantly.</p>

      <div className="flex gap-2 mb-4">
        <button
          onClick={format}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Format / Prettify
        </button>
        <button
          onClick={minify}
          className="border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:border-gray-400 transition-colors"
        >
          Minify
        </button>
        {status !== "idle" && (
          <span
            className={`ml-2 self-center text-sm font-medium ${
              status === "valid" ? "text-green-600" : "text-red-500"
            }`}
          >
            {status === "valid" ? "Valid JSON" : "Invalid JSON"}
          </span>
        )}
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-2">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Input</label>
          <textarea
            value={input}
            onChange={(e) => { setInput(e.target.value); setStatus("idle"); }}
            placeholder='{"key": "value"}'
            className="w-full h-96 font-mono text-sm border border-gray-200 rounded-lg p-3 focus:outline-none focus:border-blue-400 resize-none"
          />
        </div>
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Output</label>
          <textarea
            value={output}
            readOnly
            placeholder="Formatted JSON will appear here..."
            className="w-full h-96 font-mono text-sm border border-gray-200 rounded-lg p-3 bg-gray-50 resize-none focus:outline-none"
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
    </div>
  );
}
