const colorClasses = {
  blue: "border-blue-500",
  green: "border-green-500",
  purple: "border-purple-500",
  red: "border-red-500",
};

function Card({ children, title, color = "blue" }) {

  return (
    <div className={` border ${colorClasses[color]} w-60 h-60 flex flex-col gap-2 items-center justify-center`}>
        <h1 className="text-3xl">Card</h1>
      {title && <h1 className="mb-4 text-xl font-bold">{title}</h1>}
      <h1>{title}</h1>
      {children}
    </div>
  );
}

export default Card;
