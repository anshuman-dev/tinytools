import type { Metadata } from "next";
import WordCounterClient from "./_client";

export const metadata: Metadata = {
  title: "Word Counter Online — Count Words, Characters & Reading Time",
  description: "Free online word counter. Count words, characters, sentences, paragraphs, and estimate reading time in real time. No ads, no signup.",
};

export default function Page() {
  return <WordCounterClient />;
}
