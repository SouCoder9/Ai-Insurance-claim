export default function ProgressLoader({ progress, message = "Processing..." }) {
  return (
    <div className="flex flex-col items-center space-y-4 py-8">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
        <div
          className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"
          style={{
            animation: 'spin 1s linear infinite',
          }}
        ></div>
      </div>
      <div className="text-center">
        <p className="text-gray-700 font-medium">{message}</p>
        {progress !== undefined && (
          <p className="text-sm text-gray-500 mt-1">{progress}% complete</p>
        )}
      </div>
      {progress !== undefined && (
        <div className="w-full max-w-xs bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}