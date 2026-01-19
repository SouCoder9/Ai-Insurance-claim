export default function UploadCard({ children, title = "Submit Your Claim" }) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card border border-gray-200 rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{title}</h2>
        {children}
      </div>
    </div>
  );
}