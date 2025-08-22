export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold text-blue-900">Tailwind Test</h1>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-blue-800 mb-4">AAA Colors</h2>

          <div className="grid grid-cols-4 gap-4">
            <div className="bg-blue-900 text-white p-4 rounded">Blue 900</div>
            <div className="bg-blue-800 text-white p-4 rounded">Blue 800</div>
            <div className="bg-blue-700 text-white p-4 rounded">Blue 700</div>
            <div className="bg-red-600 text-white p-4 rounded">Red 600</div>
          </div>

          <div className="mt-4 space-x-2">
            <button className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-900">
              Primary Button
            </button>
            <button className="bg-white text-blue-800 border-2 border-blue-800 px-4 py-2 rounded hover:bg-blue-50">
              Secondary Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}