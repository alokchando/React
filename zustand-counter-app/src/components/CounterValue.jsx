import { useCounterStore } from "../store/useCounterStore";

function CounterValue() {
  const count = useCounterStore((state)=>state.count)

  return (
    <div className="mb-8">
      <p className="text-sm text-gray-500">Current Count</p>

      <h1 className="mt-2 text-6xl font-bold text-gray-900">
        {count}
      </h1>
    </div>
  );
}

export default CounterValue;