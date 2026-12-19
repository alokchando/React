function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b p-4">
      {/* Product Information */}
      <div>
        <h2 className="font-semibold">{item.name}</h2>
        <p className="text-sm text-gray-500">${item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="rounded bg-gray-200 px-3 py-1"
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="rounded bg-gray-200 px-3 py-1"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500"
      ></button>
    </div>
  );
}

export default CartItem;
