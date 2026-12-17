import { forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput(
  { label, placeholder },
  ref,
) {
  return (
    <div className="mb-4">
      <label className="mb-2 block font-medium">{label}</label>

      <input
        ref={ref}
        placeholder={placeholder}
        className="w-full rounded border p-3"
      />
    </div>
  );
});

export default CustomInput;
