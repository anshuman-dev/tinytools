import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TinyTools — Free Online Tools, No Upload Required",
  description: "Free online tools that run entirely in your browser. No file uploads, no account needed. Compress images, format JSON, count words, generate passwords, encode Base64.",
};

const tools = [
  {
    slug: "compress-image",
    title: "Image Compressor",
    description: "Compress JPG, PNG, WebP images without losing quality. Runs in your browser — files never uploaded.",
    icon: "🖼️",
    badge: "Popular",
  },
  {
    slug: "json-formatter",
    title: "JSON Formatter",
    description: "Format, validate, and minify JSON. Instantly highlights syntax errors.",
    icon: "{ }",
    badge: null,
  },
  {
    slug: "word-counter",
    title: "Word Counter",
    description: "Count words, characters, sentences, and estimated reading time in real time.",
    icon: "📝",
    badge: null,
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    description: "Generate cryptographically strong passwords. Choose length and character sets.",
    icon: "🔐",
    badge: null,
  },
  {
    slug: "base64",
    title: "Base64 Encoder / Decoder",
    description: "Encode text or files to Base64, or decode Base64 strings instantly.",
    icon: "⇄",
    badge: null,
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Free Online Tools</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Everything runs in your browser. No file uploads, no account, no tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group relative border border-gray-200 rounded-xl p-6 hover:border-gray-400 hover:shadow-sm transition-all"
          >
            {tool.badge && (
              <span className="absolute top-4 right-4 text-xs font-medium bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                {tool.badge}
              </span>
            )}
            <div className="text-2xl mb-3 font-mono">{tool.icon}</div>
            <h2 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
              {tool.title}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
