import { useRouteLoaderData, Form, redirect } from "react-router-dom";

export const action = async () => {
  localStorage.removeItem("user");
  return redirect("/login");
};

export default function Profile() {
  const { user } = useRouteLoaderData("root") as any;

  if (!user) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500 text-lg">Please login to view profile</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10">

      <div className="bg-white shadow-lg rounded-xl p-6 text-center">

        {/* Avatar */}
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        {/* Name */}
        <h2 className="text-xl font-semibold">{user.name}</h2>

        {/* Email */}
        <p className="text-gray-500 text-sm mt-1">{user.email}</p>

        {/* Role */}
        <p className="text-gray-500 text-sm mt-1">Role: {user.role}</p>

        {/* Divider */}
        <div className="border-t my-4"></div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <Form
            method="post"
            className="bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            <button>Logout</button>
          </Form>
        </div>
      </div>
    </div>
  );
}