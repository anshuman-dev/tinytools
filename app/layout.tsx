import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "TinyTools — Free Online Tools", template: "%s | TinyTools" },
  description: "Free online tools that run in your browser. No upload, no signup, no ads. Compress images, format JSON, count words, and more.",
  keywords: ["free online tools", "image compressor", "json formatter", "word counter", "password generator", "base64 encoder"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <header className="border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg tracking-tight">
              TinyTools
            </Link>
            <nav className="hidden sm:flex gap-6 text-sm text-gray-500">
              <Link href="/tools/compress-image" className="hover:text-gray-900 transition-colors">Compress Image</Link>
              <Link href="/tools/json-formatter" className="hover:text-gray-900 transition-colors">JSON</Link>
              <Link href="/tools/word-counter" className="hover:text-gray-900 transition-colors">Word Count</Link>
              <Link href="/tools/password-generator" className="hover:text-gray-900 transition-colors">Password</Link>
              <Link href="/tools/base64" className="hover:text-gray-900 transition-colors">Base64</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
          <p>Everything runs in your browser — your files never leave your device.</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} TinyTools</p>
        </footer>
      </body>
    </html>
  );
}
