function Button({
  text = "Click Me",
  color = "primary",
  onClick,
  size = "medium",
  disabled = false,
}) {
  const colors = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    success: "bg-green-500 hover:bg-green-600 text-white",
    warning: "bg-yellow-500 hover:bg-yellow-600 text-white",
  };
  const sizes = {
    small: "text-sm px-3 py-1",
    medium: "text-base px-6 py-2",
    large: "text-lg px-8 py-3",
    "extra-large": "text-xl px-8 py-6",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg font-medium transition-all duration-300 flex items-center justify-center
        ${colors[color]}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {text}
    </button>
  );
}

export default Button;
