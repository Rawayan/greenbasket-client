
import { ShoppingBasket, Leaf, Truck } from "lucide-react";

function App() {
  return (
    <main className="min-h-screen bg-[#f7faf5] flex flex-col items-center justify-center px-5 py-12">

      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 md:p-12 shadow-xl shadow-green-900/5 text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100">
          <ShoppingBasket className="h-11 w-11 text-green-700" />
        </div>

        <div className="mb-3 flex items-center justify-center gap-2 text-green-700">
          <Leaf size={18} />
          <span className="font-semibold tracking-widest uppercase text-sm">
            Fresh & Natural
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-green-900">
          GreenBasket
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Smart Grocery Marketplace & Delivery System
        </p>

        <div className="my-8 h-px bg-gray-100" />

        <div className="flex items-center justify-center gap-3 text-green-700">
          <Truck size={22} />
          <span className="font-medium">
            Fresh groceries, delivered to your doorstep.
          </span>
        </div>

        <div className="mt-8 inline-flex rounded-full bg-green-50 px-5 py-2 text-sm font-semibold text-green-800">
          Frontend initialized successfully
        </div>

      </div>

      <p className="mt-8 text-sm text-gray-500">
        GreenBasket © 2026
      </p>

    </main>
  );
}

export default App;
