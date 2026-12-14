import { useState } from "react";
import Button from "./Button";
import Number from "./Number";
import SetNumber from "./SetNumber";

const Counter = () => {
  const [number, setNumber] = useState(0);
  return (
    <div className="grid place-items-center h-dvh">
      <div className="h-110 w-80  border-2 p-5 flex flex-col justify-around">
        <Number number={number} />
        <Button onSetNumber={setNumber} number={number} />
        <SetNumber onSetNumber={setNumber} number={number} />
      </div>
    </div>
  );
};

export default Counter;
