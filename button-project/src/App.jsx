import { useState } from "react";
import Button from "./components/Button";

function App() {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setClickCount((prev) => prev + 1);
  };
  const handleDecrease = () => {
    if (!clickCount) return;
    setClickCount((prev) => prev - 1);
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Button Showcase
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Click any button to increase the count. To decrease the count, click
            the Decrease button.
          </p>
        </div>

        <div className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-5 text-center">
          <p className="text-sm text-gray-500">Total Clicks</p>
          <h2 className="mt-1 text-4xl font-bold text-gray-800">
            {clickCount}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Button text="Primary" color="primary" onClick={handleClick} />
          <Button text="Secondary" color="secondary" onClick={handleClick} />
          <Button text="Decrease" color="danger" onClick={handleDecrease} />
          <Button text="Success" color="success" onClick={handleClick} />
          <Button
            text="warning"
            color="warning"
            size="extra-large"
            onClick={handleClick}
          />
          <Button
            text="Success"
            color="success"
            disabled={true}
            size="small"
            onClick={handleClick}
          />
        </div>

        <button
          onClick={() => setClickCount(0)}
          className="mt-4 w-full rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
        >
          Reset Counter
        </button>
      </div>
    </div>
  );
}

export default App;
