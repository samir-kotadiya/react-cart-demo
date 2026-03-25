import { Form, useActionData } from "react-router-dom";
import { redirect } from "react-router-dom";
import { registerUser } from "../api/userApi";

export const action = async ({ request }: any) => {
  const formData = await request.formData();

  const data = Object.fromEntries(formData);

  // Basic validation
  if (!data.email || !data.password) {
    return { error: "All fields are required" };
  }

  // default role fallback
  const user = {
    ...data,
    role: data.role || "user",
  };

  const resp = registerUser(user);

  if (resp.error) {
    return { error: resp.error };
  }

  return redirect("/login");
};

export default function Register() {
  const data = useActionData() as { error?: string } | undefined;

  return (
    <div className="max-w-md mx-auto mt-5 bg-white shadow-lg rounded-lg p-4">

      <h2 className="text-2xl font-bold mb-3 text-center">
        Create Account
      </h2>

      <Form method="post" className="flex flex-col gap-4">

        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="control no-margin">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            defaultValue="user"
            className="border p-2 rounded w-full"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Error */}
        {data?.error && (
          <p className="text-red-500 text-sm">{data.error}</p>
        )}

        {/* Buttons */}
        <div className="flex justify-between gap-2 mt-2">
          <button
            type="reset"
            className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300"
          >
            Reset
          </button>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Register
          </button>
        </div>

      </Form>
    </div>
  );
}