import { NavLink, useRouteLoaderData } from "react-router-dom";
import MiniCart from "../components/MiniCart";

export default function Header() {
  const { user } = useRouteLoaderData("root") as {
    user: { email: string } | null;
  };

  const baseClass = "px-3 py-1 rounded transition";
  const activeClass = "bg-white text-gray-800 font-semibold";

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between">
      <div className="flex gap-2">
        {user ? (
          <>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : "hover:bg-gray-700"}`
              }
            >
              Profile
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : "hover:bg-gray-700"}`
              }
            >
              Products
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : "hover:bg-gray-700"}`
              }
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : "hover:bg-gray-700"}`
              }
            >
              Register
            </NavLink>
          </>
        )}
      </div>

      {/* Right side */}
      {user && (<MiniCart />)}
    </header>
  );
}