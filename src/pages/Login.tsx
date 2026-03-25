import { Form, redirect, useActionData } from "react-router-dom";
import { loginUser } from "../api/userApi";

export const action = async ({ request }: any) => {
  const formData = await request.formData();

  const data = Object.fromEntries(formData);

  // Basic validation
  if (!data.email || !data.password) {
    return { error: "All fields are required" };
  }
  
  const resp = loginUser(data);

  if (resp.error) {
    return { error: resp.error };
  }

  localStorage.setItem('user', resp.user.id);

  return redirect("/profile");
};

export default function Login() {
  const data = useActionData() as { error?: string } | undefined;

  return (
    <Form method="post" className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-center">Login</h2>

      <input
        name="email"
        placeholder="Email"
        className="border p-2 rounded"
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        className="border p-2 rounded"
      />

      {/* Error */}
      {data?.error && (
        <p className="text-red-500 text-sm">{data.error}</p>
      )}

      <div className="flex gap-2">
        <button
          type="reset"
          className="bg-gray-300 px-4 py-2 rounded"
        >
          Reset
        </button>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Login
        </button>
      </div>
    </Form>
  );
}