import { useState } from "react";
import Card from "./Card";
import AddToQueueCard from "./AddToQueueCard";

const QueueManagement = () => {
  const [data, setdata] = useState([]);

  const handleForm = (service) => {
    setdata((prev) => [...prev, service]);
  };

  const handleServe = (id) => {
    setdata((prev) =>
      prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
    );
  };

  const handleRemove = (id) => {
    setdata((prev) => prev.filter((i) => i.id !== id));
  };

  const row = data.map((customer) => (
    <Card
      key={customer.id}
      data={customer}
      OnhandleServe={handleServe}
      OnhandleRemove={handleRemove}
    />
  ));

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-5">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-center mb-8">
          Queue Management System
        </h1>

        <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
          <div className="w-full md:w-80 shrink-0">
            <AddToQueueCard onHandleForm={handleForm} />
          </div>

          <div className="w-full md:flex-1">
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <h2 className="text-xl font-bold">Customer Queue</h2>
            </div>

            <div className="flex flex-col gap-3 max-h-112.5 overflow-y-auto">
              {row}

              {data.length === 0 && (
                <p className="border border-black rounded-md p-6 text-center">
                  No customers in the queue.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueueManagement;
