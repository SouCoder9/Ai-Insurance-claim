import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="bg-background py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">
          AI Insurance Claims Platform
        </h1>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
          Upload your documents and let AI process your claim in minutes. Fast, accurate, and hassle-free.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/submit"
            className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
          >
            Submit a Claim
          </Link>
          <Link
            href="/dashboard"
            className="bg-card text-primary px-8 py-4 rounded-lg font-semibold text-lg border-2 border-primary hover:bg-gray-50 transition-colors"
          >
            View Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}