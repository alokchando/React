function ProductCard({ product, onAddToCart }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <h2 className="mt-2 text-lg font-semibold text-gray-800">
        {product.name}
      </h2>

      <p className="mt-2 text-xl font-bold text-gray-900">
        ${product.price}
      </p>

      <button
        className="mt-4 w-full rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;