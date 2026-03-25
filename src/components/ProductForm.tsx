import { Form, useActionData } from "react-router-dom";

export default function ProductForm({ product }: any) {

  const data = useActionData();
  console.log(data)

  return (
    <Form method="post" className="flex flex-col gap-3">

      <input
        name="name"
        placeholder="Name"
        defaultValue={product?.name || ""}
        className="border p-2 rounded"
      />

      <input
        name="description"
        placeholder="Description"
        defaultValue={product?.description || ""}
        className="border p-2 rounded"
      />

      <input
        name="price"
        placeholder="Price"
        defaultValue={product?.price || ""}
        className="border p-2 rounded"
      />

      <input
        name="quantity"
        placeholder="Quantity"
        defaultValue={product?.quantity || ""}
        className="border p-2 rounded"
      />

      {/* Error */}
      {data?.error && (
        <p className="text-red-500 text-sm">{data.error}</p>
      )}

      <button className="bg-blue-600 text-white py-2 rounded">
        {product ? "Update Product" : "Add Product"}
      </button>
    </Form>
  );
}