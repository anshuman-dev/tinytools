import type { Metadata } from "next";
import CompressImageClient from "./_client";

export const metadata: Metadata = {
  title: "Free Image Compressor — No Upload Required",
  description: "Compress JPG, PNG, WebP images online for free. Runs in your browser — images never leave your device. No signup needed.",
};

export default function Page() {
  return <CompressImageClient />;
}
