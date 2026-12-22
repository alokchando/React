import CounterValue from "./components/CounterValue";
import CounterButtons from "./components/CounterButtons";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h2 className="mb-8 text-2xl font-bold text-gray-800">
          Zustand Counter
        </h2>

        <CounterValue />
        <CounterButtons />
      </div>
    </div>
  );
}

export default App;
