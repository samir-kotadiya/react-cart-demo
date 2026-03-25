import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api/cartApi";
import { useRouteLoaderData } from "react-router-dom";

export default function MiniCart() {
  const { user } = useRouteLoaderData("root");
  const [cart, setCart] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const loadCart = () => {
    setCart(getCart(user.id));
  };

  useEffect(() => {
    loadCart();

    // 🔥 sync across tabs / actions
    window.addEventListener("storage", loadCart);
    return () => window.removeEventListener("storage", loadCart);
  }, []);

  const handleRemove = (id: string) => {
    removeFromCart(user.id, id);
    loadCart();
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="relative">
      {/* Cart Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="relative"
      >
        🛒

        {/* Badge */}
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-1 rounded-full">
            {cart.length}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white text-black shadow-lg rounded p-3 z-50">
          <h4 className="font-semibold mb-2">Cart</h4>

          {cart.length === 0 && (
            <p className="text-sm text-gray-500">Cart is empty</p>
          )}

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-2"
            >
              <div>
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-gray-500">
                  {item.quantity} × ₹{item.price}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500 text-xs"
              >
                ✕
              </button>
            </div>
          ))}

          {/* Total */}
          {cart.length > 0 && (
            <>
              <div className="border-t my-2"></div>
              <p className="text-sm font-semibold">
                Total: ₹ {total}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}