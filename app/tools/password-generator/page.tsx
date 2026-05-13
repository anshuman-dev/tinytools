import type { Metadata } from "next";
import PasswordGeneratorClient from "./_client";

export const metadata: Metadata = {
  title: "Strong Password Generator — Free & Secure",
  description: "Generate cryptographically strong random passwords online for free. Choose length and character types. Nothing is sent to any server.",
};

export default function Page() {
  return <PasswordGeneratorClient />;
}
