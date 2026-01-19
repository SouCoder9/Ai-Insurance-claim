export default function ResultCard({ result, title = "AI Analysis Results" }) {
  if (!result) return null;

  return (
    <div className="bg-card border border-gray-200 rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="bg-background rounded-md p-4 border border-gray-100">
        <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
          {typeof result === 'string' ? result : JSON.stringify(result, null, 2)}
        </pre>
      </div>
    </div>
  );
}