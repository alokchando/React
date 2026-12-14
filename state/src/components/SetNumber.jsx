import { useState } from "react";
import From from "./From";
import FromButtons from "./FromButtons";

const SetNumber = ({ onSetNumber }) => {
  const [formNumber, setFormNumber] = useState(0);

  const handleSet = (e) => {
    e.preventDefault();
    if (!formNumber) return;
    onSetNumber(formNumber);
    setFormNumber(0);
  };

  return (
    <form className="flex justify-between" onSubmit={handleSet}>
      <From formNumber={formNumber} OnSetFormNumber={setFormNumber} />
      <FromButtons />
    </form>
  );
};

export default SetNumber;
