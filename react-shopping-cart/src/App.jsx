import Cart from "./components/Cart";
import ProductCard from "./components/ProductCard";
import products from "./data/products";
import { useCart } from "./hooks/useCart";

function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Shopping Cart
          </h1>
          <p className="mt-2 text-gray-500">
            Find your favorite products and add them to your cart.
          </p>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Products Section */}
          <section className="lg:col-span-2">
            <h2 className="mb-5 text-xl font-semibold text-gray-800">
              Our Products
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </section>

          {/* Cart Section */}
          <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold text-gray-800">
              Your Cart
            </h2>

            <Cart
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              total={total}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}

export default App;
