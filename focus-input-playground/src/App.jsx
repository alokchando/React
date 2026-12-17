import { useRef } from "react";
import CustomInput from "./components/CustomInput";

function App() {
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);

  // focus
  const handleFocusName = () => {
    nameInputRef.current.focus();
  };
  const handleFocusEmail = () => {
    emailInputRef.current.focus();
  };

  // Clear Name
  const handleClearName = () => {
    nameInputRef.current.value = "";
  };

  // Show Name
  const handleShowName = () => {
    alert(nameInputRef.current.value);
  };

  return (
    <div className="grid h-screen place-items-center">
      <div className="flex flex-col gap-4">
        <div className="w-200 border-2 p-10">
          <CustomInput
            label="Name"
            placeholder="Type Name..."
            ref={nameInputRef}
          />
          <CustomInput
            label="Email"
            placeholder="Type Email..."
            ref={emailInputRef}
          />
        </div>
        <div className="flex gap-3.5">
          <button
            onClick={handleFocusName}
            className="rounded-lg border-2 px-4 py-2"
          >
            Focus Name
          </button>
          <button
            onClick={handleFocusEmail}
            className="rounded-lg border-2 px-4 py-2"
          >
            Focus Email
          </button>
          <button
            onClick={handleClearName}
            className="rounded-lg border-2 px-4 py-2"
          >
            Clear Name
          </button>
          <button
            onClick={handleShowName}
            className="rounded-lg border-2 px-4 py-2"
          >
            Show Name
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
