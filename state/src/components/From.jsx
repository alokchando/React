const From = ({ formNumber, OnSetFormNumber }) => {
  return (
    <input
      type="number"
      placeholder="Enter a number"
      className=" border-2 rounded px-3 py-2 outline-none"
      value={formNumber}
      onChange={(e) => OnSetFormNumber(Number(e.target.value))}
    />
  );
};

export default From;
