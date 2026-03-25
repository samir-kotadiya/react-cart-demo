import { redirect } from "react-router-dom";
import { addProduct } from "../../api/productApi";
import ProductForm from "../../components/ProductForm";

export const action = async ({ request }: any) => {
  const formData = await request.formData();

  const product = {
    ...Object.fromEntries(formData),
    price: Number(formData.get("price")),
    quantity: Number(formData.get("quantity")),
  };

  const hasEmptyField = Object.values(product).some(
    (val: any) => val === null || val === undefined || val === ""
  );

  if (hasEmptyField) {
    return { error: "All fields required" };
  }

  addProduct(product);

  return redirect("/products");
};

export default function AddProduct() {
  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow p-6 rounded">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>
      <ProductForm />
    </div>
  );
}