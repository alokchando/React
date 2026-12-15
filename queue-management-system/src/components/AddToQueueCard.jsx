import { useState } from "react";

const AddToQueueCard = ({ onHandleForm }) => {
  const [name, setName] = useState("");
  const [option, setOption] = useState("");

  const formdata = (e) => {
    e.preventDefault();

    if (!name.trim() || !option) return;

    const customer = {
      id: Date.now(),
      name: name.trim(),
      option: option,
      done: false,
    };

    onHandleForm(customer);

    setName("");
    setOption("");
  };

  return (
    <div className="border-2 border-black p-5 rounded-md w-full md:w-80">
      <h2 className="text-xl font-bold mb-4">Add Customer</h2>

      <form onSubmit={formdata} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            placeholder="Enter customer name"
            onChange={(e) => setName(e.target.value)}
            className="border border-black rounded px-3 py-2 outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="service">Service:</label>
          <select
            id="service"
            value={option}
            onChange={(e) => setOption(e.target.value)}
            className="border border-black rounded px-3 py-2 outline-none bg-white"
          >
            <option value="">Select Service</option>
            <option value="consultation">Consultation</option>
            <option value="payment">Payment</option>
            <option value="support">Support</option>
          </select>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 border border-black rounded px-3 py-2 hover:bg-gray-100"
        >
          Add Customer
        </button>
      </form>
    </div>
  );
};

export default AddToQueueCard;
