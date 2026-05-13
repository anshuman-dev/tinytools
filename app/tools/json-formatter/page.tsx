import type { Metadata } from "next";
import JsonFormatterClient from "./_client";

export const metadata: Metadata = {
  title: "JSON Formatter & Validator — Free Online",
  description: "Format, prettify, validate, and minify JSON online for free. Instantly highlights syntax errors. No data sent to any server.",
};

export default function Page() {
  return <JsonFormatterClient />;
}
