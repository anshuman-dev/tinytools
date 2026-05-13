"use client";
import { useState, useMemo } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
    const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const readingTime = Math.ceil(words / 200);
    return { words, chars, charsNoSpace, sentences, paragraphs, readingTime };
  }, [text]);

  const statItems = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.chars },
    { label: "Characters (no spaces)", value: stats.charsNoSpace },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Reading time", value: `~${stats.readingTime} min` },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Word Counter</h1>
      <p className="text-gray-500 mb-8">
        Count words, characters, sentences, and reading time in real time.
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing or paste your text here..."
        className="w-full h-64 border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-400 resize-none"
      />

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {statItems.map((item) => (
          <div key={item.label} className="border border-gray-200 rounded-xl p-4">
            <div className="text-2xl font-bold text-blue-600">{item.value}</div>
            <div className="text-xs text-gray-500 mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      {text.length > 0 && (
        <button
          onClick={() => setText("")}
          className="mt-4 text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
