import type { Metadata } from "next";
import Base64Client from "./_client";

export const metadata: Metadata = {
  title: "Base64 Encoder / Decoder — Free Online Tool",
  description: "Encode text to Base64 or decode Base64 strings instantly, free and online. All processing happens in your browser.",
};

export default function Page() {
  return <Base64Client />;
}
