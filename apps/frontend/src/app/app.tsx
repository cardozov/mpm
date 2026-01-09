import { useHealth } from '../hooks';

export function App() {
  const { data: health, isLoading, error } = useHealth();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          MPM - Medical Personal Manager
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            API Status
          </h2>
          
          {isLoading && (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-800 font-medium">Error: {error.message}</p>
            </div>
          )}
          
          {health && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">Status:</span>
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  health.status === 'ok' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {health.status}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 font-medium">Database:</span>
                <span className={`px-2 py-1 rounded text-sm font-medium ${
                  health.database === 'connected' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {health.database}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
