import { useLoaderData, redirect } from "react-router-dom";
import ProductForm from "../../components/ProductForm";
import { getProductById, updateProduct } from "../../api/productApi";
import { requireAdmin } from "../../auth/ProtectedRoute";

export const loader = ({ params }: any) => {
  requireAdmin();
  return { product: getProductById(params.id) };
};

export const action = async ({ request, params }: any) => {
  const formData = await request.formData();

  const updated = {
    ...Object.fromEntries(formData),
    price: Number(formData.get("price")),
    quantity: Number(formData.get("quantity")),
  };

  const hasEmptyField = Object.values(updated).some(
    (val: any) => val === null || val === undefined || val === ""
  );

  if (hasEmptyField) {
    return { error: "All fields required" };
  }

  updateProduct(params.id, updated);

  return redirect("/products");
};

export default function EditProduct() {
  const { product } = useLoaderData() as any;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded">
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>
      <ProductForm product={product} />
    </div>
  );
}