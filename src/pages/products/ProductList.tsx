import { useLoaderData, Link, useNavigate, useRouteLoaderData, useNavigation } from "react-router-dom";
import { getProductsPaginated, deleteProduct } from "../../api/productApi";
import { addToCart, removeFromCart } from "../../api/cartApi";

export const loader = async ({ request }: any) => {
  const url = new URL(request.url);
  const limit = Number(url.searchParams.get("limit")) || 3;

  const paginatedResponse = getProductsPaginated({ limit });

  // simulate API delay (5 sec)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return paginatedResponse;
};

export default function ProductList() {
  const { user } = useRouteLoaderData('root') as any;
  const { products, total, limit } = useLoaderData() as any;
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isLoadingMore = navigation.state === "loading";

  const removeProduct = (id: string) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    removeFromCart(user.id, id);
    deleteProduct(id);

    // refresh page
    navigate(0);
  };

  const handleAddToCart = (product: any) => {
    if (product.quantity <= 0) {
      alert("Out of stock");
      return;
    }

    addToCart(user.id, product);
    alert("Added to cart");

    // refresh page
    navigate(0);
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products ({total})</h1>
        {user?.role === "admin" ? (
          <Link
            to="/products/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
          >
            + Add Product
          </Link>
        ) : (
          <p>Login as Admin to add new product</p>
        )}
      </div>

      {/* Empty State */}
      {products.length === 0 && (
        <div className="text-center text-gray-500">
          No products found.
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p: any) => (
          <div
            key={p.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold">{p.name}</h3>

            <p className="text-gray-600 text-sm mt-1 line-clamp-2">
              {p.description}
            </p>

            <div className="mt-3 flex justify-between items-center">
              <span className="font-bold text-green-600">
                ₹ {p.price}
              </span>

              <span className="text-sm text-gray-500">
                Qty: {p.quantity}
              </span>
            </div>

            <div
              className=
              {`flex-1 py-1 rounded text-white ${p.quantity <= 0
                ? "bg-gray-400 cursor-not-allowed fsm block mt-2 text-center bg-green-500 text-white py-1 rounded hover:bg-green"
                : "fsm block mt-2 text-center bg-green-500 text-white py-1 rounded hover:bg-green"
                }`}
            >
              <button
                disabled={p.quantity <= 0}
                onClick={() => handleAddToCart(p)}
              >
                {p.quantity <= 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>

            {user?.role === "admin" && (
              <>
                <Link
                  to={`/products/${p.id}/edit`}
                  className="sm block mt-2 text-center bg-gray-800 text-white py-1 rounded hover:bg-black"
                >
                  Edit
                </Link>

                <p
                  onClick={() => removeProduct(p.id)}
                  className="sm block mt-2 bg-red-500 text-center bg-gray-800 text-white py-1 rounded hover:bg-red-600"
                >
                  Delete
                </p>
              </>
            )}
          </div>
        ))}
      </div>

      {total >= limit && (
        <div className="flex justify-between items-center mb-6">
          <Link
            to={`?limit=${limit + limit}`}
            className={`mt-2 px-4 py-2 rounded shadow text-white text-center ${isLoadingMore
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {isLoadingMore
              ? "Loading..."
              : `Load More (${total - limit})`}
          </Link>
        </div>
      )}

    </div>
  );
}