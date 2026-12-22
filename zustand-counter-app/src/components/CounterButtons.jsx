import { useCounterStore } from "../store/useCounterStore";

function CounterButtons() {
  const increase = useCounterStore((state)=>state.increase)
  const decrease = useCounterStore((state)=>state.decrease)
  const reset = useCounterStore((state)=>state.reset)
 

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3">
        <button
          onClick={decrease}
          className="flex-1 rounded-lg bg-gray-900 px-4 py-3 text-white hover:bg-gray-700"
        >
          - Decrease
        </button>

        <button
          onClick={increase}
          className="flex-1 rounded-lg bg-gray-900 px-4 py-3 text-white hover:bg-gray-700"
        >
          + Increase
        </button>
      </div>

      <button
        onClick={reset}
        className="rounded-lg bg-red-600 px-4 py-3 text-white hover:bg-red-700"
      >
        Reset
      </button>
    </div>
  );
}

export default CounterButtons;