const Card = ({ data, OnhandleServe, OnhandleRemove }) => {
  return (
    <div className="flex items-center justify-between w-full max-w-md border-2 border-black rounded-md p-4 gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-lg">{data.name}</p>
        <p className="text-sm text-gray-600">{data.option}</p>
        <p className="text-sm font-medium">
          Status: {data.done ? "Done" : "Waiting"}
        </p>
      </div>

      <div className="flex gap-2">
        {!data.done && (
          <button
            className="border-2 border-black px-3 py-1.5 rounded hover:bg-black hover:text-white transition"
            onClick={() => OnhandleServe(data.id)}
          >
            Serve
          </button>
        )}

        <button
          className="border-2 border-black px-3 py-1.5 rounded hover:bg-black hover:text-white transition"
          onClick={() => OnhandleRemove(data.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default Card;
