import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-card border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <Link href="/" className="font-semibold text-xl text-primary">AI Insurance Claims</Link>
      <div className="space-x-8">
        <Link href="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
        <Link href="/submit" className="text-gray-600 hover:text-primary transition-colors">Submit Claim</Link>
        <Link href="/dashboard" className="text-gray-600 hover:text-primary transition-colors">Dashboard</Link>
      </div>
    </nav>
  );
}