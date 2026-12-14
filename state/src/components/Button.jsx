import Decrease from "./Decrease";
import Increase from "./Increase";
import ResetBtn from "./ResetBtn";

const Button = ({ onSetNumber, number }) => {
  const increase = () => {
    onSetNumber(number + 1);
  };
  const decrease = () => {
    if (number > 0) {
      onSetNumber(number - 1);
    }
  };
  const reset = () => {
    onSetNumber(0);
  };
  return (
    <div className=" flex gap-2">
      <Increase OnIncrease={increase} />
      <Decrease OnDecrease={decrease} />
      <ResetBtn OnReset={reset} />
    </div>
  );
};

export default Button;
