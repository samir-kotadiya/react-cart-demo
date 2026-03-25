import { Navigate, redirect } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { rootLoader } from "../layout/RootLayout";

export default function ProtectedRoute({ children }: any) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export const publicLoader = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (user) throw redirect("/profile");

  return null; // no need to return again
};

export const protectedLoader = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) throw redirect("/login");

  return null; // no need to return user again
};

export const requireAdmin = () => {
  const { user } = rootLoader();
  if (!user || user.role !== "admin") {
    throw redirect("/products");
  }

  return null; // no need to return user again
};