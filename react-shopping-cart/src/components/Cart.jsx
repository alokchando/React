import CartItem from "./CartItem";

function Cart({ cart, onUpdateQuantity, onRemove, total }) {
  if (!cart.length) {
    return (
      <div className="rounded-xl border p-6 text-center">
        <h2 className="text-xl font-bold">Your Cart is Empty</h2>
        <p className="mt-2 text-gray-500">Add some products to your cart.</p>
      </div>
    );
  }
  const cartProducts = cart.map((item) => (
    <CartItem
      key={item.id}
      item={item}
      onUpdateQuantity={onUpdateQuantity}
      onRemove={onRemove}
    />
  ));
  return (
    <div className="rounded-xl border p-5 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold">Shopping Cart</h2>

      {/* Cart Products */}
      {cartProducts}

      {/* Total Price */}
      <div className="mt-5 flex items-center justify-between">
        <h3 className="text-lg font-bold">Total:</h3>
        <p className="text-xl font-bold">${total}</p>
      </div>

      {/* Checkout Button */}
      <button className="mt-5 w-full rounded-lg bg-black py-3 text-white hover:bg-gray-800">
        Checkout
      </button>
    </div>
  );
}

export default Cart;
