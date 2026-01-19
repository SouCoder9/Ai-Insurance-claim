import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <div className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our streamlined process makes insurance claims simple and efficient
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="text-4xl mb-4">📄</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Upload Documents</h3>
              <p className="text-gray-600">Easily upload police reports, estimates, and damage images.</p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">AI Processing</h3>
              <p className="text-gray-600">Our AI analyzes your documents for quick and accurate results.</p>
            </div>
            <div className="bg-card p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Instant Results</h3>
              <p className="text-gray-600">Get your claim processed in minutes, not days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}