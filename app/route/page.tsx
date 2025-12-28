'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

// Define the structure of the response from the backend
interface RouteResponse {
  matchedShops: { [key: string]: [number, number] };
  route: string[];
}

// Main application component
const App: React.FC = () => {
  const router = useRouter();
  // State to manage the user's list of items
  const [items, setItems] = useState<string[]>(['coffee', 'book', 'shoes']);
  // State for the text input field
  const [inputValue, setInputValue] = useState<string>('');
  // State to store the response from the FastAPI backend
  const [routeResponse, setRouteResponse] = useState<RouteResponse | null>(null);
  // State to handle loading status during API calls
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // State to store any errors that occur
  const [error, setError] = useState<string | null>(null);

  // --- Event Handlers ---

  /**
   * Handles adding a new item to the list.
   * Prevents adding empty or duplicate items.
   */
  const handleAddItem = () => {
    if (inputValue.trim() && !items.find(item => item.toLowerCase() === inputValue.trim().toLowerCase())) {
      setItems([...items, inputValue.trim()]);
      setInputValue(''); // Clear input after adding
    }
  };

  /**
   * Handles key presses in the input field.
   * Adds an item when the "Enter" key is pressed.
   * @param {React.KeyboardEvent<HTMLInputElement>} e - The keyboard event.
   */
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  /**
   * Removes an item from the list by its index.
   * @param {number} indexToRemove - The index of the item to remove.
   */
  const handleRemoveItem = (indexToRemove: number) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  /**
   * Fetches the optimal route from the FastAPI backend.
   * Manages loading and error states.
   */
  const handleFindRoute = async () => {
    if (items.length === 0) {
      setError("Please add at least one item to your shopping list.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setRouteResponse(null);

    try {
      // Make a POST request to the FastAPI endpoint
      const response = await fetch('http://127.0.0.1:8000/match-and-route', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: items }),
      });

      if (!response.ok) {
        // Handle non-successful responses (e.g., 404 Not Found)
        const errorData = await response.json();
        throw new Error(errorData.detail || `Error: ${response.statusText}`);
      }

      const data: RouteResponse = await response.json();
      setRouteResponse(data);

    } catch (err: any) {
      // Handle network errors or errors from the backend
      setError(err.message || 'An unexpected error occurred. Is the backend server running?');
      console.error("Fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Render Method ---

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 max-w-4xl">

        {/* Header */}
        <header className="text-center mb-8">
          <button
           onClick={() => router.push('/')}
           className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 text-gray-700 hover:bg-gray-300 font-semibold px-4 py-2 rounded-lg shadow-sm transition"
            >
           ⬅ Home
         </button>
          <h1 className="text-4xl font-bold text-gray-900">Mall Navigator</h1>
          <p className="text-lg text-gray-600 mt-2">Find the quickest path for your shopping spree!</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Input and Shopping List */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Your Shopping List</h2>
            
            {/* Input Form */}
            <div className="flex space-x-2 mb-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., shirt, phone, pizza"
                className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              />
              <button
                onClick={handleAddItem}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow"
              >
                Add
              </button>
            </div>

            {/* Display Shopping List */}
            <div className="space-y-2">
              {items.length > 0 ? (
                items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center bg-gray-100 p-3 rounded-lg">
                    <span className="capitalize">{item}</span>
                    <button
                      onClick={() => handleRemoveItem(index)}
                      className="text-red-500 hover:text-red-700 font-bold transition-colors"
                    >
                      &times;
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Your list is empty. Add items above.</p>
              )}
            </div>

            {/* Find Route Button */}
            <div className="mt-6">
              <button
                onClick={handleFindRoute}
                disabled={isLoading || items.length === 0}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Finding...' : 'Find Optimal Route'}
              </button>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Your Optimized Route</h2>
            
            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            )}
            
            {/* Response Display */}
            {routeResponse && !isLoading && (
              <div className="space-y-6">
                {/* Optimal Route */}
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-700">Stop-by-Stop Path:</h3>
                  <ol className="list-decimal list-inside space-y-2 bg-gray-50 p-4 rounded-lg">
                    {routeResponse.route.map((shopName, index) => (
                      <li key={index} className="text-lg">
                        <span className="font-semibold">{shopName}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Matched Shops */}
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-700">Shop Details:</h3>
                  <ul className="space-y-2">
                    {Object.entries(routeResponse.matchedShops).map(([shop, coords]) => (
                      <li key={shop} className="bg-gray-50 p-3 rounded-lg">
                        <span className="font-semibold">{shop}</span>
                        <span className="text-gray-500 ml-2">(Location: {coords.join(', ')})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Initial State Message */}
            {!routeResponse && !isLoading && !error && (
              <div className="text-center text-gray-500 pt-10">
                <p>Your route will appear here once you submit your list.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
